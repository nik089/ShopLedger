const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  [1001, [[400, 1, '0405'], [210, 1, '0713']], '', 719.8],
  [1002, [[640, 1, '1006'], [190, 2, '1512']], 'SAVE10', 1083.24],
  [1004, [[1120, 2, '1508']], 'SAVE10', 2378.88],
  [1008, [[140, 1, '0902'], [180, 2, '2106']], '', 590]
];
for (const [id, lines, coupon, expected] of cases) {
  test('CURRENT BEHAVIOUR: invoice ' + id, () => {
    const items = lines.map(([price, qty, hsn]) => ({price, qty, hsn}));
    const bill = pricing.computeTotals(items, coupon);
    const inv = invoice.computeInvoiceFigures({items, coupon});
    assert.equal(inv.total, expected);
    assert.equal(inv.total === bill.total, id === 1008);
  });
}
