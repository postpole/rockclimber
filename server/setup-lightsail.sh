#!/usr/bin/env bash
# Set up (or update) the Rockclimber room server, and optionally the game website, on an Ubuntu Lightsail instance.
#
#   sudo bash setup-lightsail.sh <room-domain> <site-origins> [<site-domains>]
#   e.g. sudo bash setup-lightsail.sh rooms.example.com "https://example.com,https://www.example.com" "www.example.com,example.com"
#
# Installs Node.js 24 and Caddy, copies the room server to /opt/rockclimber-rooms, runs it as a systemd service
# (user "rooms", port 8080 on localhost only) and puts Caddy in front of it on 80/443 with a free HTTPS
# certificate from Let's Encrypt.
# With <site-domains> it also serves the game itself: the first domain serves it, the others redirect to it. The built
# game comes from the repo's "site" branch (the GitHub deploy publishes every build there) and a timer pulls it every
# minute, so pushing to GitHub updates the website by itself.
# Safe to run again: that's how you update after a `git pull`.
set -euo pipefail

DOMAIN="${1:-}"
ORIGINS="${2:-}"
SITES="${3:-}"
REPO="${REPO:-https://github.com/postpole/rockclimber.git}"
if [[ -z "$DOMAIN" || -z "$ORIGINS" ]]; then
  echo "Usage: sudo bash setup-lightsail.sh <room-domain> <site-origins> [<site-domains>]"
  echo '  e.g. sudo bash setup-lightsail.sh rooms.example.com "https://example.com,https://www.example.com" "www.example.com,example.com"'
  exit 1
fi
if [[ $EUID -ne 0 ]]; then echo "Run it with sudo."; exit 1; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
APP=/opt/rockclimber-rooms
SITE_DIR=/opt/rockclimber-site

echo "==> Packages"
apt-get update -y
apt-get install -y ca-certificates curl gnupg git debian-keyring debian-archive-keyring apt-transport-https

if ! command -v node >/dev/null || [[ "$(node -v | cut -d. -f1 | tr -d v)" -lt 22 ]]; then
  echo "==> Node.js 24"
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -y nodejs
fi

if ! command -v caddy >/dev/null; then
  echo "==> Caddy (HTTPS in front of the server)"
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
fi

echo "==> Room server in $APP"
id -u rooms >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin rooms
mkdir -p "$APP"
cp "$HERE/room-server.mjs" "$HERE/package.json" "$HERE/package-lock.json" "$APP/"
(cd "$APP" && npm ci --omit=dev --no-audit --no-fund)
chown -R rooms:rooms "$APP"

cat > /etc/systemd/system/rockclimber-rooms.service <<UNIT
[Unit]
Description=Rockclimber room server
After=network.target

[Service]
User=rooms
WorkingDirectory=$APP
Environment=PORT=8080
Environment=HOST=127.0.0.1
Environment=ALLOWED_ORIGINS=$ORIGINS
ExecStart=/usr/bin/node $APP/room-server.mjs
Restart=always
RestartSec=2
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT

echo "==> Caddy for $DOMAIN"
cat > /etc/caddy/Caddyfile <<CADDY
$DOMAIN {
	reverse_proxy 127.0.0.1:8080
}
CADDY

if [[ -n "$SITES" ]]; then
  IFS=',' read -ra SITE_LIST <<< "$SITES"
  MAIN="${SITE_LIST[0]}"
  echo "==> Website ${SITES} (files from the \"site\" branch, updated every minute)"
  id -u site >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin site
  if [[ ! -d "$SITE_DIR/.git" ]]; then
    rm -rf "$SITE_DIR"
    git clone -q --depth 1 --branch site "$REPO" "$SITE_DIR"
  fi
  chown -R site:site "$SITE_DIR"

  cat > /usr/local/bin/rockclimber-site-pull <<'PULL'
#!/usr/bin/env bash
# Update the website to the latest build on the "site" branch (run every minute by rockclimber-site.timer).
set -euo pipefail
cd /opt/rockclimber-site
git fetch -q --depth 1 origin site
git reset -q --hard origin/site
PULL
  chmod 755 /usr/local/bin/rockclimber-site-pull

  cat > /etc/systemd/system/rockclimber-site.service <<UNIT
[Unit]
Description=Update the Rockclimber website from GitHub
After=network-online.target

[Service]
Type=oneshot
User=site
ExecStart=/usr/local/bin/rockclimber-site-pull
UNIT

  cat > /etc/systemd/system/rockclimber-site.timer <<UNIT
[Unit]
Description=Update the Rockclimber website every minute

[Timer]
OnBootSec=30
OnUnitActiveSec=60

[Install]
WantedBy=timers.target
UNIT

  cat >> /etc/caddy/Caddyfile <<CADDY

$MAIN {
	root * $SITE_DIR
	encode zstd gzip
	@git path /.git /.git/*
	respond @git 404
	@assets path /assets/*
	header @assets Cache-Control "public, max-age=31536000, immutable"
	@page path / /index.html
	header @page Cache-Control "no-cache"
	file_server {
		hide .git
	}
}
CADDY
  for d in "${SITE_LIST[@]:1}"; do
    cat >> /etc/caddy/Caddyfile <<CADDY

$d {
	redir https://$MAIN{uri} permanent
}
CADDY
  done
fi

caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null

systemctl daemon-reload
systemctl enable --now rockclimber-rooms
systemctl restart rockclimber-rooms
if [[ -n "$SITES" ]]; then
  systemctl enable --now rockclimber-site.timer
  systemctl start rockclimber-site.service || true
fi
systemctl enable --now caddy
systemctl reload caddy || systemctl restart caddy

sleep 2
echo
echo "==> Local check: $(curl -fsS http://127.0.0.1:8080/health || echo 'room server not answering: journalctl -u rockclimber-rooms -n 50')"
echo "==> Done. https://$DOMAIN/health should answer \"ok\"."
if [[ -n "$SITES" ]]; then
  echo "    Website: https://$MAIN as soon as its DNS points at this server (Caddy gets the certificate by itself;"
  echo "    run 'sudo systemctl reload caddy' right after changing DNS to make it try again straight away)."
fi
echo "    Logs: journalctl -u rockclimber-rooms -f   ·   journalctl -u caddy -f"
