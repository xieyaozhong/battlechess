// 房間頻道：主題是房號算出來的雜湊，內容用房號加密。沒有房號的人看不到、也插不了話。
const enc = new TextEncoder(), dec = new TextDecoder(), AZ = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // 不用容易看錯的 I L O 0 1
export const randId = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => AZ[b % AZ.length]).join('');
export const newCode = () => randId(5);
export const cleanCode = s => [...String(s ?? '').normalize('NFKC').toUpperCase()].filter(c => AZ.includes(c)).join('').slice(0, 5);
export const OPEN = 'xmzq1/open'; // 公開房間的告示板（沒有加密）

export async function secret(code) {
  const raw = await crypto.subtle.importKey('raw', enc.encode('xmzq:' + code), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('xiang-mao-zhan-qi'), iterations: 50000 }, raw, 384));
  return { key: await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), topic: 'xmzq1/' + Array.from(b.slice(32), x => x.toString(16).padStart(2, '0')).join('') };
}
// 收過的訊息不再處理：同一則會從好幾個站各來一次，慢的站也可能晚一步才補上漏掉的
export class Seen {
  constructor() { this.m = new Map(); }
  old(k, q) { let s = this.m.get(k); if (!s) { this.m.set(k, s = { top: 0, got: new Set() }); if (this.m.size > 200) this.m.delete(this.m.keys().next().value); } if (q <= s.top - 64 || s.got.has(q)) return true; s.got.add(q); if (q > s.top) { s.top = q; for (const x of s.got) if (x <= q - 64) s.got.delete(x); } return false; }
}
export class Channel {
  // relay：傳訊；id：我是誰。每則訊息都帶 f 誰送的、s 這次開網頁的代號、q 第幾則（訊息內容別用這三個名字）
  constructor(relay, id, now = Date.now) { this.relay = relay; this.id = id; this.now = now; this.s = randId(4); this.q = 0; this.seen = new Seen(); this.out = this.in = Promise.resolve(); this.echo = 0; this.onmsg = this.ondup = null; }
  async open(code) { const { key, topic } = await secret(code); this.key = key; this.topic = topic; this.relay.onmsg = (t, d) => { if (t === this.topic) this.got(d); else this.other?.(t, d); }; this.relay.sub(topic); return this; }
  ok(t = this.now()) { return t - this.echo < 9500; } // 最近聽得到房裡的聲音（自己的回音也算）
  get up() { return this.relay.up; }
  send(o) { // 一則接一則加密送出，順序不會亂
    const m = enc.encode(JSON.stringify({ ...o, f: this.id, s: this.s, q: ++this.q })); this.out = this.out.then(async () => { if (!this.key) return; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, m)), d = new Uint8Array(12 + c.length); d.set(iv); d.set(c, 12); this.relay.pub(this.topic, d); }).catch(() => { });
  }
  got(d) {
    if (d.length < 29 || d.length > 400000) return; this.in = this.in.then(async () => {
      let m; try { m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, this.key, d.subarray(12)))); } catch { return; } // 解不開就不是這一房的
      if (!m || typeof m.f !== 'string' || !(m.q > 0)) return; this.echo = this.now(); if (m.f === this.id) { if (m.s !== this.s && !this.seen.old('dup' + m.s, m.q)) this.ondup?.(m); return; }
      if (this.seen.old(m.f + '/' + m.s, m.q)) return; try { this.onmsg?.(m); } catch (e) { console.error(e); }
    });
  }
  close() { if (this.topic) this.relay.unsub(this.topic); this.onmsg = this.ondup = null; this.key = null; }
}
