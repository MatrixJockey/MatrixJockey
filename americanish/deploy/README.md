# Deploying Americanish to its own DigitalOcean droplet

The site runs as two Docker containers on one droplet:

- **web**: nginx serving the built React site
- **caddy**: the public entry point on ports 80/443, with automatic HTTPS
  certificates once a domain points at the droplet

It's a separate droplet, so nothing on your existing droplets is touched.

## 1. Create the droplet

### Option A: one command with `doctl`

Install [doctl](https://docs.digitalocean.com/reference/doctl/how-to/install/),
run `doctl auth init`, and make sure your account has an SSH key. Then, from
the `americanish` folder:

```bash
./deploy/create-droplet.sh
```

Defaults: name `americanish`, Frankfurt (`fra1`), the smallest regular size
(`s-1vcpu-1gb`), Ubuntu 24.04. Override any of them:

```bash
NAME=americanish REGION=ams3 SIZE=s-1vcpu-2gb SSH_KEY=my-laptop ./deploy/create-droplet.sh
```

### Option B: the DigitalOcean control panel

1. **Create → Droplets**, choose **Ubuntu 24.04**, a region (Frankfurt is
   closest to Berlin) and the smallest **Basic** size.
2. Add your SSH key.
3. Under **Advanced options → Add initialization scripts (user data)**, paste
   the whole of [`cloud-init.yaml`](cloud-init.yaml).
4. Create it.

Either way, first boot takes about 3–5 minutes (system updates, Docker, the
site build). Then open `http://<droplet-ip>/`.

To watch progress: `ssh root@<droplet-ip> tail -f /var/log/cloud-init-output.log`

## 2. Add a domain and HTTPS (optional)

1. Point the domain's DNS at the droplet: an `A` record for `@` (and `www`
   if you want it) with the droplet's IP.
2. On the droplet, set the domain and redeploy:

   ```bash
   ssh root@<droplet-ip>
   sed -i 's|^SITE_ADDRESS=.*|SITE_ADDRESS=americanish.berlin, www.americanish.berlin|' /etc/americanish.env
   americanish-deploy
   ```

Caddy fetches and renews the certificates itself. HTTP redirects to HTTPS.

## 3. Ship updates

Push to the `americanish-site` branch, then:

```bash
ssh root@<droplet-ip> americanish-deploy
```

That pulls the latest code, rebuilds the site and restarts it with a few
seconds of downtime. To deploy a different branch, change `REPO_BRANCH` in
`/etc/americanish.env` first.

## Run the same setup on your own machine

```bash
docker compose up -d --build   # http://localhost
docker compose down
```

## Notes

- The droplet's firewall (ufw) allows only SSH, HTTP and HTTPS.
- Security updates install automatically (`unattended-upgrades`).
- `/healthz` on the web container returns `ok`. Docker uses it to report
  whether the container is healthy (`docker compose ps`).
- Cost: the default size is DigitalOcean's smallest regular droplet,
  billed monthly by DigitalOcean.
