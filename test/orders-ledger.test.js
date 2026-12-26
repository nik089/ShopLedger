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

test('chronological history', () => {
  assert.deepEqual(list(), ['15/03/2022','30/01/2022','28/12/2021']);
  assert.deepEqual(list({from:'2022-01-01', to:'2022-01-31'}), ['30/01/2022']);
  assert.deepEqual(list({from:'30/01/2022', to:'2022-01-30'}), ['30/01/2022']);
});
test('CURRENT BEHAVIOUR: picker', () => {
  assert.equal(dates.normalizeDateKey('2022-01-30'), '30/01/2022');
});
for (const amount of [500, '500', 0, -1, 'abc', 'Infinity', true, '0.001']) {
  test('settle ' + JSON.stringify(amount), () => {
    const data = account();
    const result = ledger.recordSettlement(data, 1, amount);
    assert.equal(result.ok, Number(amount) === 500);
    const c = data.customers[0];
    if (result.ok) {
      assert.equal(c.totalSettled, 1700);
      assert.equal(c.balance, 732.01);
      assert.equal(data.settlements[0].amount, 500);
    } else {
      assert.deepEqual(data, account());
    }
  });
}
