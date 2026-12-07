#!/bin/sh
# Create a new DigitalOcean droplet running the Americanish site.
# Needs doctl, logged in (`doctl auth init`), and an SSH key added to your
# DigitalOcean account. Override any default with an environment variable:
#
#   SSH_KEY=my-laptop ./deploy/create-droplet.sh
#   NAME=americanish-staging REGION=ams3 SIZE=s-1vcpu-2gb ./deploy/create-droplet.sh
set -eu

NAME=${NAME:-americanish}
REGION=${REGION:-fra1}          # Frankfurt, closest to Berlin
SIZE=${SIZE:-s-1vcpu-1gb}       # smallest regular droplet
IMAGE=${IMAGE:-ubuntu-24-04-x64}
SSH_KEY=${SSH_KEY:-$(doctl compute ssh-key list --format ID --no-header | head -n1)}

if [ -z "$SSH_KEY" ]; then
  echo "No SSH key found in your DigitalOcean account. Add one first:" >&2
  echo "  doctl compute ssh-key import my-key --public-key-file ~/.ssh/id_ed25519.pub" >&2
  exit 1
fi

cd "$(dirname "$0")"
doctl compute droplet create "$NAME" \
  --region "$REGION" \
  --size "$SIZE" \
  --image "$IMAGE" \
  --ssh-keys "$SSH_KEY" \
  --user-data-file cloud-init.yaml \
  --tag-names americanish \
  --enable-monitoring \
  --wait \
  --format Name,PublicIPv4,Region,Status

echo
echo "The droplet is up. First-boot setup takes about 3-5 minutes; then open"
echo "http://<PublicIPv4 above>/ in a browser."
