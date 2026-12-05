module.exports = async (req, res) => {
  try {
    const apiKey = process.env.SHOPIER_API_KEY;
    const apiSecret = process.env.SHOPIER_API_SECRET;

    // Ödeme Tutarı ve Sipariş Numarası
    const randomOrderNo = "LAVIA" + Math.floor(100000 + Math.random() * 900000);
    const amount = "100.00"; // Test veya standart tutar

    // Shopier Otomatik Form Yönlendirmesi
    const htmlForm = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Shopier Güvenli Ödeme</title>
        <meta charset="utf-8">
      </head>
      <body>
        <h2 style="text-align:center; margin-top:50px; font-family:sans-serif;">Shopier Güvenli Ödeme Ekranına Yönlendiriliyorsunuz...</h2>
        <form id="shopierForm" action="https://www.shopier.com/ShowProduct/api_pay.php" method="post">
          <input type="hidden" name="API_KEY" value="${apiKey}">
          <input type="hidden" name="website_index" value="1">
          <input type="hidden" name="platform_order_id" value="${randomOrderNo}">
          <input type="hidden" name="product_name" value="Lavia Jewelry Siparis">
          <input type="hidden" name="product_type" value="0">
          <input type="hidden" name="buyer_name" value="Musteri">
          <input type="hidden" name="buyer_surname" value="Alici">
          <input type="hidden" name="buyer_email" value="musteri@laviajewelry.com">
          <input type="hidden" name="buyer_account_age" value="0">
          <input type="hidden" name="buyer_id_nr" value="11111111111">
          <input type="hidden" name="buyer_phone" value="05555555555">
          <input type="hidden" name="billing_address" value="Aydin Efeler">
          <input type="hidden" name="billing_city" value="Aydin">
          <input type="hidden" name="billing_country" value="Turkey">
          <input type="hidden" name="billing_postcode" value="09100">
          <input type="hidden" name="shipping_address" value="Aydin Efeler">
          <input type="hidden" name="shipping_city" value="Aydin">
          <input type="hidden" name="shipping_country" value="Turkey">
          <input type="hidden" name="shipping_postcode" value="09100">
          <input type="hidden" name="total_order_value" value="${amount}">
          <input type="hidden" name="currency" value="0">
        </form>
        <script>
          document.getElementById('shopierForm').submit();
        </script>
      </body>
      </html>
    `;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(htmlForm);
  } catch (error) {
    return res.status(500).send("Hata olustu: " + error.message);
  }
};
