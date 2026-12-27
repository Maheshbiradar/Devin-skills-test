export const initialState = { items: [] };

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'cart/added': {
      const exists = state.items.some((i) => i.id === action.item.id);
      const items = exists
        ? state.items.map((i) =>
            i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
          )
        : [...state.items, { ...action.item, qty: 1 }];
      return { ...state, items };
    }
    case 'cart/removed':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    default:
      return state;
  }
}

export function cartTotal(state) {
  return state.items.reduce((sum, i) => sum + i.price, 0);
}
