const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

class InMemoryStore {
  constructor() {
    this.inventory = [
      { id: 1, sku: 'SKU-1001', name: 'Wireless Mouse', stock: 42 },
      { id: 2, sku: 'SKU-1002', name: 'Mechanical Keyboard', stock: 18 }
    ];
    this.orders = [
      { id: 1, orderNumber: 'ORD-1001', customerName: 'Alicia', total: 149.99, status: 'PENDING' }
    ];
  }

  async listInventory() {
    return this.inventory;
  }

  async createInventoryItem(item) {
    const record = { id: this.inventory.length + 1, ...item };
    this.inventory.push(record);
    return record;
  }

  async listOrders() {
    return this.orders;
  }

  async createOrder(order) {
    const record = { id: this.orders.length + 1, ...order };
    this.orders.push(record);
    return record;
  }

  async getDashboard() {
    return {
      inventoryCount: this.inventory.length,
      orderCount: this.orders.length,
      pendingOrders: this.orders.filter((order) => order.status === 'PENDING').length
    };
  }

  async runMigrations() {
    return true;
  }
}

class PostgresStore {
  constructor(connectionString) {
    this.pool = new Pool({ connectionString });
  }

  async listInventory() {
    const { rows } = await this.pool.query('SELECT id, sku, name, stock FROM inventory_items ORDER BY id');
    return rows;
  }

  async createInventoryItem(item) {
    const { rows } = await this.pool.query(
      'INSERT INTO inventory_items (sku, name, stock) VALUES ($1, $2, $3) RETURNING id, sku, name, stock',
      [item.sku, item.name, item.stock]
    );
    return rows[0];
  }

  async listOrders() {
    const { rows } = await this.pool.query('SELECT id, order_number AS "orderNumber", customer_name AS "customerName", total, status FROM orders ORDER BY id');
    return rows;
  }

  async createOrder(order) {
    const { rows } = await this.pool.query(
      'INSERT INTO orders (order_number, customer_name, total, status) VALUES ($1, $2, $3, $4) RETURNING id, order_number AS "orderNumber", customer_name AS "customerName", total, status',
      [order.orderNumber, order.customerName, order.total, order.status]
    );
    return rows[0];
  }

  async getDashboard() {
    const [inventoryResult, ordersResult] = await Promise.all([
      this.pool.query('SELECT COUNT(*)::int AS count FROM inventory_items'),
      this.pool.query('SELECT COUNT(*)::int AS count FROM orders')
    ]);
    const pendingOrdersResult = await this.pool.query("SELECT COUNT(*)::int AS count FROM orders WHERE status = 'PENDING'");

    return {
      inventoryCount: inventoryResult.rows[0].count,
      orderCount: ordersResult.rows[0].count,
      pendingOrders: pendingOrdersResult.rows[0].count
    };
  }

  async runMigrations() {
    const migrationsDir = path.resolve(__dirname, '..', '..', 'migrations');
    const files = fs.readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      await this.pool.query(sql);
    }
  }
}

async function createDbStore(options = {}) {
  const connectionString = options.connectionString || process.env.DB_URL || '';

  if (!connectionString) {
    return new InMemoryStore();
  }

  const store = new PostgresStore(connectionString);
  await store.runMigrations();
  return store;
}

module.exports = { createDbStore };
