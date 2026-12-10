# Rockclimber: hosting guide

The game is split across two places:

| What | Where | Address (example) |
|---|---|---|
| The game (HTML, JS, CSS) for everyone | **GitHub Pages** (free) | `https://yourdomain.com`, `https://www.yourdomain.com` |
| Rooms (climbing together) | **AWS Lightsail** (this folder) | `wss://rooms.yourdomain.com` |

Replace `yourdomain.com` with your domain everywhere below.

## How one domain can point at two servers

DNS works **per name**, not per domain. Every name under your domain has its own records, and a browser looks up the
exact name it's visiting:

```
yourdomain.com        →  A records      →  GitHub Pages   (the game)
www.yourdomain.com    →  CNAME          →  GitHub Pages   (the game)
rooms.yourdomain.com  →  A record       →  your Lightsail server (rooms)
```

So players open `yourdomain.com` (served by GitHub), and when they create or join a room the game connects to
`rooms.yourdomain.com` (your Lightsail server). They never see the second address.

---

## Part 1: The game on your domain (GitHub Pages)

1. **GitHub:** open the repository → **Settings → Pages → Custom domain**. Enter `www.yourdomain.com` and click **Save**.
   (Leave "Build and deployment" on **GitHub Actions**. No `CNAME` file is needed.)
2. **GoDaddy:** go to **My Products → your domain → DNS → DNS Records**.
   - **Delete** the default `A` record for `@` that says **Parked** (or any `A` record for `@` that points somewhere
     else), and the default `CNAME` for `www` if it exists. Also turn off **Forwarding** if it's on.
   - **Add** four `A` records:

     | Type | Name | Value | TTL |
     |---|---|---|---|
     | A | `@` | `185.199.108.153` | 1 hour |
     | A | `@` | `185.199.109.153` | 1 hour |
     | A | `@` | `185.199.110.153` | 1 hour |
     | A | `@` | `185.199.111.153` | 1 hour |

   - **Add** one `CNAME` record:

     | Type | Name | Value | TTL |
     |---|---|---|---|
     | CNAME | `www` | `postpole.github.io` | 1 hour |

3. **Verify the domain on GitHub (recommended, stops anyone else claiming it):** your GitHub profile →
   **Settings → Pages → Add a domain** → enter `yourdomain.com`. GitHub shows a **TXT** record
   (name like `_github-pages-challenge-postpole`). Add it in GoDaddy exactly as shown, then click **Verify**.
4. Wait for **Settings → Pages** to show the DNS check as successful (minutes, up to 24–48 h), then tick
   **Enforce HTTPS**. The certificate can take up to an hour after that.

`https://yourdomain.com` and `https://www.yourdomain.com` now open the game. Solo play works fully at this point.

---

## Part 2: The room server (AWS Lightsail)

### 2.1 Create the server

1. Open the **Lightsail console** (lightsail.aws.amazon.com) → **Create instance**.
2. **Region:** the one closest to most of your players (e.g. Mumbai `ap-south-1` for India).
3. **Platform:** Linux/Unix. **Blueprint:** *OS Only* → **Ubuntu 24.04 LTS**.
4. **Plan:** the smallest plan with **1 GB RAM** is plenty (hundreds of rooms at once). Your $100 credit covers it
   for many months; check when the credit expires in **Billing → Credits**.
5. Name it `rockclimber-rooms` → **Create instance**. Wait until it shows **Running**.

### 2.2 Give it a fixed address

1. Lightsail → **Networking → Create static IP** → attach it to `rockclimber-rooms`.
2. Note the IP (e.g. `13.233.10.20`). It stays the same even if you reboot the server.

### 2.3 Open the HTTPS port

Instance → **Networking** tab → **IPv4 Firewall** → **Add rule** → **HTTPS (443)** → Create.
You should now have **SSH (22)**, **HTTP (80)** and **HTTPS (443)**. Don't open 8080: the room server only
listens inside the machine, and Caddy passes traffic to it.

### 2.4 Point `rooms.yourdomain.com` at it (GoDaddy)

GoDaddy → your domain → **DNS Records** → **Add**:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `rooms` | your static IP (e.g. `13.233.10.20`) | 1 hour |

Check it (from your computer): `nslookup rooms.yourdomain.com` should return the static IP. Give it a few minutes.
**Wait for this before 2.5**: the HTTPS certificate is only issued once the name points at the server.

### 2.5 Install the room server

Lightsail → instance → **Connect using SSH** (opens a terminal in the browser). Paste:

```bash
git clone https://github.com/postpole/rockclimber.git
cd rockclimber/server
sudo bash setup-lightsail.sh rooms.yourdomain.com "https://yourdomain.com,https://www.yourdomain.com,https://postpole.github.io"
```

- The first value is the room server's own address.
- The second is the list of **websites allowed to use your room server** (no paths, no trailing slash). Keep
  `https://postpole.github.io` in the list only if you still want rooms to work on the old GitHub address.

It installs Node.js and Caddy, starts the room server, and prints `Local check: ok …` at the end.

### 2.6 Check it from your computer

Open **`https://rooms.yourdomain.com/health`** in a browser. It should say `ok · 0 rooms · 0 players` with a padlock
(valid HTTPS). If it doesn't load yet, wait a minute (Caddy fetches the certificate on the first request).

---

## Part 3: Connect the game to the room server

1. GitHub → repository → **Settings → Secrets and variables → Actions → Variables** tab → **New repository variable**:
   - Name: `ROOM_SERVER_URL`
   - Value: `wss://rooms.yourdomain.com` (note **wss://**, no trailing slash)
2. **Actions** tab → **Deploy to GitHub Pages** → **Run workflow** (or push any commit).
3. When it finishes, open `https://yourdomain.com`: the **👥 Create Room** button appears at the top right.
   (Without the variable the game builds without rooms and the button is hidden.)

**Test it:** create a room on your laptop, open the link on your phone (mobile data, not Wi-Fi, to test from outside),
and check you see each other on the wall.

---

## Updating the room server later

After changes to `server/` are pushed to GitHub, connect with SSH and run:

```bash
cd rockclimber && git pull
cd server && sudo bash setup-lightsail.sh rooms.yourdomain.com "https://yourdomain.com,https://www.yourdomain.com"
```

Rooms live in the server's memory, so rooms open at that moment end (their players go back to solo play). Update when few people are playing.

## Useful commands (on the server)

| What | Command |
|---|---|
| Is it running? | `systemctl status rockclimber-rooms` |
| Live logs | `journalctl -u rockclimber-rooms -f` |
| HTTPS / Caddy logs | `journalctl -u caddy -f` |
| Restart | `sudo systemctl restart rockclimber-rooms` |
| Rooms and players right now | `curl -s localhost:8080/health` |

## Troubleshooting

| Symptom | Check |
|---|---|
| `/health` doesn't load, no padlock | `nslookup rooms.yourdomain.com` returns the static IP? Port 443 open in the Lightsail firewall? `journalctl -u caddy -n 50` |
| Create Room button missing on the site | `ROOM_SERVER_URL` variable set, and the deploy re-run after setting it? |
| "Can't reach the room server" in the game | Open `https://rooms.yourdomain.com/health`. The site's address must be in the allowed list from step 2.5 (exactly, e.g. `https://www.yourdomain.com`); rerun the setup script with the corrected list |
| Works on Wi-Fi, not on some networks | Very strict networks may block WebSockets; rare, nothing to fix on our side |

## Running it on your own computer (development)

```bash
npm run room-server   # room server on port 8080 (any origin allowed)
npm run dev           # the game; in dev it uses ws://<this machine>:8080 automatically
```

Phones on the same Wi-Fi can use the dev server's Network URL and rooms work there too.
