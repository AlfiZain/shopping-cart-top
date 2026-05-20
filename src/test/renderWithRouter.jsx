import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';

export function renderWithRouter(routes, { initialEntries = ['/'] } = {}) {
  const router = createMemoryRouter(routes, { initialEntries });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}
