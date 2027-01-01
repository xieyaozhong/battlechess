// 傳訊：用瀏覽器內建的 WebSocket 說 MQTT 3.1.1，借公開的轉送站，不用自己架伺服器。
// 同時連上每個通得了的站，訊息每個站都送一份，所以壞一個也沒關係；重複收到的由上一層丟掉。
export const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const PING = 12000, DEAD = 27000, WAIT = 9000, enc = new TextEncoder(), dec = new TextDecoder();
const str = s => { const b = enc.encode(s), o = new Uint8Array(b.length + 2); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; };
// 一個封包：類型＋長度＋內容
export function packet(head, ...parts) {
  let n = 0; for (const p of parts) n += p.length; const size = []; let k = n; do { let d = k % 128; k = k / 128 | 0; if (k) d |= 128; size.push(d); } while (k);
  const o = new Uint8Array(1 + size.length + n); o[0] = head; o.set(size, 1); let i = 1 + size.length; for (const p of parts) { o.set(p, i); i += p.length; } return o;
}
// 從累積的位元組裡切出完整的封包；回傳剩下的
export function parse(buf, f) {
  let i = 0; while (buf.length - i >= 2) { let n = 0, m = 1, j = i + 1, d; do { if (j >= buf.length) return buf.slice(i); d = buf[j++]; n += (d & 127) * m; m *= 128; if (m > 128 ** 4) throw new Error('封包長度不對'); } while (d & 128); if (buf.length < j + n) break; f(buf[i] >> 4, buf[i] & 15, buf.subarray(j, j + n)); i = j + n; }
  return i ? buf.slice(i) : buf;
}

class Link { // 一個轉送站
  constructor(hub, url) { this.hub = hub; this.url = url; this.st = 0; this.n = 0; this.heard = 0; this.open(); } // st：0 沒連、1 連線中、2 通了
  open() {
    clearTimeout(this.tm); this.drop(); let ws; try { ws = new this.hub.WS(this.url, ['mqtt']); } catch { this.again(); return; }
    this.ws = ws; this.st = 1; this.buf = new Uint8Array(0); this.ok = false; ws.binaryType = 'arraybuffer'; this.tm = setTimeout(() => this.fail(ws), WAIT);
    ws.onopen = () => ws.send(packet(0x10, str('MQTT'), new Uint8Array([4, 2, 0, 40]), str('xmzq' + Math.random().toString(36).slice(2, 14))));
    ws.onmessage = e => { if (this.ws !== ws) return; this.heard = this.hub.now(); const d = new Uint8Array(e.data); let b = d; if (this.buf.length) { b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length); } try { this.buf = parse(b, (t, fl, body) => this.got(t, fl, body)); } catch { this.fail(ws); } };
    ws.onerror = ws.onclose = () => this.fail(ws);
  }
  got(t, fl, b) {
    if (t === 2) { if (b[1]) { this.fail(this.ws); return; } clearTimeout(this.tm); this.st = 2; this.up = this.hub.now(); for (const s of this.hub.topics) this.sub(s); this.hub.change(); } // 接受連線
    else if (t === 9) { if (!this.ok) { this.ok = true; this.hub.change(); } } // 訂閱成功
    else if (t === 3) { const n = b[0] << 8 | b[1], k = 2 + n + (fl >> 1 & 3 ? 2 : 0); this.hub.onmsg?.(dec.decode(b.subarray(2, 2 + n)), b.slice(k), this); }
  }
  send(p) { if (this.st !== 2) return false; try { this.ws.send(p); this.said = this.hub.now(); return true; } catch { this.fail(this.ws); return false; } }
  sub(t) { const i = this.pid = (this.pid || 0) % 65535 + 1; this.send(packet(0x82, new Uint8Array([i >> 8, i & 255]), str(t), new Uint8Array([0]))); }
  unsub(t) { const i = this.pid = (this.pid || 0) % 65535 + 1; this.send(packet(0xA2, new Uint8Array([i >> 8, i & 255]), str(t))); }
  drop() { const w = this.ws; this.ws = null; this.st = 0; this.ok = false; if (w) { w.onopen = w.onmessage = w.onerror = w.onclose = null; try { w.close(); } catch { } } }
  fail(ws) { if (this.ws !== ws) return; if (this.st === 2 && this.hub.now() - this.up > 20000) this.n = 0; this.drop(); this.hub.change(); this.again(); }
  again() { clearTimeout(this.tm); if (this.hub.off) return; this.tm = setTimeout(() => this.open(), Math.min(30000, 700 * 2 ** this.n++) * (0.8 + Math.random() * 0.4)); }
  beat(t) { if (this.st !== 2) return; if (t - this.heard > DEAD) { this.fail(this.ws); return; } if (t - (this.pinged || 0) > PING) { this.pinged = t; this.send(new Uint8Array([0xC0, 0])); } }
}
export class Relay {
  constructor({ urls = RELAYS, WS = globalThis.WebSocket, now = Date.now } = {}) { this.WS = WS; this.now = now; this.topics = new Set(); this.off = false; this.onmsg = this.onchange = null; this.links = []; this.links = urls.map(u => new Link(this, u)); this.iv = setInterval(() => { const t = now(); for (const l of this.links) l.beat(t); }, 3000); }
  get up() { return this.links.filter(l => l.ok).length; } // 幾個站通了（訂閱也成功）
  change() { if (this.links.length) this.onchange?.(this.up); }
  sub(t) { this.topics.add(t); for (const l of this.links) { l.ok = false; l.sub(t); } }
  unsub(t) { if (this.topics.delete(t)) for (const l of this.links) l.unsub(t); }
  pub(t, data) { const p = packet(0x30, str(t), data); let n = 0; for (const l of this.links) if (l.send(p)) n++; return n; }
  // 手機從背景回來：一陣子沒聲音的線多半已經斷了，馬上重連，不等逾時
  kick() { const t = this.now(); for (const l of this.links) if (l.st !== 2 || t - l.heard > 5000) { l.n = 0; l.open(); } }
  stop() { this.off = true; clearInterval(this.iv); for (const l of this.links) { clearTimeout(l.tm); l.send(new Uint8Array([0xE0, 0])); l.drop(); } }
}
