module.exports = async (req, res) => {
  try {
    const apiKey = process.env.SHOPIER_API_KEY;
    const apiSecret = process.env.SHOPIER_API_SECRET;

    const orderId = "LAVIA-" + Math.floor(100000 + Math.random() * 900000);

    // Shopier API v1 Sipariş Oluşturma İsteği
    const response = await fetch('https://api.shopier.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        platform_order_id: orderId,
        total_amount: 100.00,
        currency: 'TRY',
        buyer: {
          first_name: 'Lavia',
          last_name: 'Musteri',
          email: 'musteri@laviajewelry.com',
          phone: '05555555555'
        },
        billing_address: {
          address: 'Efeler',
          city: 'Aydin',
          country: 'Turkey',
          postcode: '09100'
        },
        shipping_address: {
          address: 'Efeler',
          city: 'Aydin',
          country: 'Turkey',
          postcode: '09100'
        }
      })
    });

    const data = await response.json();

    // Eğer Shopier ödeme URL'si döndürdüyse doğrudan yönlendir
    if (data && data.url) {
      return res.redirect(302, data.url);
    } 
    
    // API adresi HTML formu istiyorsa HTML yanıtı üret
    if (data && data.html) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(data.html);
    }

    // Beklenmeyen yanıt durumunda hata göster
    return res.status(400).json({ error: "Shopier Bağlantı Hatası", details: data });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
