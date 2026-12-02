import { createContext, useContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    const [{ getAuth, signInWithEmailAndPassword }, { app }] = await Promise.all([
      import('firebase/auth'),
      import('../../firebase/config.js'),
    ]);
    return signInWithEmailAndPassword(getAuth(app), email, password);
  };

  const logout = async () => {
    const [{ getAuth, signOut }, { app }] = await Promise.all([
      import('firebase/auth'),
      import('../../firebase/config.js'),
    ]);
    return signOut(getAuth(app));
  };

  useEffect(() => {
    let componenteActivo = true;
    let unsubscribe = () => {};

    const observarAutenticacion = async () => {
      try {
        const [{ getAuth, onAuthStateChanged }, { app }] = await Promise.all([
          import('firebase/auth'),
          import('../../firebase/config.js'),
        ]);
        if (!componenteActivo) {
          return;
        }

        unsubscribe = onAuthStateChanged(getAuth(app), async (currentUser) => {
          try {
            if (!currentUser) {
              if (componenteActivo) {
                setUser(null);
              }
              return;
            }

            const { db, doc, getDoc } = await import('../../firebase/firestore.js');
            const userDocSnap = await getDoc(doc(db, 'usuarios', currentUser.uid));
            if (componenteActivo) {
              const esAdmin = userDocSnap.exists() && userDocSnap.data().rol === 'admin';
              setUser({ ...currentUser, rol: esAdmin ? 'admin' : 'user' });
            }
          } catch (error) {
            console.error('Error al verificar el rol del usuario:', error);
            if (componenteActivo) {
              setUser(null);
            }
          } finally {
            if (componenteActivo) {
              setLoading(false);
            }
          }
        });
      } catch (error) {
        console.error('Error al inicializar Firebase Auth:', error);
        if (componenteActivo) {
          setLoading(false);
        }
      }
    };

    observarAutenticacion();

    return () => {
      componenteActivo = false;
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
