# FUSE RUN — TikTok LIVE interactive bomb parkour

A 3D parkour game you play on stream while viewers change the game with gifts. You carry a bomb and have 20 seconds per level; viewers help you or make it harder by sending gifts.

*Türkçe: [README_TR.md](README_TR.md)*

> The in-game UI text is in Turkish. The tables below explain every on-screen effect.

## Requirements
- Windows 10/11
- **Node.js 20 or newer** (LTS recommended): https://nodejs.org
- A current browser (Chrome / Edge)
- TikTok LIVE Studio or OBS

## Install and run
1. **Extract the whole zip** into a folder (do not run it from inside the zip).
2. Double-click **`DEMO.bat`** to check everything works with fake viewers. The browser opens by itself.
3. Close the DEMO window after testing.
4. After your stream is live, double-click **`BASLAT.bat`** ("start"). The first time it asks for your TikTok username (without @) and your Euler Stream API key, and saves both; next time just press Enter.
   - **API key (important):** TikTok often refuses connections without a key (`DEVICE_BLOCKED`). Create a **free** account at https://www.eulerstream.com (no credit card), copy the **API Key** from the dashboard and paste it when asked. It is saved to `euler-key.txt` in this folder; do not share that file.
5. **Keep the black window open for the whole stream.** Closing it stops the game server and the gift connection.

Game address: `http://localhost:5190/` (if 5190 is busy, the window shows 5191, 5192 … instead).

> The required packages ship inside the zip (`node_modules`). If they are missing, `BASLAT.bat` installs them from the internet on first run.

## TikTok LIVE Studio / OBS setup
**Vertical stream (9:16, recommended for phone viewers):**
1. Open the game in its own window without an address bar. Press Win+R and type:
   `chrome --app=http://localhost:5190/` (Edge: `msedge --app=http://localhost:5190/`)
2. Make the window **narrow and tall** (top of the screen down to the taskbar). In a portrait window the game does not go fullscreen and the HUD rearranges for vertical.
3. In TikTok LIVE Studio pick **Portrait** at the top left, then **Add source → Window capture** and choose the "FUSE RUN — Canlı Bomba Parkuru" window.
4. Right-click the source in the preview → **Full screen → Fill screen**. If the window title bar shows at the top, cut it with **Crop**.
5. Do **not close, minimize or fullscreen** the game window; click it to bring it to the front while playing.

**Horizontal stream (16:9):** open the game in a normal browser, start it from the menu (it goes fullscreen) and capture that window in landscape view.
4. To send game audio to the stream, add an audio source that captures the browser (OBS: "Application Audio Capture").

## Gifts (default `config/gifts.json`)
| Gift | Diamonds | Effect (on-screen Turkish label) |
|---|---|---|
| 🌹 Rose | 1 | Slap: the bomb drops 3–9 m away (TOKAT) |
| 💖 Finger Heart | 5 | +5 seconds (+5 SANİYE) |
| 🍩 Doughnut | 30 | 1 level back (1 LEVEL GERİ) |
| 🎊 Confetti | 100 | Cancel a pending reset (RESET'İ DURDUR) |
| 💞 Hand Hearts | 100 | 1 level forward (1 LEVEL İLERİ) |
| 💸 Money Gun | 500 | 5 levels forward (5 LEVEL İLERİ) |
| 🌌 Galaxy | 1000 | 5 levels back (5 LEVEL GERİ) |
| 🦁 Lion | 29999 | Back to the start: Level 1 after a 30 s warning (EN BAŞA DÖNDÜR) |

Gifts not in the list are mapped by diamond value (`diamondTiers`): 1–9 slap, 10–99 one level back, 100–499 one level forward, 500–999 five levels forward, 1000–4999 five levels back, 5000+ reset.

Likes: +5 seconds for every 1000 likes.

### Editing gifts
Open `config/gifts.json` with Notepad:
- `"name"`: the gift name as TikTok sends it (English, e.g. `"Rose"`).
- `"action"`: one of `slap`, `time` (+5 s), `down1`, `down5` (levels back), `up1`, `up5` (levels forward), `reset`, `stopReset`.
- `"icon"`, `"diamonds"`, `"show"`: used for the gift table on screen.
- **Do not change** `"port": 8787` (the game connects to that port).

The bridge reloads the file when you save it. Refresh the browser (F5) to update the gift table in the game. Keep the JSON valid (commas, quotes).

## Billboard text (your channel name)
In the game menu, type your channel name into the **"Pano yazısı"** (billboard text) box and press **KAYDET** (save) or Enter. It appears next to the TikTok logo on the stadium billboards and is remembered by this browser (max 24 characters).

## Controls
- **WASD / arrow keys**: move, **mouse**: look
- **Space**: jump, **Shift**: run
- **Hold Ctrl (or C)**: crouch
- **Esc / P**: pause (continue, restart, replay this level)
- **H**: help panel. Test keys (1–9, 0 gift simulation, **F** teleport to the final, **Shift+R** reset save) only work while the help panel is open.

The menu has **Baştan başla** (start over), **Devam et** (continue) and **Level seç** (choose level); progress is saved in the browser.

## Rules (short)
- 50 levels, 20 seconds each. When time runs out the bomb explodes and you go back one level.
- Hitting an obstacle or falling into water drops the bomb on a nearby platform (marked with a yellow light); go and pick it up.
- **Final (Level 50):** once the bomb is on the podium a 20 s timer starts; every gift resets it to 20. If no gift arrives for 20 s, the bomb launches into the sky: **YOU WIN** (KAZANDIN), and a new season starts.

## Troubleshooting
- **"Node.js not found"**: install the LTS version from https://nodejs.org, then reopen the window (or restart the PC).
- **No gifts arrive / "yayın kapalı" (stream offline)**: the bridge can only connect **while you are live**. Start the TikTok LIVE first, then run `BASLAT.bat`. If you started it too early, it keeps retrying by itself.
- **Wrong username**: fix `"username"` in `config/gifts.json` or set it to `""` and run `BASLAT.bat` again.
- **"port 8787 busy"**: another FUSE RUN / DEMO window is open. Close all of them and open only one (DEMO and BASLAT cannot run at the same time).
- **"port 5190 busy"**: fine, the next free port is used automatically; use the address shown in the window.
- **`DEVICE_BLOCKED` / sign error**: TikTok refused the keyless connection. Get a free API key at https://www.eulerstream.com, delete `euler-key.txt`, run `BASLAT.bat` again and paste the key when asked. The free plan allows 2,500 connection requests a day; a stream uses a few, gifts do not count.
- **`401 The provided API Key is invalid`**: the key was copied wrong. Copy the long **API Key** value (not its name) again, delete `euler-key.txt` and run `BASLAT.bat` again.
- **Game shows "Köprü: bağlı değil" (bridge not connected)**: the black window is closed or stopped with an error. Read its message and run `BASLAT.bat` again.
- **Windows "unknown publisher" warning**: `.bat` files are plain text; open them in Notepad to see what they do.

## Command line (optional)
```powershell
node server\serve.js --ask            # ask for the username, go live
node server\serve.js yourname         # live with this username (not saved)
node server\serve.js --demo           # fake viewers
node server\serve.js --port=5200 --no-open
```
