import Home from './pages/Home/Home';
import ProductsPage from './pages/ProductPage/ProductPage';
import ProductDetailsPage from './pages/ProductDetailsPage/ProductDetailsPage';
import ShoppingCart from './pages/ShoppingCart/ShoppingCart';

let routes = [
  { path: '/', element: <Home /> },
  { path: '/products-Page', element: <ProductsPage /> },
  { path: '/product-details-page', element: <ProductDetailsPage /> },
  { path: '/shopping-cart', element: <ShoppingCart /> },
];

export default routes;
