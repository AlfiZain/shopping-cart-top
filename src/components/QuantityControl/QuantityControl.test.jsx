import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import dummyProducts from '../../data/dummyProducts';
import { cleanup, render, screen } from '@testing-library/react';
import QuantityControl from './QuantityControl';
import {
  CART_ADD_PRODUCT,
  CART_REMOVE_PRODUCT,
} from '../../constants/cartConstants';
import { mockCartContext } from '../../test/mockCartContext';

vi.mock('../../hooks/useCartContext');

describe('QuantityControl', () => {
  let user;

  beforeEach(() => {
    vi.clearAllMocks();
    user = userEvent.setup();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders component correctly', () => {
    const mockItem = { ...dummyProducts[0], quantity: 3 };

    mockCartContext({ cartProducts: [mockItem] });
    render(<QuantityControl item={mockItem} />);

    const plusButton = screen.getByRole('button', {
      name: /increase quantity/i,
    });
    const quantityDisplay = screen.getByLabelText('quantity');
    const minusButton = screen.getByRole('button', {
      name: /decrease quantity/i,
    });

    expect(plusButton).toBeInTheDocument();
    expect(quantityDisplay).toHaveTextContent('3');
    expect(minusButton).toBeInTheDocument();
  });

  it('dispatches add product action when plus button clicked', async () => {
    const mockItem = { ...dummyProducts[0], quantity: 1 };

    const { dispatch } = mockCartContext({ cartProducts: [mockItem] });
    render(<QuantityControl item={mockItem} />);

    const plusButton = screen.getByRole('button', {
      name: /increase quantity/i,
    });

    await user.click(plusButton);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({
      type: CART_ADD_PRODUCT,
      payload: mockItem,
    });
  });

  it('dispatches remove product action when minus button clicked', async () => {
    const mockItem = { ...dummyProducts[0], quantity: 2 };

    const { dispatch } = mockCartContext({ cartProducts: [mockItem] });
    render(<QuantityControl item={mockItem} />);

    const minusButton = screen.getByRole('button', {
      name: /decrease quantity/i,
    });

    await user.click(minusButton);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({
      type: CART_REMOVE_PRODUCT,
      payload: mockItem,
    });
  });
});
