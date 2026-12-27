export const initialState = { items: [] };

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'cart/added':
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    case 'cart/removed':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    default:
      return state;
  }
}

export function cartTotal(state) {
  return state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
