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

## 3. Turn on the shop (Stripe)

Until Stripe is connected, the shop shows sample products and the checkout
button is disabled ("Checkout not connected yet").

**In the Stripe dashboard** (start in *test mode*):

1. **Products**: add one product per shop item, with a photo and a short
   description. Add one *one-time* price per option (size, colour) and give
   each price a **nickname** like `S`, `M`, `L`. Optional product metadata:
   `order` (sort position), `caption` (the handwritten polaroid caption),
   `scene` (placeholder illustration if there's no photo), `hidden=true`.
2. **Developers → Webhooks → Add endpoint**:
   `https://<your-domain>/api/webhook`, event `checkout.session.completed`
   (and `checkout.session.async_payment_succeeded`). Copy the signing secret.
3. **Settings → Public details**: add your terms of service URL, then set
   `STRIPE_REQUIRE_TERMS=true` below so buyers must accept them.
4. For automatic VAT, set up **Stripe Tax** and set `STRIPE_AUTOMATIC_TAX=true`.
   (Selling worldwide means non-EU sales need their own tax and customs
   handling. Check this with a tax advisor.)

**On the droplet**, edit `/etc/americanish/secrets.env` (readable by root
only), then run `americanish-deploy`:

```bash
STRIPE_SECRET_KEY=sk_test_...        # a restricted key works too (rk_test_...)
STRIPE_WEBHOOK_SECRET=whsec_...
```

Use the **test** keys first and pay with Stripe's test card `4242 4242 4242 4242`
(any future date, any CVC). Paid orders appear in the Stripe dashboard and are
also appended to `/var/lib/docker/volumes/americanish_orders/_data/orders.jsonl`.
Only switch to `sk_live_...` keys after the legal pages (below) have their final
text. The API logs `Stripe test` or `Stripe LIVE` on start so you can tell which.

Shipping prices default to Germany €4.90, EU €9.90, rest of world €17.90. Change
them with `SHIPPING_DE_CENTS`, `SHIPPING_EU_CENTS`, `SHIPPING_WORLD_CENTS`, or
create Shipping Rates in Stripe and set `SHIPPING_RATE_DE`, `SHIPPING_RATE_EU`,
`SHIPPING_RATE_WORLD` to their `shr_...` ids. Russia and Belarus are never shipped
to; add more with `SHIP_BLOCKED=XX,YY`.

**Before taking real orders**, the shop needs final text on its legal pages
(Imprint, Privacy policy, Terms, Returns, Shipping & payment; the placeholders
in the site list what each must cover). German shops are legally required to have
them, and a lawyer or legal-text service should write them.

## 4. Ship updates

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
- The shop API (`/api/...`) runs in its own container. Customers never send
  prices: the server checks every item against the catalogue in Stripe.
- `/healthz` on the web container returns `ok`. Docker uses it to report
  whether the container is healthy (`docker compose ps`).
- Cost: the default size is DigitalOcean's smallest regular droplet,
  billed monthly by DigitalOcean.
