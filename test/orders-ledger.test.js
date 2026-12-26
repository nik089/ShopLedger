const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');
const dates = require('../lib/dates');
const ledger = require('../lib/ledger');
const db = {orders: ['15/03/2022','30/01/2022','28/12/2021'].map(date => ({date}))};
const list = filters => orders.list(db, filters).map(o => o.date);
const account = () => ({nextSettlementId: 1, customers: [{
  id: 1, openingBalance: 450, totalBilled: 1982.01, totalSettled: 1200, balance: 1232.01
}]});

test('CURRENT BEHAVIOUR: history', () => {
  assert.deepEqual(list(), ['30/01/2022','28/12/2021','15/03/2022']);
  assert.deepEqual(list({from:'2022-01-01', to:'2022-01-31'}), list());
});
test('CURRENT BEHAVIOUR: picker', () => {
  assert.equal(dates.normalizeDateKey('2022-01-30'), '30/01/2022');
});
for (const amount of [500, '500', 0, -1, 'abc']) {
  test('CURRENT BEHAVIOUR: settle ' + JSON.stringify(amount), () => {
    const data = account();
    const result = ledger.recordSettlement(data, 1, amount);
    assert.equal(result.ok, ![0,-1].includes(amount));
    const c = data.customers[0];
    if (amount === '500') assert.equal(c.totalSettled, '1200500');
    if (amount === 'abc') assert.ok(Number.isNaN(c.balance));
    if (amount === 500) assert.equal(c.balance, 732.01);
  });
}
