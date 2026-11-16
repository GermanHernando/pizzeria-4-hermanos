import {CartProvider} from './context/CartContext.jsx'
import Layout from './components/layouts/Layout.jsx'
import ItemListContainer from './components/products/ItemListContainer.jsx'
import CartSidebar from './components/cart/CartSidebar.jsx'
import Toast from './components/cart/Toast.jsx'
import Panel from './components/pages/Panel.jsx'
import LoginForm from './components/pages/LoginForm.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import {BrowserRouter} from 'react-router-dom'
import {ProtectedRoute} from './protectedRoute/ProtectedRoute.jsx'
import './App.css'

function App() {
   
  return (
    <BrowserRouter>
      {/* Puedes poner AuthProvider afuera para que toda la app sepa si hay sesión iniciada */}
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <ProtectedRoute rolesPermitidos={['admin']}>
              <Panel />
          </ProtectedRoute>
          {/* Ruta principal (la tienda) */}
          <Route path="/" element={
              <CartProvider>
                <Layout>
                  <ItemListContainer />
                  <CartSidebar />
                  <Toast />
                </Layout>
              </CartProvider>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}



export default App;
