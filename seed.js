// seed.js
require('dotenv').config();
const connectDB = require('./db');
const User = require('./models/User');
const Product = require('./models/Product');

const uri = process.env.MONGO_URI;
(async () => {
  await connectDB(uri);
  console.log('Seeding DB...');

  // remove old
  await User.deleteMany({});
  await Product.deleteMany({});

  // create users: one admin, one normal
  const admin = await User.create({ username: 'admin', password: 'admin123', role: 'admin' });
  const user = await User.create({ username: 'user', password: 'user123', role: 'user' });

  // sample products
  const products = [
    { name: 'Laptop', price: 1200, category: 'Electronics' },
    { name: 'Phone', price: 600, category: 'Electronics' },
    { name: 'Plate', price: 15, category: 'Home' }
  ];
  await Product.insertMany(products);

  console.log('Seed finished. Created:', { admin: admin.username, user: user.username });
  process.exit(0);
})();
