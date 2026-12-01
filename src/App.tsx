import { onAuthStateChanged } from 'firebase/auth';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Outlet, useLocation } from 'react-router-dom';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import MainLayout from './layouts/MainLayout';
import { auth } from './lib/firebase';
import { setInitializing, setUser } from './redux/feature/user/userSlice';
import { useAppDispatch } from './redux/hook';

function App() {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const isAuthPage =
    pathname.startsWith('/login') || pathname.startsWith('/signup');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch(setUser(user?.email ?? null));
      dispatch(setInitializing(false));
    });

    return unsubscribe;
  }, [dispatch]);

  return (
    <>
      <Toaster />
      {isAuthPage ? (
        <Outlet />
      ) : (
        <div className="mx-auto max-w-6xl">
          <MainLayout />
        </div>
      )}
    </>
  );
}

export default App;
