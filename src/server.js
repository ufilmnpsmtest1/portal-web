'use strict';

// Contoso Portal Web: serves the portal's pages and forwards account
// requests to the Payments API. PSM demonstration code.
const express = require('express');
const axios = require('axios');
const _ = require('lodash');
const helmet = require('helmet');

const app = express();
const paymentsApi = process.env.PAYMENTS_API_URL || 'http://localhost:5080';

app.use(helmet());
app.use(express.json({ limit: '100kb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/accounts/:id/payments', async (req, res) => {
  try {
    const response = await axios.get(`${paymentsApi}/payments/${encodeURIComponent(req.params.id)}`);
    res.json(_.pick(response.data, ['id', 'status', 'receivedUtc']));
  } catch (error) {
    res.status(502).json({ title: 'The payments service did not answer.' });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Contoso Portal Web listening on ${port}`));
