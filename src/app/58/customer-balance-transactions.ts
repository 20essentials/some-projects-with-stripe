import 'server-only'

import Stripe from 'stripe'

const secret = process.env.STRIPE_API_SECRET

if (!secret) throw new Error('Missing Stripe secret key')

const stripe = new Stripe(secret)

/************** CREATE CUSTOMER BALANCE TRANSACTION **************/

export async function createCustomerBalanceTransaction(
  customerId: string,
  params: Parameters<typeof stripe.customers.createBalanceTransaction>[1]
): Promise<Awaited<ReturnType<typeof stripe.customers.createBalanceTransaction>>> {
  try {
    const transaction = await stripe.customers.createBalanceTransaction(customerId, params)

    /*
    {
      "id": "cbtxn_1MrU9qLkdIwHu7ixhdjxGBgI",
      "object": "customer_balance_transaction",
      "amount": -500,
      "created": 1680216086,
      "credit_note": null,
      "currency": "usd",
      "customer": "cus_NcjdgdwZyI9Rj7",
      "description": null,
      "ending_balance": -500,
      "invoice": null,
      "livemode": false,
      "metadata": {},
      "type": "adjustment"
    }
    */

    return transaction
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to create customer balance transaction')
  }
}

/************** UPDATE CUSTOMER BALANCE TRANSACTION **************/

export async function updateCustomerBalanceTransaction(
  customerId: string,
  transactionId: string,
  params?: Parameters<typeof stripe.customers.updateBalanceTransaction>[2]
): Promise<Awaited<ReturnType<typeof stripe.customers.updateBalanceTransaction>>> {
  try {
    const transaction = await stripe.customers.updateBalanceTransaction(
      customerId,
      transactionId,
      params
    )

    /*
    {
      "id": "cbtxn_1MrU9qLkdIwHu7ixhdjxGBgI",
      "object": "customer_balance_transaction",
      "amount": -500,
      "created": 1680216086,
      "credit_note": null,
      "currency": "usd",
      "customer": "cus_NcjdgdwZyI9Rj7",
      "description": null,
      "ending_balance": -500,
      "invoice": null,
      "livemode": false,
      "metadata": {
        "order_id": "6735"
      },
      "type": "adjustment"
    }
    */

    return transaction
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to update customer balance transaction')
  }
}

/************** RETRIEVE CUSTOMER BALANCE TRANSACTION **************/

export async function retrieveCustomerBalanceTransaction(
  customerId: string,
  transactionId: string
): Promise<Awaited<ReturnType<typeof stripe.customers.retrieveBalanceTransaction>>> {
  try {
    const transaction = await stripe.customers.retrieveBalanceTransaction(
      customerId,
      transactionId
    )

    /*
    {
      "id": "cbtxn_1MrU9qLkdIwHu7ixhdjxGBgI",
      "object": "customer_balance_transaction",
      "amount": -500,
      "created": 1680216086,
      "credit_note": null,
      "currency": "usd",
      "customer": "cus_NcjdgdwZyI9Rj7",
      "description": null,
      "ending_balance": -500,
      "invoice": null,
      "livemode": false,
      "metadata": {},
      "type": "adjustment"
    }
    */

    return transaction
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to retrieve customer balance transaction')
  }
}

/************** LIST CUSTOMER BALANCE TRANSACTIONS **************/

export async function listCustomerBalanceTransactions(
  customerId: string,
  params?: Parameters<typeof stripe.customers.listBalanceTransactions>[1]
): Promise<Awaited<ReturnType<typeof stripe.customers.listBalanceTransactions>>> {
  try {
    const transactions = await stripe.customers.listBalanceTransactions(customerId, params)

    /*
    {
      "object": "list",
      "url": "/v1/customers/cus_NcjdgdwZyI9Rj7/balance_transactions",
      "has_more": false,
      "data": [
        {
          "id": "cbtxn_1MrU9qLkdIwHu7ixhdjxGBgI",
          "object": "customer_balance_transaction",
          "amount": -500,
          "created": 1680216086,
          "credit_note": null,
          "currency": "usd",
          "customer": "cus_NcjdgdwZyI9Rj7",
          "description": null,
          "ending_balance": -500,
          "invoice": null,
          "livemode": false,
          "metadata": {},
          "type": "adjustment"
        }
      ]
    }
    */

    return transactions
  } catch (error) {
    console.error('Stripe error', error)
    throw new Error('Failed to list customer balance transactions')
  }
}
