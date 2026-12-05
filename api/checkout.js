const shopier = require('shopier-api');

module.exports = async (req, res) => {
  try {
    const shopierClient = new shopier(process.env.SHOPIER_API_KEY, process.env.SHOPIER_API_SECRET);
    
    // Test ürünü ve sipariş parametreleri
    shopierClient.setBuyer({
      id: 'BUYER123',
      first_name: 'Müşteri',
      last_name: 'Alıcı',
      email: 'musteri@laviajewelry.com',
      phone: '05555555555'
    });

    shopierClient.setShippingAddress({
      address: 'Efeler / Aydın',
      city: 'Aydın',
      country: 'Turkey',
      postcode: '09100'
    });

    shopierClient.setBillingAddress({
      address: 'Efeler / Aydın',
      city: 'Aydın',
      country: 'Turkey',
      postcode: '09100'
    });

    // Ödeme URL üret
    const paymentUrl = await shopierClient.paymentHTML(100, 'SIPARIS-' + Date.now(), 'https://laviajewelry.com');
    
    res.setHeader('Content-Type', 'text/html');
    return res.status(200).send(paymentUrl);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
