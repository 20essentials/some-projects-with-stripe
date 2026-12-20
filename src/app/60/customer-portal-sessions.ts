import 'server-only'

import Stripe from 'stripe'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const stripe = new Stripe(secret)

/************** CREATE CUSTOMER PORTAL SESSION **************/

export async function createCustomerPortalSession(
  params: Parameters<typeof stripe.billingPortal.sessions.create>[0]
): Promise<Awaited<ReturnType<typeof stripe.billingPortal.sessions.create>>> {
  try {
    const session = await stripe.billingPortal.sessions.create(params)

    /*
    {
      "id": "bps_1MrSjzLkdIwHu7ixex0IvU9b",
      "object": "billing_portal.session",
      "configuration": "bpc_1MAhNDLkdIwHu7ixckACO1Jq",
      "created": 1680210639,
      "customer": "cus_NciAYcXfLnqBoz",
      "flow": null,
      "livemode": false,
      "locale": null,
      "on_behalf_of": null,
      "return_url": "https://example.com/account",
      "url": "https://billing.stripe.com/p/session?secret=test_YWNjdF8xTTJKVGtMa2RJd0h1N2l4LF9OY2lBYjJXcHY4a2NPck96UjBEbFVYRnU5bjlwVUF50100BUtQs3bl"
    }
    */

    return session
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create customer portal session')
  }
}
