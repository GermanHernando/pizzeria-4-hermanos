import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Layout from './components/layouts/Layout.jsx';
import ItemListContainer from './components/products/ItemListContainer.jsx';
import CartSidebar from './components/cart/CartSidebar.jsx';
import Toast from './components/cart/Toast.jsx';
import ProtectedRoute from './protectedRoute/ProtectedRoute.jsx';
import Seo from './components/seo/Seo.jsx';
import './App.css';

const Panel = lazy(() => import('./components/pages/Panel.jsx'));
const LoginForm = lazy(() => import('./components/pages/LoginForm.jsx'));

function App() {
  const restaurantSchema = {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'PizzaRestaurant'],
    name: 'Pizzería 4 Hermanos',
    description:
      'Pizzería artesanal en Ituzaingó con pizzas recién horneadas, delivery y pedidos para llevar.',
    telephone: '+54 11 4661-6503',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Alvear 1393',
      addressLocality: 'Ituzaingó',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '20:00',
        closes: '23:15',
      },
    ],
  };

  return (
    <>
      <Suspense fallback={<p role="status">Cargando página...</p>}>
        <Routes>
          <Route
            path="/login"
            element={
              <AuthProvider>
                <>
                  <Seo
                    title="Iniciar sesión | Pizzería 4 Hermanos"
                    description="Acceso administrativo de Pizzería 4 Hermanos."
                    noindex
                  />
                  <LoginForm />
                </>
              </AuthProvider>
            }
          />
          <Route
            path="/panel"
            element={
              <AuthProvider>
                <ProtectedRoute allowedRoles={['admin']}>
                  <Seo
                    title="Panel administrativo | Pizzería 4 Hermanos"
                    description="Administración del menú de Pizzería 4 Hermanos."
                    noindex
                  />
                  <Panel />
                </ProtectedRoute>
              </AuthProvider>
            }
          />
          <Route
            path="/"
            element={
              <>
                <Seo
                  title="Pizzería 4 Hermanos | Pizzas artesanales y delivery"
                  description="Pizzería artesanal en Ituzaingó: pizzas recién horneadas, delivery y pedidos para llevar en Alvear 1393."
                  schema={restaurantSchema}
                />
                <CartProvider>
                  <Layout>
                    <ItemListContainer />
                    <CartSidebar />
                    <Toast />
                  </Layout>
                </CartProvider>
              </>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
