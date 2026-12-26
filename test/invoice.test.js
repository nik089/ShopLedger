const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  // Workshop mixed slabs: 610 + 48 + 10.50
  ['mixed 5/12', [[400, 1, '0405'], [210, 1, '0713']], '', 668.50],
  [1001, [[140, 2, '0902'], [165, 2, '0713']], '', 676.90],
  [1002, [[640, 1, '1006'], [190, 2, '1512']], 'SAVE10', 963.90],
  [1004, [[1120, 2, '1508']], 'SAVE10', 2194.50],
  [1008, [[140, 1, '0902'], [180, 2, '2106']], '', 590]
];
for (const [id, lines, coupon, expected] of cases) {
  test('checkout parity for invoice ' + id, () => {
    const items = lines.map(([price, qty, hsn]) => ({price, qty, hsn}));
    const bill = pricing.computeTotals(items, coupon);
    const inv = invoice.computeInvoiceFigures({items, coupon});
    assert.equal(inv.total, expected);
    for (const key of ['subtotal','discount','tax','cgst','sgst','total']) {
      assert.equal(inv[key], bill[key]);
    }
    assert.deepEqual(inv.rows.map(r => [r.gstPercent, r.lineTax]),
      bill.lines.map(l => [l.gstPercent, l.tax]));
  });
}
