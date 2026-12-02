import { Link } from 'react-router-dom';
import { RegisterForm } from '../components/ui/RegisterForm';
import AuthLayout from '../layouts/AuthLayout';
import { usePageTitle } from '../lib/usePageTitle';

export default function Signup() {
  usePageTitle('Create Account');

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Boighor to review books and build your wishlist."
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-blue-700 transition hover:text-blue-900"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <RegisterForm />
      <p className="mt-6 text-center text-xs leading-5 text-blue-gray-600">
        By creating an account, you agree to Boighor&apos;s terms of service and
        privacy policy.
      </p>
    </AuthLayout>
  );
}
