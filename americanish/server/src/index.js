import Stripe from 'stripe'
import { createApp } from './app.js'
import { config } from './config.js'

const stripe = config.stripeKey ? new Stripe(config.stripeKey, { maxNetworkRetries: 2, timeout: 15_000 }) : null

const mode = !stripe ? 'demo (no STRIPE_SECRET_KEY)' : config.stripeKey.startsWith('sk_live_') || config.stripeKey.startsWith('rk_live_') ? 'LIVE' : 'test'
console.info(`Americanish shop API on :${config.port} – Stripe ${mode}`)
if (stripe && !config.webhookSecret) console.warn('STRIPE_WEBHOOK_SECRET is not set: paid orders will not be recorded.')

createApp({ stripe, config }).listen(config.port)
