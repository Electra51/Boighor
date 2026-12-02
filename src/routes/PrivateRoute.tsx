
import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../redux/hook';

interface IProps {
  children: ReactNode;
}

export default function PrivateRoute({ children }: IProps) {
  const { user, isLoading, isInitializing } = useAppSelector(
    (state) => state.user
  );

  const { pathname } = useLocation();

  if (isInitializing || isLoading) {
    return <p>Loading...</p>;
  }

  if (!user.email) {
    return <Navigate to="/login" state={{ path: pathname }} replace />;
  }

  return children;
}