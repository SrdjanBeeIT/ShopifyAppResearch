const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// Ovde stavi tvoje vrednosti:
const SHOPIFY_STORE = 'srdjanbeeit.myshopify.com'; // promeni na svoj Shopify domen
const ACCESS_TOKEN = '46237526900c79b80cef02c94f8faae2';      // tvoj Shopify API pristupni token
const MOCKAPI_URL = 'https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders';


// Funkcija za dodavanje ili ažuriranje metafield-a na orderu
async function setOrderMetafield(orderId, value) {
  const config = {
    headers: { 'X-Shopify-Access-Token': ACCESS_TOKEN }
  };

  try {
    // Prvo proveri da li metafield postoji
    const metafieldsUrl = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${orderId}/metafields.json`;
    const mfResp = await axios.get(metafieldsUrl, config);
    const metafield = mfResp.data.metafields.find(mf => mf.namespace === 'custom' && mf.key === 'order_sent');

    if (!metafield) {
      // Dodaj novi metafield
      const url = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${orderId}/metafields.json`;
      const data = {
        metafield: {
          namespace: 'custom',
          key: 'order_sent',
          value: value,
          type: 'single_line_text_field'
        }
      };
      await axios.post(url, data, config);
    } else {
      // Update postojeći metafield
      const url = `https://${SHOPIFY_STORE}/admin/api/2023-04/metafields/${metafield.id}.json`;
      const data = {
        metafield: {
          id: metafield.id,
          value: value,
          type: 'single_line_text_field'
        }
      };
      await axios.put(url, data, config);
    }
  } catch (error) {
    console.error('Greška u setOrderMetafield:', error.message);
    throw error;
  }
}

// Endpoint za primanje webhook-a prilikom kreiranja novog ordera
app.post('/webhook/orders/create', async (req, res) => {
  const order = req.body;

  try {
    console.log('Primljen webhook za order ID:', order.id);

    // Dodaj/Update metafield - za početak stavi 'false' (nije poslato)
    await setOrderMetafield(order.id, 'false');

    // Pripremi podatke za slanje na MockAPI
    const payload = {
      order_id: order.id,
      customer: order.customer?.email || null,
      total_price: order.total_price,
      metafield_text: 'Neki tekstualni metafield' // možeš menjati kako želiš
    };

    // Pošalji order na MockAPI
    const resp = await axios.post(MOCKAPI_URL, payload);

    if (resp.status === 201 || resp.status === 200) {
      // Ako je uspešno poslato, ažuriraj metafield na 'true'
      await setOrderMetafield(order.id, 'true');
      console.log(`Order ${order.id} uspešno poslat na MockAPI.`);
    } else {
      console.warn(`Neuspešno slanje ordera ${order.id}, status: ${resp.status}`);
    }

    res.status(200).send('Webhook primljen i procesiran');
  } catch (error) {
    console.error('Greška u webhook handleru:', error.message);
    res.status(500).send('Greška na serveru');
  }
});

// Endpoint za dohvatanje svih ordera sa Shopify-a, sa statusom metafield-a
app.get('/api/orders', async (req, res) => {
  try {
    const url = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders.json?status=any&fields=id,customer,total_price`;
    const config = { headers: { 'X-Shopify-Access-Token': ACCESS_TOKEN } };
    const response = await axios.get(url, config);
    const orders = response.data.orders;

    // Dohvati metafield za svaki order i spoji u jedan objekat
    const ordersWithMetafields = await Promise.all(orders.map(async (order) => {
      const mfUrl = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${order.id}/metafields.json`;
      const mfResp = await axios.get(mfUrl, config);
      const metafield = mfResp.data.metafields.find(mf => mf.namespace === 'custom' && mf.key === 'order_sent');

      return {
        id: order.id,
        customer: order.customer,
        total_price: order.total_price,
        order_sent: metafield ? metafield.value : 'false' // default na 'false'
      };
    }));

    res.json(ordersWithMetafields);
  } catch (error) {
    console.error('Greška pri dohvatanju ordera:', error.message);
    res.status(500).json({ error: 'Greška pri dohvatanju ordera' });
  }
});

// Endpoint za ručno slanje pojedinačnog ordera na MockAPI
app.post('/api/orders/:orderId/send', async (req, res) => {
  const { orderId } = req.params;

  try {
    const url = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${orderId}.json`;
    const config = { headers: { 'X-Shopify-Access-Token': ACCESS_TOKEN } };
    const orderResp = await axios.get(url, config);
    const order = orderResp.data.order;

    const payload = {
      order_id: order.id,
      customer: order.customer?.email || null,
      total_price: order.total_price,
      metafield_text: 'Neki tekstualni metafield'
    };

    const resp = await axios.post(MOCKAPI_URL, payload);

    if (resp.status === 201 || resp.status === 200) {
      await setOrderMetafield(orderId, 'true');
      res.json({ message: `Order ${orderId} uspešno poslat.` });
    } else {
      res.status(500).json({ error: 'Neuspešno slanje ordera.' });
    }
  } catch (error) {
    console.error('Greška pri ručnom slanju ordera:', error.message);
    res.status(500).json({ error: 'Greška pri ručnom slanju ordera.' });
  }
});


// Startovanje servera
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server pokrenut na portu ${PORT}`);
});
