#!/bin/sh
# One-time setup for an Ubuntu 24.04 droplet: Docker, firewall, automatic
# security updates, then the first deploy. Safe to run again.
#
# On an existing droplet:
#   ssh root@<droplet-ip> 'sh -s' < deploy/bootstrap.sh
# New droplets run it automatically through cloud-init.yaml.
set -eu

REPO_URL=${REPO_URL:-https://github.com/MatrixJockey/MatrixJockey.git}
REPO_BRANCH=${REPO_BRANCH:-americanish-site}

export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -yq docker.io docker-compose-v2 git ufw unattended-upgrades
systemctl enable --now docker

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable

# Settings: kept if they already exist, so re-running never overwrites them.
if [ ! -f /etc/americanish.env ]; then
  cat > /etc/americanish.env <<CONF
REPO_URL=$REPO_URL
REPO_BRANCH=$REPO_BRANCH
# ":80" serves plain HTTP on the droplet's IP. Set your domain here
# (e.g. "americanish.berlin, www.americanish.berlin") for automatic HTTPS.
SITE_ADDRESS=:80
# Public address of the site, used for Stripe's return links. Leave empty
# to work it out from SITE_ADDRESS.
SITE_URL=
CONF
fi

mkdir -p /etc/americanish
if [ ! -f /etc/americanish/secrets.env ]; then
  cat > /etc/americanish/secrets.env <<'CONF'
# Stripe settings for the shop. Readable by root only. After editing, run
# americanish-deploy. Test keys start with sk_test_, live keys with sk_live_.
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
# STRIPE_AUTOMATIC_TAX=true
# STRIPE_REQUIRE_TERMS=true
# SHIPPING_DE_CENTS=490
# SHIPPING_EU_CENTS=990
# SHIPPING_WORLD_CENTS=1790
CONF
fi
chmod 600 /etc/americanish/secrets.env

. /etc/americanish.env
if [ ! -d /opt/americanish/.git ]; then
  git clone --depth 1 --branch "$REPO_BRANCH" "$REPO_URL" /opt/americanish
fi
ln -sf /opt/americanish/americanish/deploy/americanish-deploy.sh /usr/local/bin/americanish-deploy

americanish-deploy
