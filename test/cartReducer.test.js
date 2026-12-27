import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartReducer, cartTotal } from '../src/cartReducer.js';

const pen = { id: 1, name: 'Pen', price: 2 };

test('adds an item', () => {
  const state = cartReducer(undefined, { type: 'cart/added', item: pen });
  assert.equal(state.items.length, 1);
});

test('totals one item', () => {
  const state = cartReducer(undefined, { type: 'cart/added', item: pen });
  assert.equal(cartTotal(state), 2);
});

test('totals empty cart as 0', () => {
  assert.equal(cartTotal({ items: [] }), 0);
});

test('totals item price times quantity', () => {
  const state = { items: [{ ...pen, qty: 3 }] };
  assert.equal(cartTotal(state), 6);
});

test('totals multiple items with quantities', () => {
  const state = {
    items: [
      { ...pen, qty: 3 },
      { id: 2, name: 'Book', price: 5, qty: 2 },
    ],
  };
  assert.equal(cartTotal(state), 16);
});
