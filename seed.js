const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    name: 'Wireless Headphones',
    price: 6499,
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    stock: 50
  },
  {
    name: 'Smart Watch',
    price: 15999,
    description: 'Feature-packed smartwatch with health tracking and notifications',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    stock: 35
  },
  {
    name: 'Laptop Backpack',
    price: 3999,
    description: 'Durable water-resistant backpack with laptop compartment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    stock: 75
  },
  {
    name: 'Portable Charger',
    price: 2499,
    description: '20000mAh power bank with fast charging support',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    category: 'Electronics',
    stock: 100
  },
  {
    name: 'Bluetooth Speaker',
    price: 4999,
    description: 'Waterproof portable speaker with amazing sound quality',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Electronics',
    stock: 60
  },
  {
    name: 'Fitness Tracker',
    price: 7499,
    description: 'Advanced fitness tracker with heart rate and sleep monitoring',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
    category: 'Electronics',
    stock: 45
  },
  {
    name: 'Wireless Mouse',
    price: 1999,
    description: 'Ergonomic wireless mouse with precision tracking',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    category: 'Accessories',
    stock: 120
  },
  {
    name: 'USB-C Hub',
    price: 3299,
    description: 'Multi-port USB-C hub with HDMI and SD card reader',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Accessories',
    stock: 80
  },
  {
    name: 'Phone Case',
    price: 1599,
    description: 'Protective silicone phone case with elegant design',
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=500',
    category: 'Accessories',
    stock: 200
  },
  {
    name: 'Desk Lamp',
    price: 2899,
    description: 'LED desk lamp with adjustable brightness and color temperature',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    category: 'Home',
    stock: 55
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vibe-commerce');
    console.log('✅ MongoDB Connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Seeded ${createdProducts.length} products`);

    console.log('\n📦 Sample Products:');
    createdProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

