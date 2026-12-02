import { Link } from 'react-router-dom';
import { LoginForm } from '../components/ui/LoginForm';
import AuthLayout from '../layouts/AuthLayout';

export default function Login() {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue exploring your library."
      footer={
        <p>
          New to Boighor?{' '}
          <Link
            to="/signup"
            className="font-semibold text-blue-700 transition hover:text-blue-900"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm />
      <p className="mt-6 text-center text-xs leading-5 text-blue-gray-400">
        By continuing, you agree to Boighor&apos;s terms of service and privacy
        policy.
      </p>
    </AuthLayout>
  );
}
