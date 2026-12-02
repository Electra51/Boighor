import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Outlet, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { setInitializing, setUser } from './redux/feature/user/userSlice';
import { useAppDispatch } from './redux/hook';

function App() {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const isAuthPage =
    pathname.startsWith('/login') || pathname.startsWith('/signup');

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;

    const initializeAuth = async () => {
      try {
        const [{ onAuthStateChanged }, { auth }] = await Promise.all([
          import('firebase/auth'),
          import('./lib/firebase'),
        ]);

        if (cancelled) return;

        unsubscribe = onAuthStateChanged(auth, (user) => {
          dispatch(setUser(user?.email ?? null));
          dispatch(setInitializing(false));
        });
      } catch {
        if (!cancelled) {
          dispatch(setInitializing(false));
        }
      }
    };

    void initializeAuth();

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [dispatch]);

  return (
    <>
      <Toaster />
      {isAuthPage ? (
        <Outlet />
      ) : (
        <div>
          <MainLayout />
        </div>
      )}
    </>
  );
}

export default App;
