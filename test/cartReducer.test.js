import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartReducer, cartTotal } from '../src/cartReducer.js';

const pen = { id: 1, name: 'Pen', price: 2 };

test('adds an item', () => {
  const state = cartReducer(undefined, { type: 'cart/added', item: pen });
  assert.equal(state.items.length, 1);
  assert.equal(state.items[0].qty, 1);
});

test('increments quantity when adding the same item again', () => {
  const first = cartReducer(undefined, { type: 'cart/added', item: pen });
  const second = cartReducer(first, { type: 'cart/added', item: pen });
  assert.equal(second.items.length, 1);
  assert.equal(second.items[0].qty, 2);
  assert.equal(first.items[0].qty, 1);
});

test('keeps distinct items on separate lines', () => {
  const notebook = { id: 2, name: 'Notebook', price: 5 };
  const first = cartReducer(undefined, { type: 'cart/added', item: pen });
  const second = cartReducer(first, { type: 'cart/added', item: notebook });
  assert.equal(second.items.length, 2);
  assert.deepEqual(
    second.items.map((i) => ({ id: i.id, qty: i.qty })),
    [
      { id: 1, qty: 1 },
      { id: 2, qty: 1 },
    ]
  );
});

test('totals one item', () => {
  const state = cartReducer(undefined, { type: 'cart/added', item: pen });
  assert.equal(cartTotal(state), 2);
});
