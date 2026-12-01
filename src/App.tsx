import { onAuthStateChanged } from 'firebase/auth';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import MainLayout from './layouts/MainLayout';
import { auth } from './lib/firebase';
import { setLoading, setUser } from './redux/feature/user/userSlice';
import { useAppDispatch, useAppSelector } from './redux/hook';

function App() {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.user);
  console.log(isLoading);

  useEffect(() => {
    dispatch(setLoading(true));

    onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser(user.email));
        dispatch(setLoading(false));
      } else {
        dispatch(setLoading(false));
      }
    });
  }, [dispatch]);
  return (
    <div className="max-w-6xl mx-auto">
      <Toaster />
      <MainLayout />
    </div>
  );
}

export default App;
