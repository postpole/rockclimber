#!/usr/bin/env bash
# Set up (or update) the Rockclimber room server on a fresh Ubuntu Lightsail instance.
#
#   sudo bash setup-lightsail.sh <room-domain> <site-origins>
#   e.g. sudo bash setup-lightsail.sh rooms.example.com "https://example.com,https://www.example.com"
#
# Installs Node.js 24 and Caddy, copies the server to /opt/rockclimber-rooms, runs it as a systemd service
# (user "rooms", port 8080 on localhost only) and puts Caddy in front of it on 80/443 with a free HTTPS
# certificate from Let's Encrypt. Safe to run again: that's how you update after a `git pull`.
set -euo pipefail

DOMAIN="${1:-}"
ORIGINS="${2:-}"
if [[ -z "$DOMAIN" || -z "$ORIGINS" ]]; then
  echo "Usage: sudo bash setup-lightsail.sh <room-domain> <site-origins>"
  echo '  e.g. sudo bash setup-lightsail.sh rooms.example.com "https://example.com,https://www.example.com"'
  exit 1
fi
if [[ $EUID -ne 0 ]]; then echo "Run it with sudo."; exit 1; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
APP=/opt/rockclimber-rooms

echo "==> Packages"
apt-get update -y
apt-get install -y ca-certificates curl gnupg debian-keyring debian-archive-keyring apt-transport-https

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

cat > /etc/systemd/system/rockclimber-rooms.service <<EOF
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
EOF

echo "==> Caddy for $DOMAIN"
cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
	reverse_proxy 127.0.0.1:8080
}
EOF

systemctl daemon-reload
systemctl enable --now rockclimber-rooms
systemctl restart rockclimber-rooms
systemctl enable --now caddy
systemctl reload caddy || systemctl restart caddy

sleep 2
echo
echo "==> Local check: $(curl -fsS http://127.0.0.1:8080/health || echo 'room server not answering: journalctl -u rockclimber-rooms -n 50')"
echo "==> Done. In a minute, https://$DOMAIN/health should answer \"ok\" (Caddy fetches the certificate on first use)."
echo "    Logs: journalctl -u rockclimber-rooms -f   ·   journalctl -u caddy -f"
