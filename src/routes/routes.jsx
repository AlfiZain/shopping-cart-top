import App from '../App';
import Home from '../pages/Home/Home';
import Shop from '../pages/Shop/Shop';
import Cart from '../pages/Cart/Cart';
import CheckoutSuccess from '../pages/CheckoutSuccess/CheckoutSuccess';

export const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'shop',
        element: <Shop />,
      },
      {
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'checkout-success',
        element: <CheckoutSuccess />,
      },
    ],
  },
];
