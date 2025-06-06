const axios = require('axios');

const SHOPIFY_STORE = 'srdjanbeeit.myshopify.com';
const ACCESS_TOKEN = '46237526900c79b80cef02c94f8faae2';

// Dodaj metafield orderu
async function addOrderMetafield(orderId, { key, value }) {
  const url = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${orderId}/metafields.json`;

  const data = {
    metafield: {
      namespace: 'custom',
      key: key,
      value: value,
      type: 'single_line_text_field'
    }
  };

  const response = await axios.post(url, data, {
    headers: {
      'X-Shopify-Access-Token': ACCESS_TOKEN,
      'Content-Type': 'application/json'
    }
  });

  return response.data;
}

// Update metafield (ako postoji, inače doda novi)
async function updateOrderMetafield(orderId, { key, value }) {
  // Prvo dohvati sve metafield-e za order
  const metafieldsUrl = `https://${SHOPIFY_STORE}/admin/api/2023-04/orders/${orderId}/metafields.json`;

  const metafieldsResp = await axios.get(metafieldsUrl, {
    headers: {
      'X-Shopify-Access-Token': ACCESS_TOKEN,
      'Content-Type': 'application/json'
    }
  });

  const metafield = metafieldsResp.data.metafields.find(mf => mf.key === key && mf.namespace === 'custom');

  if (!metafield) {
    // Ako ne postoji, dodaj novi
    return addOrderMetafield(orderId, { key, value });
  }

  // Update postojeći metafield
  const updateUrl = `https://${SHOPIFY_STORE}/admin/api/2023-04/metafields/${metafield.id}.json`;

  const updateData = {
    metafield: {
      id: metafield.id,
      value: value,
      type: 'single_line_text_field'
    }
  };

  const response = await axios.put(updateUrl, updateData, {
    headers: {
      'X-Shopify-Access-Token': ACCESS_TOKEN,
      'Content-Type': 'application/json'
    }
  });

  return response.data;
}

module.exports = {
  addOrderMetafield,
  updateOrderMetafield
};
