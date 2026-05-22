import App from '../App';
import Home from '../pages/Home/Home';
import Shop from '../pages/Shop/Shop';
import Cart from '../pages/Cart/Cart';
import CheckoutSuccess from '../pages/CheckoutSuccess/CheckoutSuccess';
import NotFound from '../pages/NotFound/NotFound';

export const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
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
