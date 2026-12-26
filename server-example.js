/**
 * OPTIONAL Backend Example for Square Web Payments SDK (mode: 'web_sdk')
 * ----------------------------------------------------------------------
 * You DO NOT need this file if you use Square Payment Links (mode: 'payment_link'),
 * which is the easiest $0/month option for beginners!
 *
 * Only use this if you want the embedded credit card form directly on your website.
 *
 * Quick start:
 *   npm init -y && npm install express
 *   set SQUARE_ACCESS_TOKEN=your_sandbox_or_prod_access_token
 *   set SQUARE_LOCATION_ID=your_location_id
 *   set SQUARE_ENV=sandbox
 *   node server-example.js
 */

const express = require('express');
const crypto = require('crypto');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname)); // serves index.html, styles.css, app.js, square-config.js

const SQUARE_ACCESS_TOKEN = process.env.SQUARE_ACCESS_TOKEN;
const SQUARE_LOCATION_ID = process.env.SQUARE_LOCATION_ID;
const SQUARE_ENV = process.env.SQUARE_ENV || 'sandbox';
const SQUARE_BASE_URL =
  SQUARE_ENV === 'production'
    ? 'https://connect.squareup.com'
    : 'https://connect.squareupsandbox.com';

app.post('/api/square-pay', async (req, res) => {
  try {
    if (!SQUARE_ACCESS_TOKEN || !SQUARE_LOCATION_ID) {
      return res.status(500).json({
        success: false,
        error: 'Missing SQUARE_ACCESS_TOKEN or SQUARE_LOCATION_ID environment variables.'
      });
    }

    const { sourceId, amountCents, currency = 'USD', referenceId, buyerEmail, booking } = req.body;
    // Production tip: recompute amountCents from a server-side price list
    // instead of trusting the browser-submitted amount.
    if (!sourceId || !Number.isInteger(amountCents) || amountCents < 100) {
      return res.status(400).json({
        success: false,
        error: 'Invalid payment token or amount.'
      });
    }

    const response = await fetch(`${SQUARE_BASE_URL}/v2/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SQUARE_ACCESS_TOKEN}`,
        'Square-Version': '2025-01-23'
      },
      body: JSON.stringify({
        source_id: sourceId,
        idempotency_key: crypto.randomUUID(),
        location_id: SQUARE_LOCATION_ID,
        reference_id: referenceId,
        buyer_email_address: buyerEmail,
        amount_money: {
          amount: amountCents,
          currency
        },
        note: booking
          ? `${booking.service} (${booking.date} ${booking.time}) - ${booking.name}`
          : 'Nail Studio Booking'
      })
    });

    const data = await response.json();
    if (!response.ok) {
      const msg = data.errors?.[0]?.detail || 'Square rejected this payment.';
      return res.status(response.status).json({ success: false, error: msg });
    }

    return res.json({
      success: true,
      paymentId: data.payment?.id,
      status: data.payment?.status,
      receiptUrl: data.payment?.receipt_url
    });
  } catch (err) {
    console.error('Square payment error:', err);
    return res.status(500).json({ success: false, error: 'Server error processing payment.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Nail studio server running at http://localhost:${PORT} (Square env: ${SQUARE_ENV})`);
});
