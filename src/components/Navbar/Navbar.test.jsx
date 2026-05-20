import { cleanup, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithRouter } from '../../test/renderWithRouter';
import { routes } from '../../routes/routes';
import { mockCartContext } from '../../test/mockCartContext';
import dummyProducts from '../../data/dummyProducts';

vi.mock('../../hooks/useCartContext.js');

describe('Navbar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders component correctly', () => {
    mockCartContext();
    renderWithRouter(routes, { initialEntries: ['/'] });

    const storeName = screen.getByRole('heading', { name: /fakestore/i });
    const homeLink = screen.getByRole('link', { name: /home/i });
    const shopLink = screen.getByRole('link', { name: /^shop$/i });
    const cartLink = screen.getByRole('link', { name: /^cart$/i });
    const shoppingCartLink = screen.getByRole('link', {
      name: /shopping cart/i,
    });

    expect(storeName).toBeInTheDocument();
    expect(homeLink).toBeInTheDocument();
    expect(shopLink).toBeInTheDocument();
    expect(cartLink).toBeInTheDocument();
    expect(shoppingCartLink).toBeInTheDocument();
  });

  it('marks shop link as current page', () => {
    mockCartContext();
    renderWithRouter(routes, { initialEntries: ['/shop'] });

    const shopLink = screen.getByRole('link', { name: /^shop$/i });

    expect(shopLink).toHaveAttribute('aria-current', 'page');
  });

  it('does not render badge when cart is empty', () => {
    mockCartContext();
    renderWithRouter(routes, { initialEntries: ['/shop'] });

    const cartTotalBadge = screen.queryByLabelText(/cart item count/i);

    expect(cartTotalBadge).not.toBeInTheDocument();
  });

  it('shows total cart quantity badge', () => {
    const products = [{ ...dummyProducts[0], quantity: 2 }];

    mockCartContext({ cartProducts: products });
    renderWithRouter(routes, { initialEntries: ['/'] });

    const cartTotalBadge = screen.getByLabelText(/cart item count/i);

    expect(cartTotalBadge).toHaveTextContent('2');
  });
});
