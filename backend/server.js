const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock database for products
const products = [
  {
    id: 1,
    name: "Radiance Serum",
    description: "A glowing skincare serum with Vitamin C and Hyaluronic Acid.",
    price: 45.00,
    image: "assets/radiance_serum.png" // We will place images in a frontend assets folder
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    description: "A premium deep red lipstick with long-lasting wear.",
    price: 28.00,
    image: "assets/matte_lipstick.png"
  },
  {
    id: 3,
    name: "Silk Foundation",
    description: "A smooth, flawless coverage foundation with SPF 30.",
    price: 55.00,
    image: "assets/silk_foundation.png"
  },
  {
    id: 4,
    name: "Rosewater Toner",
    description: "A refreshing and hydrating facial mist.",
    price: 22.00,
    image: "assets/rosewater_toner.png"
  }
];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/checkout', (req, res) => {
  const { cart } = req.body;
  if (!cart || cart.length === 0) {
    return res.status(400).json({ success: false, message: "Cart is empty" });
  }
  
  // Calculate total
  let total = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      total += product.price * item.quantity;
    }
  });

  // Simulate a successful order
  res.json({
    success: true,
    message: "Checkout successful! Thank you for your purchase.",
    orderId: "ORD-" + Math.floor(Math.random() * 1000000),
    total: total
  });
});

app.listen(PORT, () => {
  console.log(`E-commerce backend running on http://localhost:${PORT}`);
});
