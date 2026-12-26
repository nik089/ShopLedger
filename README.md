# ShopLedger workshop demo

Use Node.js 22 LTS with npm. Extract the release ZIP into a writable folder.
In the folder containing package.json, run these commands in order.

    node -v
    npm ci
    npm test
    node -e "require('./server').listen(3000,'127.0.0.1')"

Open http://127.0.0.1:3000 in your browser. Stop the demo with Ctrl+C.
The first install needs internet access. No database server is required.
Use sample data only. The demo writes to data/db.json and has no production
access controls. Keep it on localhost. Extract a fresh copy to reset the demo.

## Try the three fixes

1. Inventory & GST Audit should show eight balanced invoices. Order 1002 totals ₹963.90.
2. Filter Order History to January 2022 for orders 1004, 1003 and 1002.
   Record a ₹500 settlement for Meera Joshi to leave ₹732.01 due.
3. Buy the last available SPC-001, then cancel the new order. Physical stock
   returns to four, with three reserved and one available.

See docs/architecture.svg for the application map.
