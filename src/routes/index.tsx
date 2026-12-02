/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import PrivateRoute from './PrivateRoute';

const AllBook = lazy(() => import('../pages/AllBook'));
const BookDetail = lazy(() => import('../pages/BookDetail'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Wishlist = lazy(() => import('../pages/Wishlist'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const AddNewBook = lazy(() => import('../pages/AddNewBook'));
const EditBook = lazy(() => import('../pages/EditBook'));

function RouteFallback() {
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center">
      <span className="sr-only">Loading page…</span>
      <div
        aria-hidden="true"
        className="h-9 w-9 animate-spin rounded-full border-2 border-blue-gray-200 border-t-blue-600"
      />
    </div>
  );
}

const withSuspense = (element: ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{element}</Suspense>
);

const routes = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/allbook',
        element: withSuspense(<AllBook />),
      },
      {
        path: '/addnewbook',
        element: withSuspense(
          <PrivateRoute>
            <AddNewBook />
          </PrivateRoute>
        ),
      },
      {
        path: '/editbook',
        element: withSuspense(
          <PrivateRoute>
            <EditBook />
          </PrivateRoute>
        ),
      },
      {
        path: '/bookdetail/:id',
        element: withSuspense(<BookDetail />),
      },
      {
        path: '/wishlist',
        element: withSuspense(<Wishlist />),
      },
      {
        path: '/login',
        element: withSuspense(<Login />),
      },
      {
        path: '/signup',
        element: withSuspense(<Signup />),
      },
    ],
  },
  {
    path: '*',
    element: withSuspense(<NotFound />),
  },
]);

export default routes;
