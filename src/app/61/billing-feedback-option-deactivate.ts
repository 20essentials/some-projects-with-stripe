import 'server-only'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const baseUrl =
  'https://api.stripe.com/v1/billing/feedback_options'

const headers = {
  Authorization: `Bearer ${secret}`,
  'Content-Type': 'application/x-www-form-urlencoded',
  'Stripe-Version': '2026-12-16.endive'
}

type BillingFeedbackOption = {
  id: string
  object: 'billing.feedback_option'
  description: string
  livemode: boolean
  status: 'active' | 'inactive'
  status_transitions: {
    deactivated_at: number | null
  }
}

/************** DEACTIVATE BILLING FEEDBACK OPTION **************/

export async function deactivateBillingFeedbackOption(
  feedbackOptionId: string,
  params: {
    expand?: string[]
  } = {}
): Promise<BillingFeedbackOption> {
  try {
    const body = new URLSearchParams()

    params.expand?.forEach((field) =>
      body.append('expand[]', field)
    )

    const response = await fetch(
      `${baseUrl}/${encodeURIComponent(feedbackOptionId)}/deactivate`,
      {
        method: 'POST',
        headers,
        body: body.size > 0 ? body : undefined
      }
    )

    if (!response.ok) {
      throw new Error(
        `Stripe API request failed: ${response.status}`
      )
    }

    const feedbackOption =
      (await response.json()) as BillingFeedbackOption

    /*
    {
      "id": "fo_1MowQVLkdIwHu7ixeRlqHVzs",
      "object": "billing.feedback_option",
      "description": "Too expensive",
      "livemode": false,
      "status": "inactive",
      "status_transitions": {
        "deactivated_at": 1680651600
      }
    }
    */

    return feedbackOption
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to deactivate billing feedback option')
  }
}
