# Fix `cartTotal` quantity multiplication Implementation Plan

**Goal:** Fix `cartTotal(state)` so it sums `price * qty` over all cart items instead of summing `price` alone.
**Spec:** README.md ("Expected behavior": "The total is price times quantity, summed over all items.")
**Tech Stack:** Node 20+, ES modules, `node:test`, no dependencies

## Global Constraints
- Keep the change within this single bug fix.
- Do not mutate state.
- Add no dependencies.
- Do not edit source code until this plan is approved.

## Files
- Modify: `src/cartReducer.js` — update `cartTotal(state)` selector to multiply each item's `price` by its `qty`.
- Modify: `test/cartReducer.test.js` — add unit tests for `cartTotal(state)` with empty cart, single item with `qty > 1`, and multiple items with varying quantities.

## Review Focus
- Empty cart (`{ items: [] }`) returns `0`.
- Single item with `qty > 1` (e.g. `price: 2, qty: 3`) returns `6`, not `2`.
- Multiple items with different prices and quantities (e.g. `{ price: 2, qty: 3 }` and `{ price: 5, qty: 2 }`) returns `16`.

### Task 1: Multiply price by quantity in `cartTotal`
**Files:** Modify `src/cartReducer.js`, Modify `test/cartReducer.test.js`
**Interfaces:**
- Consumes: `state` of shape `{ items: Array<{ id, name, price, qty }> }`
- Produces: `cartTotal(state) => number`
- [x] Step 1: Write failing tests in `test/cartReducer.test.js`:
  - `totals empty cart as 0`: `cartTotal({ items: [] }) === 0`
  - `totals item price times quantity`: `cartTotal({ items: [{ id: 1, name: 'Pen', price: 2, qty: 3 }] }) === 6`
  - `totals multiple items with quantities`: `cartTotal({ items: [{ id: 1, name: 'Pen', price: 2, qty: 3 }, { id: 2, name: 'Book', price: 5, qty: 2 }] }) === 16`
- [x] Step 2: Run `npm test`, expect FAIL on the new quantity tests.
- [x] Step 3: Update `cartTotal(state)` in `src/cartReducer.js` to sum `i.price * i.qty` starting from `0`.
- [x] Step 4: Run `npm test`, expect PASS for all tests.
- [x] Step 5: Commit changes on a new branch and open a PR (if requested).

## Out of scope (other bug found, not fixed here)
- `cartReducer` (`cart/added` in `src/cartReducer.js`): adding an item with an existing `id` appends a duplicate line with `qty: 1` instead of incrementing the existing item's `qty`.

**Approved by / date:** Mahesh Biradar (@Maheshbiradar), 2026-12-27
**PR:**
