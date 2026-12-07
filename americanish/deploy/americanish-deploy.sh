#!/bin/sh
# Fetch the latest site code and (re)start it. Safe to run any time:
#   ssh root@<droplet-ip> americanish-deploy
set -eu
. "${AMERICANISH_ENV:-/etc/americanish.env}"
SRC=${SRC:-/opt/americanish}

git -C "$SRC" fetch --depth 1 origin "$REPO_BRANCH"
git -C "$SRC" reset --hard FETCH_HEAD

# Work out the public URL for Stripe's return links if it isn't set.
if [ -z "${SITE_URL:-}" ]; then
  case "$SITE_ADDRESS" in
    :*)
      ip=$(curl -fsS --max-time 3 http://169.254.169.254/metadata/v1/interfaces/public/0/ipv4/address 2>/dev/null || hostname -I | cut -d' ' -f1)
      SITE_URL="http://$ip"
      ;;
    *) SITE_URL="https://$(echo "$SITE_ADDRESS" | cut -d, -f1 | tr -d ' ')" ;;
  esac
fi

cd "$SRC/americanish"
cat > .env <<CONF
SITE_ADDRESS=$SITE_ADDRESS
SITE_URL=$SITE_URL
SECRETS_FILE=${SECRETS_FILE:-/etc/americanish/secrets.env}
CONF
docker compose up -d --build --remove-orphans
docker image prune -f >/dev/null
echo "Deployed $(git -C "$SRC" rev-parse --short HEAD) to $SITE_URL"
