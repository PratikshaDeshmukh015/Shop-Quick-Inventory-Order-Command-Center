const test = require('node:test');
const assert = require('node:assert/strict');
const { createDbStore } = require('../src/lib/db');

test('in-memory store exposes inventory and orders', async () => {
  const store = await createDbStore();
  const inventory = await store.listInventory();
  const orders = await store.listOrders();

  assert.ok(Array.isArray(inventory));
  assert.ok(Array.isArray(orders));
  assert.ok(inventory.length >= 1);
  assert.ok(orders.length >= 1);
});

test('dashboard summary returns inventory and order counts', async () => {
  const store = await createDbStore();
  const summary = await store.getDashboard();

  assert.equal(typeof summary.inventoryCount, 'number');
  assert.equal(typeof summary.orderCount, 'number');
  assert.equal(typeof summary.pendingOrders, 'number');
});
