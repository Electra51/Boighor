import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import EnvelopeIcon from '@heroicons/react/24/outline/EnvelopeIcon';
import LockClosedIcon from '@heroicons/react/24/outline/LockClosedIcon';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Input } from '@material-tailwind/react';
import toast from 'react-hot-toast';
import {
  clearError,
  googleLogin,
  loginUser,
} from '../../redux/feature/user/userSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { EMAIL_PATTERN } from '../../lib/validation';

interface LoginFormInputs {
  email: string;
  password: string;
}

interface LoginLocationState {
  path?: string;
}

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();

  const { user, isLoading, isError, error } = useAppSelector(
    (state) => state.user
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath =
    (location.state as LoginLocationState | null)?.path ?? '/';
  const authRequestInFlight = useRef(false);

  const onSubmit = async (data: LoginFormInputs) => {
    if (isLoading || authRequestInFlight.current) return;

    authRequestInFlight.current = true;

    try {
      await dispatch(loginUser(data)).unwrap();
    } catch {
      // The rejected state is surfaced by the toast effect below.
    } finally {
      authRequestInFlight.current = false;
    }
  };

  useEffect(() => {
    if (user.email && !isLoading) {
      navigate(redirectPath, { replace: true });
    }
  }, [user.email, isLoading, navigate, redirectPath]);

  useEffect(() => {
    if (isError && error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [isError, error, dispatch]);

  const handleGoogleLogin = () => {
    if (isLoading || authRequestInFlight.current) return;

    authRequestInFlight.current = true;
    void dispatch(googleLogin()).finally(() => {
      authRequestInFlight.current = false;
    });
  };

  return (
    <div className="space-y-5">
      <form
        className="space-y-4"
        noValidate
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event);
        }}
      >
        <div>
          <Input
            id="email"
            type="email"
            size="lg"
            label="Email address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect="off"
            error={Boolean(errors.email)}
            icon={<EnvelopeIcon className="h-5 w-5" />}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: EMAIL_PATTERN,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <Input
            id="password"
            type="password"
            size="lg"
            label="Password"
            autoCapitalize="none"
            autoComplete="current-password"
            autoCorrect="off"
            error={Boolean(errors.password)}
            icon={<LockClosedIcon className="h-5 w-5" />}
            {...register('password', {
              required: 'Password is required',
            })}
          />
          {errors.password && (
            <p role="alert" className="mt-1.5 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          color="blue"
          variant="gradient"
          fullWidth
          disabled={isLoading}
          className="!font-medium"
        >
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-blue-gray-100" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-3 text-xs font-medium uppercase tracking-wider text-blue-gray-600">
            or continue with
          </span>
        </div>
      </div>

      <Button
        type="button"
        size="lg"
        variant="outlined"
        color="blue-gray"
        fullWidth
        disabled={isLoading}
        className="flex items-center justify-center gap-3 !font-medium"
        onClick={handleGoogleLogin}
      >
        <FcGoogle className="h-5 w-5" />
        Continue with Google
      </Button>
    </div>
  );
}
