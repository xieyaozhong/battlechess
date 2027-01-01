// 連線對戰的介面：進房、大廳、倒數、貼圖、觀戰、斷線接回、結算。房間怎麼同步在 net/room.js
import { h, $, set, ic, face } from './dom.js';
import { CATS, CAT } from '../data/cats.js';
import { TRAITS, ORIGINS } from '../data/traits.js';
import { Match } from '../game/match.js';
import { pack, tidyUp } from '../game/online.js';
import { rng } from '../sim/rng.js';
import { Relay, RELAYS } from '../net/mqtt.js';
import { Channel, newCode, cleanCode, randId, OPEN } from '../net/channel.js';
import { Room, SEATS, cleanName } from '../net/room.js';
import { play, voice, choir, unlock } from '../audio.js';

const VER = typeof __NV__ === 'string' ? __NV__ : 'dev'; // 規則版本：對局相關的程式有改，版本就不同
const SAY = [['來啊', 'yo'], ['承讓', 'm'], ['好強', 'tr'], ['等一下', 'c'], ['快一點', 'hi'], ['哈哈', 'tr'], ['嗚……', 'ko'], ['再來一局', 'ok']]; // 貼圖：字和叫聲
const LV = ['幼貓', '街貓', '貓王'], KEEP = 40 * 60e3, clone = o => JSON.parse(JSON.stringify(o)), local = ['localhost', '127.0.0.1'].includes(location.hostname);
const box = s => ({ get(k) { try { return JSON.parse(s().getItem(k)); } catch { return null; } }, set(k, v) { try { s().setItem(k, JSON.stringify(v)); } catch { } }, del(k) { try { s().removeItem(k); } catch { } } }), tab = box(() => sessionStorage), disk = box(() => localStorage);
const urls = () => { const q = local && new URLSearchParams(location.search).get('relay'); return q ? q.split(',') : RELAYS; };
const nick = () => ['巷口', '屋頂', '騎樓', '魚攤', '路燈下', '雜貨店', '樓梯間', '麵攤'][Math.random() * 8 | 0] + '貓';
const col = i => TRAITS[ORIGINS[[2, 0, 6, 3, 4, 5, 1][i]]]?.col || '#3f8f7a';

export class Online {
  constructor(app) { this.app = app; this.g = app.game; this.relay = this.ch = this.room = null; this.ok = false; this.ads = new Map(); this.fol = -1; this.was = []; document.addEventListener('visibilitychange', () => { if (!this.room) { if (!document.hidden) this.relay?.kick(); return; } if (document.hidden) this.keep(1); else this.room.wake(); }); addEventListener('pagehide', () => this.room && this.keep(1)); addEventListener('online', () => this.relay?.kick()); }
  get on() { return !!this.room && this.room.ph !== 'off'; }
  get seat() { return this.room?.seat ?? -1; }
  get spd() { return this.room?.opt.spd || 1; }

  // ── 轉送站 ──
  connect() { if (this.relay) return; this.t0 = Date.now(); const r = this.relay = new Relay({ urls: urls() }); r.sub(OPEN); r.onmsg = (t, d) => this.other(t, d); r.onchange = n => { if (n && !this.up_) { this.up_ = true; if (this.room?.ph === 'join') this.room.hello(); if (this.pubs) this.ask(); } else if (!n) this.up_ = false; this.drawNet(); }; }
  drop() { const r = this.relay; this.relay = null; this.up_ = false; if (r) setTimeout(() => r.stop(), 500); } // 等最後一則訊息送完再掛斷
  other(t, d) { // 告示板：公開的房間
    if (t !== OPEN || d.length > 400) return; let q; try { q = JSON.parse(new TextDecoder().decode(d)); } catch { return; } if (q?.q) { if (this.room?.lead && this.room.opt.pub) setTimeout(() => this.ad(true), Math.random() * 700); return; }
    const c = cleanCode(q?.c); if (c.length !== 5 || q.v !== VER) return; if (q.x) this.ads.delete(c); else if (this.ads.size < 30 || this.ads.has(c)) this.ads.set(c, { c, n: Math.max(1, Math.min(SEATS, q.n | 0)), h: cleanName(q.h) || '路過的貓', f: Object.hasOwn(CAT, q.f) ? q.f : 'pingan', t: Date.now() }); this.drawPubs();
  }
  ad(now) { const R = this.room, t = Date.now(); if (!this.relay || !R?.lead) return; const open = R.opt.pub && R.ph === 'lobby' && R.list.length < SEATS; if (!open) { if (this.adOn) { this.adOn = false; this.relay.pub(OPEN, new TextEncoder().encode(JSON.stringify({ c: this.code, v: VER, x: 1 }))); this.relay.unsub(OPEN); } return; } if (!now && t - (this.adT || 0) < 4000) return; if (!this.adOn) this.relay.sub(OPEN); this.adT = t; this.adOn = true; this.relay.pub(OPEN, new TextEncoder().encode(JSON.stringify({ c: this.code, v: VER, n: R.list.length, h: R.me.n, f: R.me.face }))); }
  ask() { this.relay?.pub(OPEN, new TextEncoder().encode('{"q":1}')); } // 問一聲：誰的門開著

  // ── 進房前 ──
  panel(code = '') { // 房號欄的 inputmode 用 email，注音鍵盤才會換成英文
    unlock(); this.connect(); const c = this.app.cfg; c.name ||= nick(); this.ads.clear(); const name = h('input.nm', { value: c.name, maxlength: 12, 'aria-label': '你的名字', autocomplete: 'off', enterkeyhint: 'done', onkeydown: e => e.key === 'Enter' && name.blur(), onchange: () => { c.name = cleanName(name.value) || nick(); name.value = c.name; this.app.saveCfg(); } }), key = h('input.code', { value: code, 'aria-label': '房號', placeholder: '房號', inputmode: 'email', autocapitalize: 'characters', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go', onkeydown: e => e.key === 'Enter' && go(), oninput: e => e.isComposing || fix(), oncompositionend: () => fix() }), fix = () => { const m = /room=([^&\s]+)/i.exec(key.value), v = cleanCode(m ? m[1] : key.value); if (v !== key.value) key.value = v; join.disabled = v.length !== 5; }, go = () => { const v = cleanCode(key.value); if (v.length === 5) { play('tap'); this.enter(v, false); } }, join = h('button.btn.blue', { disabled: code.length !== 5, onclick: go }, ic('door'), '進去');
    this.netE = h('p.wire'); this.pubs = h('div.pubs'); this.app.sheet('連線對戰', [
      h('div.me', {}, h('button.ava', { onclick: () => { play('tap'); this.faces(() => this.panel(cleanCode(key.value))); }, 'aria-label': '換頭像' }, face(c.face), h('small', {}, '換頭像')), h('label', {}, h('span', {}, '你的名字'), name)),
      code ? null : h('button.btn.red.big.wide1', { onclick: () => { play('tap'); this.enter(newCode(), true); } }, '開一間房', h('small', {}, '最多 8 個人，人不夠由電腦補上')),
      h('div.knock', {}, h('span', {}, code ? '朋友邀你進這一間' : '朋友已經開好了'), h('div', {}, key, join)),
      h('h3', {}, '門開著的房間'), this.pubs, this.netE], 'online', () => { if (!this.room) this.drop(); this.app.unmodal(); }); this.drawPubs(); this.drawNet(); if (this.up_) this.ask(); if (code) join.classList.add('go'); // 從連結進來，直接按就好
  }
  drawNet() { if (!this.netE?.isConnected) return; clearTimeout(this.nt); const n = this.relay?.up, late = Date.now() - this.t0 > 9000; this.netE.classList.toggle('bad', late); this.netE.textContent = n ? '' : late ? '連不上轉送站。請確認網路，或換一個網路再試。' : '正在接線…'; if (!n && !late) this.nt = setTimeout(() => this.drawNet(), 3000); }
  drawPubs() { const e = this.pubs; if (!e?.isConnected) return; const t = Date.now(), l = [...this.ads.values()].filter(a => t - a.t < 9500); clearTimeout(this.pt2); this.pt2 = setTimeout(() => this.drawPubs(), 2500); set(e, l.length ? l.map(a => h('button.pub', { onclick: () => { play('tap'); this.enter(a.c, false); } }, face(a.f), h('b', {}, `${a.h}的房間`), h('span', {}, `${a.n}/${SEATS} 人`))) : h('p', {}, '現在沒有。開一間房，把門打開，路過的人就看得到。')); }
  faces(back) { const c = this.app.cfg; this.app.sheet('換頭像', [h('div.cats.fc', {}, CATS.map(q => h('button' + (q.id === c.face ? '.on' : ''), { onclick: () => { c.face = q.id; this.app.saveCfg(); unlock(); voice(q.id); this.room?.rename(c.name, c.face); back(); } }, face(q.id), h('b', {}, q.n))))], 'online', back); }

  // ── 進房 ──
  // 我的代號存在分頁裡，重新整理還是同一個人；同一台電腦開兩個分頁就是兩個人
  async claim(id) { if (!navigator.locks) return true; for (let k = 0; k < 4; k++) { const ok = await new Promise(res => navigator.locks.request('xmzq-' + id, { ifAvailable: true }, l => { res(!!l); return l ? new Promise(r => { this.free = r; }) : null; }).catch(() => res(true))); if (ok) return true; await new Promise(r => setTimeout(r, 250)); } return false; }
  async enter(code, fresh, snap, id) {
    if (this.busy) return; this.busy = true; try {
      this.connect(); this.code = code; this.pubs = null; const c = this.app.cfg, old = tab.get('xmzq_tab'), t = disk.get('xmzq_net'), w = disk.get('xmzq_was'), near = q => q?.code === code && Date.now() - q.t < KEEP; id ||= old?.code === code ? old.id : near(t) ? t.id : near(w) ? w.id : null; if (!fresh && !snap && id) snap = t?.id === id ? t.snap : null; if (fresh || !id || !(await this.claim(id))) { id = randId(8); snap = null; await this.claim(id); }
      this.relay.unsub(OPEN); this.adOn = false; const ch = this.ch = new Channel(this.relay, id); ch.other = (a, d) => this.other(a, d); await ch.open(code); this.was = []; this.sig = ''; this.ok = false; this.fol = -1; const was = snap?.list?.find(a => a.id === id); this.room = new Room({ ch, id, n: was?.n || c.name || nick(), face: was?.face || c.face, ver: VER, on: (k, x, y) => this['on_' + k]?.(x, y) }); if (fresh) this.room.create(); else this.room.join(snap || null); this.j0 = Date.now(); clearInterval(this.iv); this.iv = setInterval(() => this.tick(), 400); tab.set('xmzq_tab', { code, id, t: Date.now(), snap }); this.lobby();
    } catch (e) { console.error(e); this.app.toast('開不了房間，請重新整理再試'); this.quit(); } finally { this.busy = false; }
  }
  // 上次沒打完的對戰
  get saved() { const s = disk.get('xmzq_net'); return s?.code && s.snap && Date.now() - s.t < (s.snap.ph === 'lobby' ? 5 * 60e3 : KEEP) ? s : null; }
  back(s = this.saved) { if (s) { unlock(); this.enter(s.code, false, s.snap, s.id); } }
  auto() { const t = tab.get('xmzq_tab'); if (!t?.snap || Date.now() - t.t > KEEP) return false; this.back(t); return true; } // 剛剛是重新整理：直接接回去
  keep(now) { const t = Date.now(); if (!this.on || this.room.ph === 'join' || this.room.ph === 'idle' || !now && t - (this.kt || 0) < 2500) return; this.kt = t; const q = { code: this.code, id: this.room.id, t, snap: this.room.dump() }; tab.set('xmzq_tab', q); disk.set('xmzq_net', q); } // 分頁自己記一份，另一份給關掉又重開的人
  quit() { clearInterval(this.iv); this.iv = null; if (this.room?.playing && this.seat >= 0) disk.set('xmzq_was', { code: this.code, id: this.room.id, t: Date.now() }); else disk.del('xmzq_was'); if (this.room) { this.room.opt.pub = 0; this.ad(); if (this.room.ph !== 'off') this.room.leave(); } this.room = null; this.ch = null; this.ok = false; this.free?.(); this.free = null; tab.del('xmzq_tab'); disk.del('xmzq_net'); this.bar(''); this.drop(); this.g.eClk.className = ''; $('#tray')?.remove(); }
  leave() { const go = () => { this.quit(); this.app.title(); }, n = this.room?.playing && this.seat >= 0 && !this.g.ro; this.app.ask(n ? '離開這一局？' : '離開這間房？', n ? '電腦會接手你的貓。這局結束前用同一個房號還能回來。' : '想再回來，要重新輸入房號。', '離開', go, () => { if (!this.on) this.app.title(); else if (!this.room.playing) this.lobby(); }); }

  // ── 大廳 ──
  link() { const u = new URL('./', location.href); u.search = ''; u.hash = ''; return `${u}?room=${this.code}&openExternalBrowser=1`; } // LINE 看到這個參數會用手機的瀏覽器打開
  async share() { const url = this.link(), text = `來巷貓戰棋跟我對戰！房號 ${this.code}`; play('tap'); if (navigator.share && /iP(hone|ad|od)|Android/i.test(navigator.userAgent)) { try { await navigator.share({ title: '巷貓戰棋', text, url }); } catch { } return; } this.copy(); }
  async copy() { try { await navigator.clipboard.writeText(this.link()); this.app.toast('連結複製好了，貼給朋友'); } catch { const e = $('.lk'); if (e) { e.hidden = false; getSelection().selectAllChildren(e); } } }
  lobby() {
    const R = this.room, A = this.app; if (!R) return; if (this.g.net) { this.g.quit(); A.title(); } this.inLobby = true; R.setBusy(0); const shut = () => this.leave();
    if (R.ph === 'join') { const late = Date.now() - this.j0 > 7000, p = R.peek?.find(a => a.on), cut = late && !this.relay?.up; this.sig = 'join' + late; A.sheet('敲門中', [this.plate(), h('div.wait1', {}, face(A.cfg.face, 'big'), h('b', {}, p ? `${p.n}在裡面，等他開門` : '等房主開門')), cut ? h('p.lead', {}, '連不上轉送站。請確認網路，或換一個網路再試。') : late ? h('p.lead', {}, '還沒有人回應。看看房號對不對；房主如果剛切去別的 App，請他回到遊戲，這裡會自己接上。') : null, h('button.btn.green', { onclick: () => { play('back'); this.quit(); this.panel(); } }, '不等了')], 'room', () => { this.quit(); this.panel(); }); return; }
    const lead = R.lead, on = R.list.filter(a => a.on), host = R.who(R.host), o = R.opt, cpu = o.fill ? SEATS - R.list.length : 0; this.sig = this.sign();
    const seats = Array.from({ length: SEATS }, (_, i) => { const a = R.list[i]; if (!a) return h('button.seat.no', { onclick: () => this.share(), 'aria-label': '空位，邀請朋友' }, h('span.hole', {}, ic(o.fill ? 'paw' : 'man')), h('b', {}, o.fill ? '電腦' : '空位')); const me = a.id === R.id; return h('button.seat' + (me ? '.me' : '') + (a.on ? '' : '.off'), { 'data-id': a.id, onclick: () => { play('tap'); if (me) this.faces(() => this.lobby()); else { voice(a.face); if (lead) A.ask(`請${a.n}離開？`, '他就不能再進這間房了。', '請他離開', () => { R.kick(a.id); this.lobby(); }, () => this.lobby()); } } }, h('span.disc', { style: { '--c': col(i) } }, face(a.face)), h('b', {}, a.n), h('small', {}, !a.on ? '斷線' : a.b ? '還在看結算' : a.id === R.host ? '房主' : me ? '你' : '到了')); });
    const seg = (name, k, l) => h('div.sl', {}, h('span', {}, name), h('div.seg', {}, l.map(([v, t]) => h('button' + (o[k] === v ? '.on' : ''), { onclick: () => { play('tap'); R.set({ [k]: v }); } }, t)))), tags = [o.fill ? `電腦補滿，${LV[o.lv]}` : '不補電腦', o.time ? `擺陣 ${o.time} 秒` : '擺陣不限時', `戰鬥 ${o.spd} 倍速`, o.pub ? '門開著' : '有房號才能進'];
    if (lead && this.optOn) { A.sheet('房間設定', [this.plate(), h('div.opts2', {}, seg('空位', 'fill', [[1, '電腦補上'], [0, '留空']]), o.fill ? seg('電腦', 'lv', LV.map((t, i) => [i, t])) : null, seg('擺陣', 'time', [[30, '30 秒'], [45, '45 秒'], [75, '75 秒'], [0, '不限']]), seg('戰鬥', 'spd', [[1, '1×'], [2, '2×'], [3, '3×']]), seg('大門', 'pub', [[0, '要有房號'], [1, '開著']])), h('p.lead', {}, o.pub ? '門開著：不認識的人也找得到這間房。' : '要有房號或連結才進得來。'), h('button.btn.green', { onclick: () => { play('tap'); this.optOn = false; this.lobby(); } }, '好了')], 'room', () => { this.optOn = false; this.lobby(); }); return; }
    A.sheet('房間', [this.plate(), h('div.row.inv', {}, h('button.btn.red', { onclick: () => this.share() }, ic('link'), '邀請朋友'), h('button.btn.blue', { onclick: () => { play('tap'); this.copy(); } }, ic('copy'), '複製連結')), h('p.lk', { hidden: true }, this.link()), R.list.length < 2 && lead ? h('p.tip', {}, '傳完連結記得切回來，朋友才進得來。') : null, h('div.seats', {}, seats),
      h(lead ? 'button.tags' : 'div.tags', { onclick: lead ? () => { play('tap'); this.optOn = true; this.lobby(); } : null }, tags.map(t => h('span', {}, t)), lead ? ic('gear') : null),
      lead ? h('button.btn.red.big.wide1', { disabled: on.length + cpu < 2, onclick: () => { unlock(); if (!R.start()) { play('no'); } } }, '開始對戰', h('small', {}, on.length + cpu < 2 ? '至少要兩個人' : cpu ? `${on.length} 個人，${SEATS - on.length} 個電腦` : `${on.length} 個人`)) : h('p.lead.cen', {}, /plan|fight/.test(R.his.p) ? '他們正在打，馬上帶你進去看' : `等${host?.n || '房主'}開始`)], 'room', shut);
  }
  plate() { return h('div.plate', { role: 'img', 'aria-label': `房號 ${[...this.code].join(' ')}` }, h('small', {}, '貓貓市紙箱區'), h('div', {}, h('span', {}, '巷貓街'), h('b', {}, this.code), h('span', {}, '號'))); }
  sign() { const R = this.room; return JSON.stringify([R.ph === 'join', R.host, R.opt, R.list.map(({ id, n, face, on, b }) => [id, n, face, on, b])]); }
  get shown() { return !!$('#modal .sheet.room'); }

  // ── 房間傳來的事 ──
  on_no(why) { const A = this.app, c = this.code; clearInterval(this.iv); const game = this.g.net; if (this.room) this.room.ph = 'off'; this.quit(); if (game) A.title(); const say = { full: ['這間房滿了', '已經有 8 個人。請房主另開一間。'], kick: ['房主請你離開了', '換一間房，或自己開一間。'], dup: ['這個位子在別的分頁打開了', '同一個位子只能開一個分頁。'], ver: ['遊戲版本不一樣', '你或房主的遊戲比較舊。兩邊都重新整理一次就好。'] }[why] || ['連線結束了', '再開一間房吧。']; if (why === 'ver') A.ask(...say, '重新整理', () => { location.href = `./?room=${c}&new=${Date.now()}`; }); else A.ask(...say, '連線對戰', () => this.panel(), null, '回主選單'); }
  on_in() { play('knock'); this.lobby(); }
  on_room() {
    const R = this.room; if (!R) return; const old = new Map(this.was.map(a => [a.id, a])), me = R.id, T = s => this.app.toast(s); if (R.ph !== 'join') {
      if (this.was.length) { for (const a of R.list) { const o = old.get(a.id); if (a.id === me) continue; if (!o) { T(`${a.n}進來了`); play('knock'); setTimeout(() => voice(a.face, 'm', { v: 0.8 }), 300); } else if (o.on && !a.on) T(a.left ? `${a.n}離開了，電腦接手` : `${a.n}斷線了`); else if (!o.away && a.away && !a.left) T(`${a.n}還沒回來，電腦先幫他下`); else if (!o.on && a.on) T(`${a.n}回來了`); } for (const o of this.was) if (o.id !== me && !R.who(o.id)) T(`${o.n}離開了`); } this.was = R.list.map(a => ({ ...a }));
    }
    if (this.shown && !R.playing) { if (R.ph === 'join' || this.sign() !== this.sig) { if (!(R.ph === 'join' && this.sig.startsWith('join'))) this.lobby(); } } else if (this.g.net === this && this.g.m) { const s = JSON.stringify(R.list.map(a => [a.on, a.away])); if (s !== this.os) { this.os = s; this.g.players(); this.wait(); } }
  }
  on_lead({ me, by, old }) { const R = this.room, n = old?.n; if (me) this.app.toast(n ? `${n}不在了，由你接著主持` : '由你接著主持'); else if (by && n) this.app.toast(`改由${R.who(by)?.n || '別人'}主持`); this.adOn = false; }
  // 新回合（或重新接上）：換成公布的盤面
  on_plan({ same } = {}) {
    const R = this.room, g = this.g; if (same && g.net === this && !g.ro && g.state === 'plan' && g.m.round === R.rd) { for (const p of R.st.players) if (p.i !== g.mi) Object.assign(g.m.players[p.i], clone(p), R.got[p.i]?.p && clone(R.got[p.i].p)); g.sync(); g.render(); return; }
    const first = g.net !== this || this.gid !== R.gid, hp = !first && g.state === 'fight' && !g.res && !this.told && !g.ro ? g.me.hp : null; this.gid = R.gid; this.ok = this.up = this.told = this.idle_ = false; R.setBusy(0); this.sec = -1; this.span = R.left() || 1; this.inLobby = false; if (first) this.fol = -1; this.show(first); if (hp !== null && g.me.hp !== hp && !g.ro) g.toast(`上一場：地盤 ${hp} → ${g.me.hp}`); else if (!g.ro && g.foe()?.id) g.toast(`這回合對上${g.foe().n}`); this.keep(1);
  }
  show(first) { // 擺陣
    const R = this.room, g = this.g, m = new Match({ load: clone(R.st) }), s = this.seat, live = s >= 0 && m.players[s].hp > 0; for (const k in R.got) if (+k !== s && R.got[k].p) Object.assign(m.players[k], clone(R.got[k].p)); m.r = rng(Math.random() * 2 ** 31); if (first) { $('#title')?.remove(); document.body.classList.remove('home'); this.app.unmodal(); this.app.arena.home = false; this.app.arena.sync([], { quiet: true }); } else { g.letGo(); g.unpeek?.(); g.unpeek = null; if (g.state === 'fight' || this.app.hasModal()) this.app.unmodal(); }
    g.enter(this, m, live ? s : this.who(m), !live, first); g.plan(first); this.bar2(); this.btn();
  }
  who(m) { const a = m.players[this.fol]; if (a && a.hp > 0) return a.i; const l = m.alive().sort((x, y) => !!x.clan - !!y.clan || y.hp - x.hp); return this.fol = (l[0] || m.players[0]).i; } // 出局後看誰：先看真人
  on_peer(s) { const R = this.room, g = this.g; if (g.net !== this || g.state !== 'plan' || !g.m || s === this.seat || !R.got[s]?.p) return; Object.assign(g.m.players[s], clone(R.got[s].p)); g.players(); if (s === g.view || s === g.mi || !g.away && s === g.m.foeOf(g.mi)) { if (!g.dragging) { g.sync(); if (s === g.view) g.scoutBar(g.vp); } if (s === g.view || s === g.mi) g.traits(); if (s === g.mi) { g.head(); this.bar2(); } } }
  on_fight() { this.ok = this.told = this.inLobby = false; if (this.gid !== this.room.gid) { this.gid = this.room.gid; this.fol = -1; } this.fight(); this.keep(1); }
  fight(w) { // 看 w 的戰鬥；晚到就從現在這一刻接著看
    const R = this.room, g = this.g, m = new Match({ load: clone(R.st) }), s = this.seat, live = s >= 0 && m.players[s].hp > 0, mine = live && (w === undefined || w === s), i = mine ? s : w ?? this.who(m), fresh = g.net !== this; if (fresh) { $('#title')?.remove(); document.body.classList.remove('home'); this.app.arena.home = false; this.app.arena.sync([], { quiet: true }); } this.idle_ = false; g.letGo(); g.close(); this.app.coach(); g.app.unmodal(); g.A.endFight(); g.enter(this, m, i, !mine, fresh); g.view = -1; g.res = null; document.body.classList.remove('scouting'); g.eScout.className = ''; g.unpeek?.(); g.unpeek = null; g.w.setSky(g.sky(), fresh); g.floors(); g.sync(fresh || !mine ? { quiet: true } : {}); g.render(); g.speed = Math.max(R.opt.spd, this.pace || 0); g.app.load(m.players.flatMap(p => p.units.map(u => u.id)));
    const f = m.fight(i), b = f.bt, el = (R.now() - R.t0) / 1000 * R.opt.spd - 0.55, late = el > 1.6; if (late) { b.quiet = true; while (b.win === null && b.t < el) b.step(); b.quiet = false; b.ev.length = 0; } g.battle(f, late); this.bar2(); if (b.win !== null) { g.A.finish(b.win); }
  }
  seen() { if (this.g.ro) this.idle(); else { this.told = true; this.room.done(); } } // 一場看完了；自己的那場要回報
  on_fin() { if (this.g.net === this && this.g.state === 'fight') { this.g.players(); this.wait(); } }
  left() { const R = this.room, m = this.g.m; return R.ph === 'fight' ? m.players.filter(p => !p.clan && !p.ai && R.st.players[p.i].hp > 0 && R.at(p.i)?.on && !R.at(p.i).away && !R.fin.has(p.i)) : []; } // 還有誰沒看完
  waitLine() { const e = this.wl = h('small.wl'); this.wait(); return e; }
  wait() { const l = this.left(), t = l.length ? l.length === 1 ? `等${l[0].n}打完` : `等 ${l.length} 個人打完` : '準備下一回合'; if (this.wl?.isConnected) this.wl.textContent = t; if (this.idle_ && this.g.state === 'fight') this.idle(); }
  idle() { this.idle_ = true; const l = this.left(); set(this.g.eFoe, h('span.wl', {}, l.length ? `等${l.map(p => p.n).slice(0, 2).join('、')}${l.length > 2 ? '他們' : ''}打完，點頭像看他們打` : '準備下一回合')); }
  on_over(st) { const g = this.g; if (!st || g.net !== this) { this.app.toast('這一局結束了'); this.lobby(); return; } this.finale(new Match({ load: st })); }
  async finale(m) { // 名次出爐
    const g = this.g, R = this.room, s = m.players.findIndex(p => p.id === R.id), me = m.players[s]; R.setBusy(1); g.letGo(); g.close(); this.app.unmodal(); g.state = 'over'; g.m = m; if (s >= 0) g.mi = s; clearTimeout(g.tm); g.eClk.className = ''; $('#tray')?.remove(); if (me) this.app.record(me.place, m, s, m.players.filter(p => p.id).length); play(me?.place === 1 ? 'champ' : 'win'); if (me?.place === 1) { g.A.party(5); choir(m.board(me).map(u => u.id), 'ok', { w: 0.5, n: 6 }); g.banner('整條巷子', '都是你的', 3.6); await new Promise(r => setTimeout(r, 3500)); if (g.m !== m || g.state !== 'over') return; } document.body.classList.remove('fight', 'watch'); this.app.result(m, { mi: s, again: () => { play('tap'); this.lobby(); }, out: () => { play('tap'); this.quit(); this.app.title(); } });
  }

  // ── 對局中 ──
  push(now) { const g = this.g; if (!this.on || g.ro || g.state !== 'plan' || this.up) return; clearTimeout(this.pt); const go = () => { if (this.on && !g.ro && g.net === this && g.state === 'plan' && g.m.round === this.room.rd) this.room.push(pack(g.me), this.ok); }; if (now || this.ok) go(); else this.pt = setTimeout(go, 240); }
  ready() { const g = this.g; if (g.ro || g.state !== 'plan') return; if (this.ok) { this.ok = false; play('back'); } else { if (!g.posed('再按一次就準備好')) return; g.warned = 0; this.ok = true; g.close(); this.app.coach(); play('stamp'); } this.push(1); this.btn(); g.players(); }
  btn() { if (this.g.m) this.g.goBtn(); }
  timeup() { const g = this.g, p = g.me; clearTimeout(this.pt); g.letGo(); g.unpeek?.(); g.unpeek = null; this.app.coach(); if (g.away) g.scout(-1); const had = p.choose.length, { n } = tidyUp(g.m, p); g.close(); this.ok = this.up = true; this.room.push(pack(p), true, true); g.state = 'hold'; g.sync(); g.render(); this.btn(); g.toast(had ? '時間到，替你選好了' : n ? `時間到，替你補了 ${n} 隻上場` : '時間到'); }
  mark(p) { const R = this.room, a = p.clan ? null : R.at(p.i); if (!a) return ''; const ok = R.ph === 'plan' ? p.i === this.seat ? this.ok : R.got[p.i]?.ok : R.ph === 'fight' && R.fin.has(p.i); return '.man' + (ok && p.hp > 0 ? '.ok' : '') + (!a.on || a.away ? '.off' : ''); }
  // 點頭像。回傳 true 表示這裡處理掉了
  watch(i) { const g = this.g, p = g.m.players[i]; if (this.room.ph === 'fight' || g.state === 'fight') { if (this.room.ph !== 'fight') return true; if (!g.ro && g.A.b && g.A.b.win === null) { g.toast('自己的還沒打完'); return true; } const st = this.room.st.players; if (i < 0) { if (this.seat >= 0 && st[this.seat].hp > 0 && g.mi !== this.seat) this.calm(); return true; } if (st[i].hp <= 0 || i === g.mi && g.A.b) return true; this.fol = i; this.fight(i); return true; } if (!g.ro) return false; if (p && p.hp > 0 && i !== g.mi) { this.fol = i; this.show(); } return true; }
  calm() { const g = this.g, m = new Match({ load: clone(this.room.st) }); m.fight(-1); m.settle(); g.A.endFight(); g.close(); g.enter(this, m, this.seat, false, true); g.state = 'fight'; g.floors(); g.sync({ quiet: true }); g.render(); this.bar2(); this.idle(); } // 回來看自己家，等下一回合
  bar2() { const g = this.g, e = g.eScout; if (!g.ro || this.room.ph !== 'plan') { if (!g.away) e.className = ''; g.layout(); return; } const p = g.me; set(e, h('span', {}, h('b', {}, p.n), `　${p.lv} 級　`, h('small', {}, this.seat >= 0 ? '你已經出局，點頭像換人看' : '觀戰中，點頭像換人看')), h('button.btn.green', { onclick: () => { play('tap'); this.leave(); } }, '離開')); e.className = 'on'; g.layout(); }
  // 貼圖
  tray() { const o = $('#tray'); if (o) { o.remove(); return; } const e = h('div', { id: 'tray' }, SAY.map(([t], i) => h('button', { onclick: () => { e.remove(); const q = Date.now(); if (q - (this.et || 0) < 1200) return; this.et = q; this.room.emote(i); } }, t))); this.g.el.append(e); const shut = q => { if (!e.contains(q.target) && !this.g.eEmo.contains(q.target)) e.remove(); if (!e.isConnected) removeEventListener('pointerdown', shut, true); }; setTimeout(() => addEventListener('pointerdown', shut, true)); }
  on_emo(a, i) { const g = this.g, q = a && $(`.pog[data-i="${this.room.seatOf(a.id)}"]`, g.ePl), s = SAY[i]; if (!s || !a) return; voice(a.face, s[1], { v: a.id === this.room.id ? 0.7 : 1, gap: 0 }); if (!q || g.net !== this) { if (!this.shown) this.app.toast(`${a.n}：${s[0]}`); return; } $(`.say[data-s="${a.id}"]`)?.remove(); const r = q.getBoundingClientRect(), e = h('div.say', { 'data-s': a.id }, face(a.face), s[0]); g.el.append(e); const w = e.offsetWidth, W = innerWidth, side = document.body.classList.contains('wide'); if (side) { e.classList.add('sd'); e.style.left = r.left - w - 10 + 'px'; e.style.top = r.top + r.height / 2 - e.offsetHeight / 2 + 'px'; } else { const x = Math.max(6, Math.min(W - w - 6, r.left + r.width / 2 - w / 2)); e.style.left = x + 'px'; e.style.top = r.bottom + 5 + 'px'; e.style.setProperty('--x', r.left + r.width / 2 - x + 'px'); } setTimeout(() => e.remove(), 2800); }
  bar(t) { let e = $('#netbar'); if (!t) { e?.remove(); return; } if (!e) { e = h('div', { id: 'netbar', role: 'status' }); document.body.append(e); } if (e.textContent !== t) e.textContent = t; }
  tick() {
    const R = this.room, g = this.g; if (!R) return; R.tick(); if (!this.room) return; const ms = R.left(), run = g.net === this, t = Date.now();
    if (run) { const e = g.eClk, s = ms === null ? -1 : Math.ceil(ms / 1000), on = ms !== null && (g.state === 'plan' || g.state === 'hold'); e.classList.toggle('on', on); if (on && s !== this.sec) { this.sec = s; e.firstChild.textContent = s; const q = $('#modal .cd'); if (q) q.textContent = `還有 ${s} 秒`; e.classList.toggle('hot', s <= 10); e.style.setProperty('--p', Math.max(0, Math.min(1, ms / this.span)).toFixed(3)); if (s <= 10 && s > 0 && !this.ok && !g.ro) play('beat'); } if (ms === 0 && !this.up && g.state === 'plan' && !g.ro) this.timeup(); }
    else if (R.ph === 'join' && this.shown && t - this.j0 > 7000 && this.sig === 'joinfalse') this.lobby();
    this.bar(R.ph !== 'join' && t - this.j0 > 9500 && !this.ch.ok() ? '連線中斷，正在接回…' : ''); this.ad(); this.keep();
  }
}
