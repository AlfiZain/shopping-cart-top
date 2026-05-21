import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import dummyProducts from '../../data/dummyProducts';
import CartItem from './CartItem';

vi.mock('../QuantityControl/QuantityControl', () => ({
  default: () => <div>Mocked QuantityControl</div>,
}));

describe('CartItem', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders product information correctly', () => {
    const item = { ...dummyProducts[0], quantity: 1 };

    render(<CartItem item={item} />);

    const itemImage = screen.getByAltText(item.title);
    const itemTitle = screen.getByRole('heading', { name: item.title });
    const itemCategory = screen.getByText(item.category);
    const itemPriceDetail = screen.getByText(
      `$${item.price.toFixed(2)} × ${item.quantity}`,
    );
    const totalItemPrice = screen.getByText(
      `$${(item.price * item.quantity).toFixed(2)}`,
    );
    const mockedQuantityControl = screen.getByText('Mocked QuantityControl');

    expect(itemImage).toBeInTheDocument();
    expect(itemImage).toHaveAttribute('src', item.image);
    expect(itemTitle).toBeInTheDocument();
    expect(itemCategory).toBeInTheDocument();
    expect(itemPriceDetail).toBeInTheDocument();
    expect(totalItemPrice).toBeInTheDocument();
    expect(mockedQuantityControl).toBeInTheDocument();
  });

  it('calculates total price correctly', () => {
    const item = { ...dummyProducts[0], price: 100, quantity: 2 };

    render(<CartItem item={item} />);

    const totalItemPrice = screen.getByText(
      `$${(item.price * item.quantity).toFixed(2)}`,
    );

    expect(item.price * item.quantity).toBe(200);
    expect(totalItemPrice).toBeInTheDocument();
  });
});
