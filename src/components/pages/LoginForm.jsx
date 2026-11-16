import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import styles from './LoginForm.module.css';

export default function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      window.location.assign('/panel');
    } catch {
      setError('No se pudo iniciar sesión. Verificá tu email y contraseña.');
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.pagina}>
      <form className={styles.formulario} onSubmit={handleSubmit}>
        <div className={styles.campo}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && <p className={styles.error} role="alert">{error}</p>}

        <button className={styles.boton} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando…' : 'Iniciar sesión'}
        </button>
      </form>
    </main>
  );
}