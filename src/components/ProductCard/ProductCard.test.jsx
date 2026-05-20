import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ProductCard from './ProductCard';
import dummyProducts from '../../data/dummyProducts';
import { CART_ADD_PRODUCT } from '../../constants/cartConstants';
import { mockCartContext } from '../../test/mockCartContext';

vi.mock('../../hooks/useCartContext');

describe('ProductCard', () => {
  let user;

  beforeEach(() => {
    vi.clearAllMocks();
    user = userEvent.setup();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders component correctly', () => {
    const product = { ...dummyProducts[0], quantity: 0 };

    mockCartContext({ cartProducts: [product] });
    render(<ProductCard product={product} />);

    const productImage = screen.getByAltText(product.title);
    const productTitle = screen.getByRole('heading', {
      name: product.title,
    });
    const productPrice = screen.getByText(`$${product.price}`);
    const addToCartButton = screen.getByRole('button', {
      name: /add to cart/i,
    });

    expect(productImage).toBeInTheDocument();
    expect(productImage).toHaveAttribute('src', product.image);
    expect(productTitle).toBeInTheDocument();
    expect(productPrice).toHaveTextContent(`$${product.price}`);

    expect(addToCartButton).toBeInTheDocument();
  });

  it('dispatches add product action when Add to Cart clicked', async () => {
    const product = { ...dummyProducts[0], quantity: 0 };

    const { dispatch } = mockCartContext({ cartProducts: [product] });
    render(<ProductCard product={product} />);

    const addToCartButton = screen.getByRole('button', {
      name: /add to cart/i,
    });

    await user.click(addToCartButton);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({
      type: CART_ADD_PRODUCT,
      payload: product,
    });
  });

  it('renders QuantityControl when product exists in cart', () => {
    const product = { ...dummyProducts[1], quantity: 2 };
    const productInCart = [
      { ...dummyProducts[0], quantity: 1 },
      { ...dummyProducts[1], quantity: 2 },
    ];

    mockCartContext({ cartProducts: productInCart });
    render(<ProductCard product={product} />);

    const productQuantity = screen.getByLabelText('quantity');

    expect(productQuantity).toHaveTextContent('2');
  });
});
