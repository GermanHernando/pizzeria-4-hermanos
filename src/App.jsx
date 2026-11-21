import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import Layout from './components/layouts/Layout.jsx';
import ItemListContainer from './components/products/ItemListContainer.jsx';
import CartSidebar from './components/cart/CartSidebar.jsx';
import Toast from './components/cart/Toast.jsx';
import Panel from './components/pages/Panel.jsx';
import LoginForm from './components/pages/LoginForm.jsx';
import ProtectedRoute from './protectedRoute/ProtectedRoute.jsx';
import Seo from './components/seo/Seo.jsx';
import './App.css';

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
      <Routes>
        <Route
          path="/login"
          element={
            <>
              <Seo
                title="Iniciar sesión | Pizzería 4 Hermanos"
                description="Acceso administrativo de Pizzería 4 Hermanos."
                noindex
              />
              <LoginForm />
            </>
          }
        />
        <Route
          path="/panel"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Seo
                title="Panel administrativo | Pizzería 4 Hermanos"
                description="Administración del menú de Pizzería 4 Hermanos."
                noindex
              />
              <Panel />
            </ProtectedRoute>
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
    </>
  );
}

export default App;
