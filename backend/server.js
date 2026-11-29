require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.get('/api/health', (_req, res) => res.json({ success: true, message: 'ShopEasy API is running!' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

async function startServer() {
  try {
    const connection = await db.getConnection();
    console.log('MySQL connected successfully!');
    connection.release();
    app.listen(PORT, () => console.log(`ShopEasy API listening on port ${PORT}`));
  } catch (error) {
    console.error('Cannot connect to MySQL:', error.message);
    process.exit(1);
  }
}
startServer();
