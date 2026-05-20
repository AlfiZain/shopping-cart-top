import { vi } from 'vitest';

import useCartContext from '../hooks/useCartContext';

export function mockCartContext({
  cartProducts = [],
  dispatch = vi.fn(),
} = {}) {
  vi.mocked(useCartContext).mockReturnValue({
    cart: {
      products: cartProducts,
    },
    dispatch,
  });

  return { dispatch };
}
