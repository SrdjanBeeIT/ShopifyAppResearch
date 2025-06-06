const express = require('express');
const router = express.Router();
const axios = require('axios');
const shopifyApi = require('../services/shopifyApi');

const MOCKAPI_URL = 'https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders';

router.post('/orders/create', async (req, res) => {
  const order = req.body;

  try {
    console.log('Webhook received for order:', order.id);

    // Dodaj metafield "order_sent" = "false" po kreiranju
    await shopifyApi.addOrderMetafield(order.id, { key: 'order_sent', value: 'false' });

    // Kreiraj payload za MockAPI
    const payload = {
      order_id: order.id,
      customer: order.customer ? order.customer.email : null,
      total_price: order.total_price,
      metafield_text: 'Neki tekstualni metafield' // ili možeš uzeti stvarni metafield ako postoji
    };

    // Pošalji na MockAPI
    const response = await axios.post(MOCKAPI_URL, payload);

    if (response.status === 201) {
      // Update metafield da je poslato
      await shopifyApi.updateOrderMetafield(order.id, { key: 'order_sent', value: 'true' });
      console.log(`Order ${order.id} uspešno poslat na MockAPI`);
    } else {
      console.log(`Order ${order.id} nije uspešno poslat, status: ${response.status}`);
      // TODO: implementiraj retry mehanizam, npr. skladištenje u bazi
    }

    res.status(200).send('Webhook processed');
  } catch (error) {
    console.error('Greška u obradi webhooka:', error.message);
    res.status(500).send('Greška u obradi webhooka');
  }
});

module.exports = router;
