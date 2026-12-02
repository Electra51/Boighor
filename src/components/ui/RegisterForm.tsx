import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import EnvelopeIcon from '@heroicons/react/24/outline/EnvelopeIcon';
import LockClosedIcon from '@heroicons/react/24/outline/LockClosedIcon';
import ShieldCheckIcon from '@heroicons/react/24/outline/ShieldCheckIcon';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '@material-tailwind/react';
import toast from 'react-hot-toast';
import {
  clearError,
  createUser,
  googleLogin,
} from '../../redux/feature/user/userSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { EMAIL_PATTERN, MIN_PASSWORD_LENGTH } from '../../lib/validation';

interface SignupFormInputs {
  email: string;
  password: string;
  confirmPassword: string;
}

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<SignupFormInputs>();

  const { user, isLoading, isError, error } = useAppSelector(
    (state) => state.user
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authRequestInFlight = useRef(false);

  const onSubmit = async (data: SignupFormInputs) => {
    if (isLoading || authRequestInFlight.current) return;

    authRequestInFlight.current = true;

    try {
      await dispatch(
        createUser({ email: data.email, password: data.password })
      ).unwrap();
      toast.success('Account created successfully');
    } catch {
      // The rejected state is surfaced by the toast effect below.
    } finally {
      authRequestInFlight.current = false;
    }
  };

  useEffect(() => {
    if (user.email && !isLoading) {
      navigate('/', { replace: true });
    }
  }, [user.email, isLoading, navigate]);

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
            autoComplete="new-password"
            autoCorrect="off"
            error={Boolean(errors.password)}
            icon={<LockClosedIcon className="h-5 w-5" />}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: MIN_PASSWORD_LENGTH,
                message: 'Password must be at least 6 characters',
              },
            })}
          />
          {errors.password ? (
            <p role="alert" className="mt-1.5 text-sm text-red-500">
              {errors.password.message}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-blue-gray-600">
              Use at least {MIN_PASSWORD_LENGTH} characters.
            </p>
          )}
        </div>

        <div>
          <Input
            id="confirm-password"
            type="password"
            size="lg"
            label="Confirm password"
            autoCapitalize="none"
            autoComplete="new-password"
            autoCorrect="off"
            error={Boolean(errors.confirmPassword)}
            icon={<ShieldCheckIcon className="h-5 w-5" />}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) =>
                value === getValues('password') || 'Passwords do not match',
              deps: ['password'],
            })}
          />
          {errors.confirmPassword && (
            <p role="alert" className="mt-1.5 text-sm text-red-500">
              {errors.confirmPassword.message}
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
          {isLoading ? 'Creating account...' : 'Create account'}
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
