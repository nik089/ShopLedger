# ShopLedger
Use CommonJS and match the surrounding style. Express mounts routes under /api.
Keep pricing.computeTotals as the shared checkout calculation. Preserve invoice row fields,
DD/MM/YYYY storage, numeric Khata balances and wholesale reservations.
Use Node.js 22 LTS or newer. Run npm test (node --test) with synthetic in-memory fixtures and node:assert/strict.
Never call the store or access data/db.json in unit tests.
For HTTP checks, install and run only in a temporary copy without node_modules.
Check the original database checksum and lockfile state before and after verification.
Review git diff and keep edits within the requested modules.
