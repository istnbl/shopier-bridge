const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// 1. Shopify Draft Order Oluşturma ve Shopier Yönlendirme İsteği
app.post('/api/checkout', async (req, res) => {
  try {
    const { email, items } = req.body;

    // Shopify Admin API üzerinden Taslak Sipariş Oluştur
    const draftResponse = await axios.post(
      `https://${process.env.SHOPIFY_SHOP_DOMAIN}/admin/api/2024-01/draft_orders.json`,
      {
        draft_order: {
          email: email,
          line_items: items
        }
      },
      {
        headers: {
          'X-Shopify-Access-Token': process.env.SHOPIFY_CLIENT_SECRET
        }
      }
    );

    const draftId = draftResponse.data.draft_order.id;
    const totalPrice = draftResponse.data.draft_order.total_price;

    // Shopier Ödeme Bağlantısı (Draft ID ve Tutar ile)
    const shopierUrl = `https://www.shopier.com/ShowProductOnline?api_key=${process.env.SHOPIER_API_KEY}&custom_id=${draftId}&amount=${totalPrice}`;

    res.json({ success: true, redirectUrl: shopierUrl });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Shopier Webhook Onay İsteği
app.post('/api/shopier-webhook', async (req, res) => {
  try {
    const { custom_id, status } = req.body;

    if (status === 'success' || status === 'completed') {
      // Ödeme başarılıysa Draft Order'ı Tamamlanmış Siparişe Dönüştür
      await axios.post(
        `https://${process.env.SHOPIFY_SHOP_DOMAIN}/admin/api/2024-01/draft_orders/${custom_id}/complete.json`,
        {},
        {
          headers: {
            'X-Shopify-Access-Token': process.env.SHOPIFY_CLIENT_SECRET
          }
        }
      );
    }
    res.status(200).send('OK');
  } catch (error) {
    res.status(500).send('Error processing webhook');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Köprü Sunucusu ${PORT} Portunda Aktif`));
