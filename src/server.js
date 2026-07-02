const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const { createDbStore } = require('./lib/db');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

let store;

async function initialize() {
  store = await createDbStore();
}

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/inventory', async (_req, res) => {
  const inventory = await store.listInventory();
  res.json(inventory);
});

app.post('/api/inventory', async (req, res) => {
  const item = await store.createInventoryItem(req.body);
  res.status(201).json(item);
});

app.get('/api/orders', async (_req, res) => {
  const orders = await store.listOrders();
  res.json(orders);
});

app.get('/api/dashboard', async (_req, res) => {
  const summary = await store.getDashboard();
  res.json(summary);
});

app.post('/api/orders', async (req, res) => {
  const order = await store.createOrder(req.body);
  res.status(201).json(order);
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

initialize().then(() => {
  app.listen(port, () => {
    console.log(`ShopQuick app listening on port ${port}`);
  });
}).catch((error) => {
  console.error('Failed to initialize app:', error);
  process.exit(1);
});
