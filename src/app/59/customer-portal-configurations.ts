import 'server-only'

import Stripe from 'stripe'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const stripe = new Stripe(secret)

/************** CREATE CUSTOMER PORTAL CONFIGURATION **************/

export async function createCustomerPortalConfiguration(
  params: Parameters<typeof stripe.billingPortal.configurations.create>[0]
): Promise<Awaited<ReturnType<typeof stripe.billingPortal.configurations.create>>> {
  try {
    const configuration = await stripe.billingPortal.configurations.create(params)

    /*
    {
      "id": "bpc_1MrnZsLkdIwHu7ixNiQL1xPM",
      "object": "billing_portal.configuration",
      "active": true,
      "business_profile": {
        "headline": null,
        "privacy_policy_url": null,
        "terms_of_service_url": null
      },
      "created": 1680290736,
      "features": {
        "customer_update": {
          "allowed_updates": ["email", "tax_id"],
          "enabled": true
        },
        "invoice_history": {
          "enabled": true
        }
      },
      "is_default": false,
      "livemode": false,
      "metadata": {},
      "updated": 1680290736
    }
    */

    return configuration
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create customer portal configuration')
  }
}

/************** UPDATE CUSTOMER PORTAL CONFIGURATION **************/

export async function updateCustomerPortalConfiguration(
  configurationId: string,
  params?: Parameters<typeof stripe.billingPortal.configurations.update>[1]
): Promise<Awaited<ReturnType<typeof stripe.billingPortal.configurations.update>>> {
  try {
    const configuration = await stripe.billingPortal.configurations.update(
      configurationId,
      params
    )

    /*
    {
      "id": "bpc_1MrnZsLkdIwHu7ixNiQL1xPM",
      "object": "billing_portal.configuration",
      "active": true,
      "business_profile": {
        "headline": null,
        "privacy_policy_url": "https://example.com/new_privacy_url",
        "terms_of_service_url": "https://example.com/new_terms_of_service_url"
      },
      "created": 1680290736,
      "is_default": false,
      "livemode": false,
      "metadata": {},
      "updated": 1688593779
    }
    */

    return configuration
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to update customer portal configuration')
  }
}

/************** RETRIEVE CUSTOMER PORTAL CONFIGURATION **************/

export async function retrieveCustomerPortalConfiguration(
  configurationId: string
): Promise<Awaited<ReturnType<typeof stripe.billingPortal.configurations.retrieve>>> {
  try {
    const configuration = await stripe.billingPortal.configurations.retrieve(
      configurationId
    )

    /*
    {
      "id": "bpc_1MrnZsLkdIwHu7ixNiQL1xPM",
      "object": "billing_portal.configuration",
      "active": true,
      "business_profile": {
        "headline": null,
        "privacy_policy_url": null,
        "terms_of_service_url": null
      },
      "created": 1680290736,
      "default_return_url": null,
      "is_default": false,
      "livemode": false,
      "login_page": {
        "enabled": false,
        "url": null
      },
      "metadata": {},
      "updated": 1680290736
    }
    */

    return configuration
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to retrieve customer portal configuration')
  }
}

/************** LIST CUSTOMER PORTAL CONFIGURATIONS **************/

export async function listCustomerPortalConfigurations(
  params?: Parameters<typeof stripe.billingPortal.configurations.list>[0]
): Promise<Awaited<ReturnType<typeof stripe.billingPortal.configurations.list>>> {
  try {
    const configurations = await stripe.billingPortal.configurations.list(params)

    /*
    {
      "object": "list",
      "url": "/v1/billing_portal/configurations",
      "has_more": false,
      "data": [
        {
          "id": "bpc_1MrnZsLkdIwHu7ixNiQL1xPM",
          "object": "billing_portal.configuration",
          "active": true,
          "created": 1680290736,
          "is_default": false,
          "livemode": false,
          "metadata": {},
          "updated": 1680290736
        }
      ]
    }
    */

    return configurations
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list customer portal configurations')
  }
}
