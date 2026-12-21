// FUSE RUN – TikTok LIVE bridge
// Connects to a TikTok LIVE room, maps gifts to game actions (config/gifts.json)
// and broadcasts them to the game over a local WebSocket (ws://localhost:8787).
//
//   started by server/serve.js (BASLAT.bat / DEMO.bat)
//   node server/serve.js [username] [--demo]
import fs from 'node:fs';
import { WebSocketServer } from 'ws';
import { readGift, readLike } from './normalize.js';

const CFG_PATH = new URL('../config/gifts.json', import.meta.url);
let cfg = JSON.parse(fs.readFileSync(CFG_PATH, 'utf8'));
fs.watchFile(CFG_PATH, { interval: 1000 }, () => {
  try { cfg = JSON.parse(fs.readFileSync(CFG_PATH, 'utf8')); console.log('[config] yeniden yüklendi'); broadcast({ type: 'config', gifts: cfg.gifts }); }
  catch (e) { console.warn('[config] okunamadı:', e.message); }
});

const args = process.argv.slice(2);
const DEMO = args.includes('--demo');
const username = (args.find((a) => !a.startsWith('--')) || cfg.username || '').replace(/^@/, '');
const port = cfg.port || 8787;

const wss = new WebSocketServer({ port, host: '127.0.0.1' });   // this computer only
wss.on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `[ws] ${port} portu dolu: köprü zaten çalışıyor olabilir (demo ve live aynı anda açılamaz). / port ${port} busy: another FUSE RUN window is already open, close it first.` : `[ws] ${e.message}`);
  process.exit(1);
});
let status = { type: 'status', connected: false, username, demo: DEMO, message: DEMO ? 'demo' : 'bağlanıyor…' };
function broadcast(obj) {
  const s = JSON.stringify(obj);
  for (const c of wss.clients) if (c.readyState === 1) c.send(s);
}
function setStatus(patch) { status = { ...status, ...patch }; broadcast(status); }
wss.on('connection', (ws) => {
  ws.on('error', () => {});
  ws.send(JSON.stringify({ ...status, gifts: cfg.gifts }));
  console.log('[ws] oyun bağlandı');
});
wss.on('listening', () => console.log(`[ws] ws://127.0.0.1:${port} dinleniyor`));

function mapGift(name, diamonds) {
  const n = String(name || '').toLowerCase();
  const byName = cfg.gifts.find((g) => g.name.toLowerCase() === n);
  if (byName) return { action: byName.action, icon: byName.icon };
  const tier = (cfg.diamondTiers || []).find((t) => diamonds >= t.min && diamonds <= t.max);
  return { action: tier?.action || 'keepalive', icon: '🎁' };
}

function emitGift(user, giftName, diamonds, count) {
  const { action, icon } = mapGift(giftName, diamonds);
  const ev = { type: 'gift', user, giftName, diamonds, count, action, icon };
  console.log(`[gift] @${user} ${giftName} x${count} (${diamonds}💎) → ${action}`);
  broadcast(ev);
}

// ---------------------------------------------------------------- demo mode
if (DEMO) {
  setStatus({ connected: true, username: username || 'demo_yayin', message: 'demo' });
  const names = ['ayse_42', 'mert.k', 'zeyno', 'kral_ali', 'deniz', 'can_bey', 'elif.x'];
  const pick = (a) => a[(Math.random() * a.length) | 0];
  setInterval(() => broadcast({ type: 'like', user: pick(names), count: 5 + ((Math.random() * 40) | 0) }), 1500);
  setInterval(() => {
    const r = Math.random();
    const mild = cfg.gifts.slice(1).filter((x) => !['reset', 'stopReset', 'down5', 'up5'].includes(x.action));
    const g = r < 0.55 || !mild.length ? cfg.gifts[0] : pick(mild);   // full reset only via key 6 or a real gift
    emitGift(pick(names), g.name, g.diamonds, 1);
  }, 6000);
} else {
  if (!username) {
    console.error('Kullanıcı adı yok. BASLAT.bat ile kullanıcı adını gir (veya config/gifts.json → "username") / No username: run BASLAT.bat');
    setStatus({ message: 'kullanıcı adı yok' });
  } else connectTikTok();
}

// ---------------------------------------------------------------- real TikTok LIVE
async function connectTikTok() {
  const lib = await import('tiktok-live-connector');
  const Conn = lib.TikTokLiveConnection || lib.WebcastPushConnection;
  const opts = { enableExtendedGiftInfo: true, processInitialData: false };
  if (process.env.TIKTOK_API_KEY) opts.apiKey = process.env.TIKTOK_API_KEY;   // set as an environment variable, never in config/: that folder is served
  const conn = new Conn(username, opts);
  let retry = 5000;

  conn.on('gift', (d) => { const g = readGift(d); if (g) emitGift(g.user, g.name, g.diamonds, g.count); });
  conn.on('like', (d) => broadcast({ type: 'like', ...readLike(d) }));
  conn.on('error', (e) => console.warn('[tiktok] hata:', e?.info || e?.exception?.message || e?.message || e));
  conn.on('disconnected', () => { setStatus({ connected: false, message: 'bağlantı koptu, yeniden deneniyor' }); setTimeout(go, retry); });
  conn.on('streamEnd', () => { setStatus({ connected: false, message: 'yayın bitti' }); });

  async function go() {
    try {
      const st = await conn.connect();
      console.log(`[tiktok] @${username} odasına bağlandı (room ${st.roomId})`);
      setStatus({ connected: true, message: 'canlı' });
      retry = 5000;
    } catch (e) {
      console.warn('[tiktok] bağlanılamadı:', e.message);
      setStatus({ connected: false, message: /offline|not live|UserOffline/i.test(e.message) ? 'yayın kapalı' : 'bağlanılamadı' });
      retry = Math.min(60000, retry * 1.5);
      setTimeout(go, retry);
    }
  }
  go();
}
