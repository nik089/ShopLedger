const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');
const line = {id:1, sku:'A', name:'Rice', hsn:'1006', price:50, qty:1};
for (const qty of [1,2,0]) {
  test('qty ' + qty, () => {
    for (const product of [{id:1, stock:1}, {id:1, stock:4, reserved:3}]) {
      assert.equal(inventory.check([product], [{...line, qty}]).ok, qty === 1);
    }
  });
}
test('cancel pending', () => {
  const product = {id:1, stock:4, reserved:3};
  const db = {products:[product], orders:[{id:10, status:'pending', items:[line]}]};
  const counts = () => [product.stock, product.reserved];
  assert.deepEqual(counts(), [4,3]);
  inventory.reserve(db.products, [line]);
  assert.deepEqual(counts(), [3,3]);
  assert.ok(orders.cancel(db, 10).ok);
  assert.deepEqual(counts(), [4,3]);
  assert.equal(orders.cancel(db, 10).ok, false);
  assert.deepEqual(counts(), [4,3]);
});

test('duplicate lines cannot oversell', () => {
  assert.equal(inventory.check([{id:1, stock:3}], [{...line, qty:2}, {...line, qty:2}]).ok, false);
});
