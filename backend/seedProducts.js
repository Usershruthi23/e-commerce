require('dotenv').config({ path: './backend/.env' });
const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Premium Leather Wallet',
    price: 49.99,
    image: 'https://via.placeholder.com/300x200?text=Wallet',
    description: 'Handcrafted genuine leather wallet with multiple compartments.',
    category: 'Accessories',
    stock: 100,
    rating: 4.5,
    reviews: 12
  },
  {
    name: 'Smart Bluetooth Headphones',
    price: 89.99,
    image: 'https://via.placeholder.com/300x200?text=Headphones',
    description: 'Noise-cancelling over‑ear headphones with 20‑hour battery life.',
    category: 'Electronics',
    stock: 75,
    rating: 4.7,
    reviews: 34
  },
  {
    name: 'Eco‑Friendly Water Bottle',
    price: 19.99,
    image: 'https://via.placeholder.com/300x200?text=Bottle',
    description: 'Reusable stainless‑steel bottle, BPA‑free, 750ml.',
    category: 'Lifestyle',
    stock: 200,
    rating: 4.8,
    reviews: 58
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Clean existing products
    await Product.deleteMany();
    console.log('Existing products cleared');

    // Insert sample data
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted');
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    mongoose.disconnect();
  }
}

seed();
