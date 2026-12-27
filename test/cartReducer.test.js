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
