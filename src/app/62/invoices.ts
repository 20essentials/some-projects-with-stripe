import 'server-only'

import Stripe from 'stripe'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const stripe = new Stripe(secret)

/************** CREATE INVOICE PREVIEW **************/

export async function createInvoicePreview(
  params: Stripe.InvoiceCreatePreviewParams = {}
): Promise<Awaited<ReturnType<typeof stripe.invoices.createPreview>>> {
  try {
    const invoice = await stripe.invoices.createPreview(params)

    /*
    {
      "id": "upcoming_in_1MtHbELkdIwHu7ixl4OzzPMv",
      "object": "invoice",
      "billing_reason": "upcoming"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create invoice preview')
  }
}

/************** CREATE INVOICE **************/

export async function createInvoice(
  params: Stripe.InvoiceCreateParams
): Promise<Awaited<ReturnType<typeof stripe.invoices.create>>> {
  try {
    const invoice = await stripe.invoices.create(params)

    /*
    {
      "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
      "object": "invoice",
      "status": "draft"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create invoice')
  }
}

/************** UPDATE INVOICE **************/

export async function updateInvoice(
  invoiceId: string,
  params: Stripe.InvoiceUpdateParams = {}
): Promise<Awaited<ReturnType<typeof stripe.invoices.update>>> {
  try {
    const invoice = await stripe.invoices.update(invoiceId, params)

    /*
    {
      "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
      "object": "invoice",
      "metadata": {
        "order_id": "6735"
      }
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to update invoice')
  }
}

/************** RETRIEVE INVOICE **************/

export async function retrieveInvoice(
  invoiceId: string
): Promise<Awaited<ReturnType<typeof stripe.invoices.retrieve>>> {
  try {
    const invoice = await stripe.invoices.retrieve(invoiceId)

    /*
    {
      "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
      "object": "invoice",
      "status": "draft"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to retrieve invoice')
  }
}

/************** LIST INVOICES **************/

export async function listInvoices(
  params: Stripe.InvoiceListParams = {}
): Promise<Awaited<ReturnType<typeof stripe.invoices.list>>> {
  try {
    const invoices = await stripe.invoices.list(params)

    /*
    {
      "object": "list",
      "url": "/v1/invoices",
      "data": [
        {
          "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
          "object": "invoice"
        }
      ]
    }
    */

    return invoices
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list invoices')
  }
}

/************** DELETE DRAFT INVOICE **************/

export async function deleteInvoice(
  invoiceId: string
): Promise<Awaited<ReturnType<typeof stripe.invoices.del>>> {
  try {
    const invoice = await stripe.invoices.del(invoiceId)

    /*
    {
      "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
      "object": "invoice",
      "deleted": true
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to delete invoice')
  }
}

/************** ATTACH PAYMENT TO INVOICE **************/

export async function attachPaymentToInvoice(
  invoiceId: string,
  params: Stripe.InvoiceAttachPaymentParams
): Promise<Awaited<ReturnType<typeof stripe.invoices.attachPayment>>> {
  try {
    const invoice = await stripe.invoices.attachPayment(invoiceId, params)

    /*
    {
      "id": "in_1Nj68C2eZvKYlo2CGmFJak8q",
      "object": "invoice",
      "status": "open"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to attach payment to invoice')
  }
}

/************** FINALIZE INVOICE **************/

export async function finalizeInvoice(
  invoiceId: string,
  params: Stripe.InvoiceFinalizeInvoiceParams = {}
): Promise<Awaited<ReturnType<typeof stripe.invoices.finalizeInvoice>>> {
  try {
    const invoice = await stripe.invoices.finalizeInvoice(invoiceId, params)

    /*
    {
      "id": "in_1MtGmCLkdIwHu7ix6PgS6g8S",
      "object": "invoice",
      "status": "paid"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to finalize invoice')
  }
}

/************** MARK INVOICE AS UNCOLLECTIBLE **************/

export async function markInvoiceUncollectible(
  invoiceId: string
): Promise<Awaited<ReturnType<typeof stripe.invoices.markUncollectible>>> {
  try {
    const invoice = await stripe.invoices.markUncollectible(invoiceId)

    /*
    {
      "id": "in_1MtG0nLkdIwHu7ixAaUw3Cb4",
      "object": "invoice",
      "status": "uncollectible"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to mark invoice as uncollectible')
  }
}

/************** PAY INVOICE **************/

export async function payInvoice(
  invoiceId: string,
  params: Stripe.InvoicePayParams = {}
): Promise<Awaited<ReturnType<typeof stripe.invoices.pay>>> {
  try {
    const invoice = await stripe.invoices.pay(invoiceId, params)

    /*
    {
      "id": "in_1MtGmCLkdIwHu7ix6PgS6g8S",
      "object": "invoice",
      "status": "paid"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to pay invoice')
  }
}

/************** SEARCH INVOICES **************/

export async function searchInvoices(
  params: Stripe.InvoiceSearchParams
): Promise<Awaited<ReturnType<typeof stripe.invoices.search>>> {
  try {
    const invoices = await stripe.invoices.search(params)

    /*
    {
      "object": "search_result",
      "url": "/v1/invoices/search",
      "data": [
        {
          "id": "in_1MtHbELkdIwHu7ixl4OzzPMv",
          "object": "invoice"
        }
      ]
    }
    */

    return invoices
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to search invoices')
  }
}

/************** SEND INVOICE **************/

export async function sendInvoice(
  invoiceId: string
): Promise<Awaited<ReturnType<typeof stripe.invoices.sendInvoice>>> {
  try {
    const invoice = await stripe.invoices.sendInvoice(invoiceId)

    /*
    {
      "id": "in_1MtGmCLkdIwHu7ixJlveR2DO",
      "object": "invoice",
      "status": "paid"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to send invoice')
  }
}

/************** VOID INVOICE **************/

export async function voidInvoice(
  invoiceId: string
): Promise<Awaited<ReturnType<typeof stripe.invoices.voidInvoice>>> {
  try {
    const invoice = await stripe.invoices.voidInvoice(invoiceId)

    /*
    {
      "id": "in_1MtGmCLkdIwHu7ix6PgS6g8S",
      "object": "invoice",
      "status": "void"
    }
    */

    return invoice
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to void invoice')
  }
}
