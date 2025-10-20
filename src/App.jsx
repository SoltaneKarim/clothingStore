import { lazy, Suspense, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";

import SpinnerComponent from './components/spinner/spinner.component.jsx';
import ProtectedRoute from './routes/protected-route.component.jsx';

const Navigation = lazy(() => import('./routes/navigation/navigation.component.jsx'));
const Home = lazy(() => import('./routes/home/home.component.jsx'));
const Login = lazy(() => import('./routes/login/login.component.jsx'));
const Shop = lazy(() => import('./routes/shop/shop.component.jsx'));
const CartComponent = lazy(() => import('./routes/cart/cart.component.jsx'));

const App = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top:0, left:0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <Suspense fallback={<SpinnerComponent />}>

      <Routes>
        <Route path='/' element={<Navigation />}>
          <Route index element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path='shop/*' element={<ProtectedRoute><Shop /></ProtectedRoute>} />
          <Route path='login' element={<Login />} />
          <Route path='cart' element={<ProtectedRoute><CartComponent /></ProtectedRoute>} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
