# Rockclimber: hosting guide

Everything players use is served from **one AWS Lightsail server**. GitHub builds the game on every push:

| What | Where | Address (example) |
|---|---|---|
| The website (the game, solo play) | **Lightsail** (Caddy serves the files) | `https://www.yourdomain.com` (`yourdomain.com` redirects there) |
| Rooms (climbing together) | **Lightsail** (the room server in this folder) | `wss://rooms.yourdomain.com` |
| Building the game | **GitHub Actions**, on every push to `main` | publishes the build to the `site` branch |
| Backup copy of the website | **GitHub Pages** | `https://postpole.github.io/rockclimber/` |

How updates reach players: push to `main` → GitHub builds the game and publishes it to the `site` branch → the
Lightsail server checks that branch every minute and switches to the new build. Nothing to do by hand.

Caddy (the web server on Lightsail) gets free HTTPS certificates from Let's Encrypt by itself, within seconds of a
domain pointing at the server, and renews them automatically.

Replace `yourdomain.com` with your domain everywhere below.

## How DNS names map to the server

DNS works **per name**, not per domain. Every name under your domain has its own record, and a browser looks up the
exact name it's visiting. Here all three point at the same server; Caddy looks at the name and serves the website or
the room server:

```
yourdomain.com        →  A record  →  Lightsail static IP  (redirects to www)
www.yourdomain.com    →  A record  →  Lightsail static IP  (the website)
rooms.yourdomain.com  →  A record  →  Lightsail static IP  (rooms)
```

---

## Part 1: Create the server (AWS Lightsail)

### 1.1 Create the instance

1. Open the **Lightsail console** (lightsail.aws.amazon.com) → **Create instance**.
2. **Region:** the one closest to most of your players (e.g. Mumbai `ap-south-1` for India).
3. **Platform:** Linux/Unix. **Blueprint:** *OS Only* → **Ubuntu 24.04 LTS**.
4. **Plan:** the smallest plan with **1 GB RAM** is plenty. Your $100 credit covers it for many months; check when
   the credit expires in **Billing → Credits**.
5. Name it `rockclimber-rooms` → **Create instance**. Wait until it shows **Running**.

### 1.2 Give it a fixed address

1. Lightsail → **Networking → Create static IP** → attach it to `rockclimber-rooms`.
2. Note the IP (e.g. `13.233.10.20`). It stays the same even if you reboot the server.

### 1.3 Open the web ports

Instance → **Networking** tab → **Firewall** → **Add rule** → **HTTPS (443)**, allowed from **any IPv4 or IPv6
address** → Create. You should have **SSH (22)**, **HTTP (80)** and **HTTPS (443)**, each from any IPv4 or IPv6
address. Don't open 8080: the room server only listens inside the machine, and Caddy passes traffic to it.

---

## Part 2: DNS (GoDaddy)

GoDaddy → **My Products → yourdomain.com → DNS → DNS Records**. Turn off **Forwarding** if it's on. Make the records
look exactly like this (edit or delete any other `A`/`CNAME` records for `@`, `www` and `rooms`, including GoDaddy's
"Parked" record and any GitHub `185.199.x.x` records):

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `@` | your static IP | 1/2 hour |
| A | `www` | your static IP | 1/2 hour |
| A | `rooms` | your static IP | 1/2 hour |

(`www` must be an **A** record now, not a CNAME to GitHub: delete the old `www` CNAME first.)

Check from your computer until each returns the static IP (usually 5–30 minutes):

```bash
nslookup yourdomain.com
nslookup www.yourdomain.com
nslookup rooms.yourdomain.com
```

---

## Part 3: Install everything on the server

Lightsail → instance → **Connect using SSH** (opens a terminal in the browser). The first time, paste:

```bash
git clone https://github.com/postpole/rockclimber.git
cd rockclimber/server
sudo bash setup-lightsail.sh rooms.yourdomain.com "https://yourdomain.com,https://www.yourdomain.com,https://postpole.github.io" "www.yourdomain.com,yourdomain.com"
```

(If you already cloned it before, run `cd ~/rockclimber && git pull && cd server` instead of the first two lines.)

- 1st value: the room server's address.
- 2nd value: the **websites allowed to use the room server** (no paths, no trailing slash).
- 3rd value: the **website's addresses**. The first one serves the game; the others redirect to it.

It installs Node.js and Caddy, starts the room server and the website, and prints `Local check: ok …` at the end.
If you changed DNS only just before running it, run `sudo systemctl reload caddy` once the `nslookup` checks pass,
so Caddy fetches the certificates straight away.

### Check it

- **`https://www.yourdomain.com`** opens the game, with a padlock.
- **`https://yourdomain.com`** redirects to it.
- **`https://rooms.yourdomain.com/health`** says `ok · 0 rooms · 0 players`.

---

## Part 4: GitHub settings (once)

1. **Room server address for the build:** repository → **Settings → Secrets and variables → Actions → Variables** →
   **New repository variable**: Name `ROOM_SERVER_URL`, Value `wss://rooms.yourdomain.com` (note **wss://**, no
   trailing slash). Without it the game builds without rooms and the Create Room button is hidden.
2. **GitHub Pages without the custom domain:** **Settings → Pages → Custom domain** → **Remove** (if it's set).
   The domain now points at Lightsail, so GitHub Pages stays at its own address as a backup copy.
3. **Actions** tab → **Deploy to GitHub Pages** → **Run workflow** (or push any commit). Within a minute of it
   finishing, the server has the new build.

**Test rooms:** create a room on your laptop, open the link on your phone (mobile data, not Wi-Fi, to test from
outside), and check you see each other on the wall.

---

## Updating the server later

> **After the room modes update (competitive / collaborative), and again after the Hands/Feet swap update:** run the update below once. Until then the live room
> server only knows the old protocol: competitive rooms still work, collaborative rooms don't (nobody gets a Hands /
> Feet spot).

The **website updates itself** from GitHub (every minute). You only need SSH when `server/` changes (the room server
or this setup script):

```bash
cd ~/rockclimber && git pull
cd server && sudo bash setup-lightsail.sh rooms.yourdomain.com "https://yourdomain.com,https://www.yourdomain.com,https://postpole.github.io" "www.yourdomain.com,yourdomain.com"
```

Rooms live in the room server's memory, so rooms open at that moment end (their players go back to solo play).
Update when few people are playing.

## Useful commands (on the server)

| What | Command |
|---|---|
| Room server running? | `systemctl status rockclimber-rooms` |
| Room server logs | `journalctl -u rockclimber-rooms -f` |
| HTTPS / website logs | `journalctl -u caddy -f` |
| Website updates (last runs) | `journalctl -u rockclimber-site -n 20` |
| Update the website right now | `sudo systemctl start rockclimber-site` |
| Restart the room server | `sudo systemctl restart rockclimber-rooms` |
| Rooms and players right now | `curl -s localhost:8080/health` |

## Troubleshooting

| Symptom | Check |
|---|---|
| No padlock / site doesn't load | `nslookup www.yourdomain.com` returns the static IP? Port 443 open (from IPv4 too)? Then `sudo systemctl reload caddy` and `journalctl -u caddy -n 50` |
| Website doesn't show the latest version | Did the **Deploy to GitHub Pages** run finish green? `journalctl -u rockclimber-site -n 20` on the server; hard-refresh the browser |
| Create Room button missing | `ROOM_SERVER_URL` variable set, and the deploy re-run after setting it? |
| "Can't reach the room server" in the game | Open `https://rooms.yourdomain.com/health`. The site's exact address must be in the 2nd value of the setup command; rerun it with the corrected list |
| Works on Wi-Fi, not on some networks | Very strict networks may block WebSockets; rare, nothing to fix on our side |

## Running it on your own computer (development)

```bash
npm run room-server   # room server on port 8080 (any origin allowed)
npm run dev           # the game; in dev it uses ws://<this machine>:8080 automatically
```

Phones on the same Wi-Fi can use the dev server's Network URL and rooms work there too.
