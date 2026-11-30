import 'server-only'

import Stripe from 'stripe'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const stripe = new Stripe(secret)

/************** CREATE CREDIT NOTE **************/

export async function createCreditNote(
  params: Parameters<typeof stripe.creditNotes.create>[0]
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.create>>> {
  try {
    const creditNote = await stripe.creditNotes.create(params)

    /*
    {
      "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
      "object": "credit_note",
      "amount": 1099,
      "amount_shipping": 0,
      "created": 1681750958,
      "currency": "usd",
      "customer": "cus_NjLgPhUokHubJC",
      "customer_balance_transaction": null,
      "discount_amount": 0,
      "discount_amounts": [],
      "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
      "lines": {
        "object": "list",
        "data": [
          {
            "id": "cnli_1MxvRqLkdIwHu7ixFpdhBFQf",
            "object": "credit_note_line_item",
            "amount": 1099,
            "description": "T-shirt",
            "discount_amount": 0,
            "discount_amounts": [],
            "invoice_line_item": "il_1MxvRlLkdIwHu7ixnkbntxUV",
            "livemode": false,
            "quantity": 1,
            "tax_rates": [],
            "taxes": [],
            "type": "invoice_line_item",
            "unit_amount": 1099,
            "unit_amount_decimal": "1099"
          }
        ],
        "has_more": false,
        "url": "/v1/credit_notes/cn_1MxvRqLkdIwHu7ixY0xbUcxk/lines"
      },
      "livemode": false,
      "memo": null,
      "metadata": {},
      "number": "C9E0C52C-0036-CN-01",
      "out_of_band_amount": null,
      "pdf": "https://pay.stripe.com/credit_notes/acct_1M2JTkLkdIwHu7ix/test_YWNjdF8xTTJKVGtMa2RJd0h1N2l4LF9Oak9FOUtQNFlPdk52UXhFd2Z4SU45alpEd21kd0Y4LDcyMjkxNzU50200cROQsSK2/pdf?s=ap",
      "pre_payment_amount": 1099,
      "post_payment_amount": 0,
      "reason": null,
      "refunds": [],
      "shipping_cost": null,
      "status": "issued",
      "subtotal": 1099,
      "subtotal_excluding_tax": 1099,
      "total": 1099,
      "total_excluding_tax": 1099,
      "total_taxes": [],
      "type": "pre_payment",
      "voided_at": null
    }
    */

    return creditNote
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create credit note')
  }
}

/************** UPDATE CREDIT NOTE **************/

export async function updateCreditNote(
  creditNoteId: string,
  params: Parameters<typeof stripe.creditNotes.update>[1]
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.update>>> {
  try {
    const creditNote = await stripe.creditNotes.update(creditNoteId, params)

    /*
    {
      "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
      "object": "credit_note",
      "amount": 1099,
      "created": 1681750958,
      "currency": "usd",
      "customer": "cus_NjLgPhUokHubJC",
      "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
      "livemode": false,
      "memo": null,
      "metadata": {
        "order_id": "6735"
      },
      "number": "C9E0C52C-0036-CN-01",
      "status": "issued",
      "total": 1099,
      "type": "pre_payment",
      "voided_at": null
    }
    */

    return creditNote
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to update credit note')
  }
}

/************** RETRIEVE CREDIT NOTE **************/

export async function retrieveCreditNote(
  creditNoteId: string
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.retrieve>>> {
  try {
    const creditNote = await stripe.creditNotes.retrieve(creditNoteId)

    /*
    {
      "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
      "object": "credit_note",
      "amount": 1099,
      "amount_shipping": 0,
      "created": 1681750958,
      "currency": "usd",
      "customer": "cus_NjLgPhUokHubJC",
      "customer_balance_transaction": null,
      "discount_amount": 0,
      "discount_amounts": [],
      "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
      "lines": {
        "object": "list",
        "data": [
          {
            "id": "cnli_1MxvRqLkdIwHu7ixFpdhBFQf",
            "object": "credit_note_line_item",
            "amount": 1099,
            "description": "T-shirt",
            "discount_amount": 0,
            "discount_amounts": [],
            "invoice_line_item": "il_1MxvRlLkdIwHu7ixnkbntxUV",
            "livemode": false,
            "quantity": 1,
            "tax_rates": [],
            "taxes": [],
            "type": "invoice_line_item",
            "unit_amount": 1099,
            "unit_amount_decimal": "1099"
          }
        ],
        "has_more": false,
        "url": "/v1/credit_notes/cn_1MxvRqLkdIwHu7ixY0xbUcxk/lines"
      },
      "livemode": false,
      "memo": null,
      "metadata": {},
      "number": "C9E0C52C-0036-CN-01",
      "out_of_band_amount": null,
      "pdf": "https://pay.stripe.com/credit_notes/acct_1M2JTkLkdIwHu7ix/test_YWNjdF8xTTJKVGtMa2RJd0h1N2l4LF9Oak9FOUtQNFlPdk52UXhFd2Z4SU45alpEd21kd0Y4LDcyMjkxNzU50200cROQsSK2/pdf?s=ap",
      "pre_payment_amount": 1099,
      "post_payment_amount": 0,
      "reason": null,
      "refunds": [],
      "shipping_cost": null,
      "status": "issued",
      "subtotal": 1099,
      "subtotal_excluding_tax": 1099,
      "total": 1099,
      "total_excluding_tax": 1099,
      "total_taxes": [],
      "type": "pre_payment",
      "voided_at": null
    }
    */

    return creditNote
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to retrieve credit note')
  }
}

/************** LIST CREDIT NOTE PREVIEW LINE ITEMS **************/

export async function listCreditNotePreviewLineItems(
  params: Parameters<typeof stripe.creditNotes.listPreviewLineItems>[0]
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.listPreviewLineItems>>> {
  try {
    const lineItems = await stripe.creditNotes.listPreviewLineItems(params)

    /*
    {
      "object": "list",
      "data": [
        {
          "id": "cn_1Nn7fB2eZvKYlo2CuJ0wZBlA",
          "object": "credit_note",
          "amount": 1451,
          "amount_shipping": 0,
          "created": 1693952641,
          "currency": "usd",
          "customer": "cus_9s6XKzkNRiz8i3",
          "customer_balance_transaction": null,
          "discount_amount": 0,
          "discount_amounts": [],
          "effective_at": null,
          "invoice": "in_1Nn7fB2eZvKYlo2C7meA67Xp",
          "lines": {
            "object": "list",
            "data": [
              {
                "id": "cnli_1Nn7fB2eZvKYlo2Cp8nLMci9",
                "object": "credit_note_line_item",
                "amount": 951,
                "description": "My First Invoice Item (created for API docs)",
                "discount_amount": 0,
                "discount_amounts": [],
                "invoice_line_item": "il_1Nn7fB2eZvKYlo2ChKG2H1tv",
                "livemode": false,
                "quantity": 1,
                "tax_rates": [],
                "taxes": [
                  {
                    "amount": 152,
                    "tax_behavior": "exclusive",
                    "tax_rate_details": {
                      "tax_rate": "txr_1Nn7fB2eZvKYlo2CcbF7zzmD"
                    },
                    "taxability_reason": "not_available",
                    "taxable_amount": 799,
                    "type": "tax_rate_details"
                  }
                ],
                "type": "invoice_line_item",
                "unit_amount": null,
                "unit_amount_decimal": null
              },
              {
                "id": "cnli_1Nn7fB2eZvKYlo2C7OxQLHdz",
                "object": "credit_note_line_item",
                "amount": 500,
                "description": "Service credit",
                "discount_amount": 0,
                "discount_amounts": [],
                "livemode": false,
                "quantity": 1,
                "tax_rates": [],
                "taxes": [],
                "type": "custom_line_item",
                "unit_amount": 500,
                "unit_amount_decimal": "500"
              }
            ],
            "has_more": false,
            "url": "/v1/credit_notes/cn_1Nn7fB2eZvKYlo2CuJ0wZBlA/lines"
          },
          "livemode": false,
          "memo": null,
          "metadata": {},
          "number": "ABCD-1234-CN-01",
          "status": "issued",
          "total": 1451,
          "type": "pre_payment",
          "voided_at": null
        }
      ],
      "has_more": false,
      "url": "/v1/credit_notes/preview/lines"
    }
    */

    return lineItems
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list credit note preview line items')
  }
}

/************** LIST CREDIT NOTE LINE ITEMS **************/

export async function listCreditNoteLineItems(
  creditNoteId: string,
  params?: Stripe.CreditNoteListLineItemsParams
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.listLineItems>>> {
  try {
    const lineItems = await stripe.creditNotes.listLineItems(creditNoteId, params)

    /*
    {
      "object": "list",
      "url": "/v1/credit_notes/cn_1NPtPy2eZvKYlo2CPaEMGMY8/lines",
      "has_more": false,
      "data": [
        {
          "id": "cnli_1Nn7fB2eZvKYlo2COYgPG88j",
          "object": "credit_note_line_item",
          "amount": 799,
          "description": "My First Invoice Item (created for API docs)",
          "discount_amount": 0,
          "discount_amounts": [],
          "invoice_line_item": "il_1Nn7fB2eZvKYlo2C3GKZP9wi",
          "livemode": false,
          "quantity": 1,
          "tax_rates": [],
          "taxes": [],
          "type": "invoice_line_item",
          "unit_amount": null,
          "unit_amount_decimal": null
        }
      ]
    }
    */

    return lineItems
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list credit note line items')
  }
}

/************** LIST CREDIT NOTES **************/

export async function listCreditNotes(
  params?: Stripe.CreditNoteListParams
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.list>>> {
  try {
    const creditNotes = await stripe.creditNotes.list(params)

    /*
    {
      "object": "list",
      "url": "/v1/credit_notes",
      "has_more": false,
      "data": [
        {
          "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
          "object": "credit_note",
          "amount": 1099,
          "amount_shipping": 0,
          "created": 1681750958,
          "currency": "usd",
          "customer": "cus_NjLgPhUokHubJC",
          "customer_balance_transaction": null,
          "discount_amount": 0,
          "discount_amounts": [],
          "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
          "livemode": false,
          "memo": null,
          "metadata": {},
          "number": "C9E0C52C-0036-CN-01",
          "out_of_band_amount": null,
          "pre_payment_amount": 1099,
          "post_payment_amount": 0,
          "reason": null,
          "refunds": [],
          "shipping_cost": null,
          "status": "issued",
          "subtotal": 1099,
          "subtotal_excluding_tax": 1099,
          "total": 1099,
          "total_excluding_tax": 1099,
          "total_taxes": [],
          "type": "pre_payment",
          "voided_at": null
        }
      ]
    }
    */

    return creditNotes
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list credit notes')
  }
}

/************** PREVIEW CREDIT NOTE **************/

export async function previewCreditNote(
  params: Parameters<typeof stripe.creditNotes.preview>[0]
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.preview>>> {
  try {
    const creditNote = await stripe.creditNotes.preview(params)

    /*
    {
      "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
      "object": "credit_note",
      "amount": 1099,
      "amount_shipping": 0,
      "created": 1681750958,
      "currency": "usd",
      "customer": "cus_NjLgPhUokHubJC",
      "customer_balance_transaction": null,
      "discount_amount": 0,
      "discount_amounts": [],
      "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
      "livemode": false,
      "memo": null,
      "metadata": {},
      "number": "C9E0C52C-0036-CN-01",
      "out_of_band_amount": null,
      "pre_payment_amount": 1099,
      "post_payment_amount": 0,
      "reason": null,
      "refunds": [],
      "shipping_cost": null,
      "status": "issued",
      "subtotal": 1099,
      "subtotal_excluding_tax": 1099,
      "total": 1099,
      "total_excluding_tax": 1099,
      "total_taxes": [],
      "type": "pre_payment",
      "voided_at": null
    }
    */

    return creditNote
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to preview credit note')
  }
}

/************** VOID CREDIT NOTE **************/

export async function voidCreditNote(
  creditNoteId: string
): Promise<Awaited<ReturnType<typeof stripe.creditNotes.voidCreditNote>>> {
  try {
    const creditNote = await stripe.creditNotes.voidCreditNote(creditNoteId)

    /*
    {
      "id": "cn_1MxvRqLkdIwHu7ixY0xbUcxk",
      "object": "credit_note",
      "amount": 1099,
      "amount_shipping": 0,
      "created": 1681750958,
      "currency": "usd",
      "customer": "cus_NjLgPhUokHubJC",
      "customer_balance_transaction": null,
      "discount_amount": 0,
      "discount_amounts": [],
      "invoice": "in_1MxvRkLkdIwHu7ixABNtI99m",
      "livemode": false,
      "memo": null,
      "metadata": {},
      "number": "C9E0C52C-0036-CN-01",
      "out_of_band_amount": null,
      "pre_payment_amount": 1099,
      "post_payment_amount": 0,
      "reason": null,
      "refunds": [],
      "shipping_cost": null,
      "status": "void",
      "subtotal": 1099,
      "subtotal_excluding_tax": 1099,
      "total": 1099,
      "total_excluding_tax": 1099,
      "total_taxes": [],
      "type": "pre_payment",
      "voided_at": 1681750959
    }
    */

    return creditNote
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to void credit note')
  }
}
