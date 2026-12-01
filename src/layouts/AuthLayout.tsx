import type { ReactNode } from 'react';
import { Card, Typography } from '@material-tailwind/react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '@heroicons/react/24/solid';
import libraryImage from '../assets/images/2.webp';
import navLogo from '../assets/images/navlogo.png.png';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

const highlights = [
  'A curated shelf of fiction and timeless classics',
  'Save the books you love to your wishlist',
  'Sign in securely with email or Google',
];

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-blue-gray-50">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl">
        <section className="relative hidden overflow-hidden lg:flex lg:w-1/2">
          <img
            src={libraryImage}
            alt="A stack of books in a library"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-gray-900/95 via-blue-900/90 to-indigo-900/90" />
          <div className="relative z-10 flex w-full flex-col justify-between p-10 text-white xl:p-14">
            <Link to="/" className="inline-flex w-fit items-center gap-3">
              <span className="rounded-2xl bg-white p-2 shadow-lg shadow-black/20">
                <img src={navLogo} alt="Boighor" className="h-11 w-auto" />
              </span>
            </Link>

            <div className="max-w-md space-y-6">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-blue-100 ring-1 ring-inset ring-white/20">
                Boighor
              </span>
              <Typography
                variant="h2"
                className="!font-semibold !leading-tight text-white"
              >
                Find your next favorite story.
              </Typography>
              <Typography className="text-base text-blue-100/80">
                Explore a growing collection of books, share your thoughts, and
                keep everything you love in one place.
              </Typography>
              <ul className="space-y-3">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm text-blue-100/80"
                  >
                    <span className="mt-0.5 rounded-full bg-blue-400/20 p-1">
                      <CheckIcon className="h-4 w-4 text-blue-200" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <Typography className="text-xs uppercase tracking-[0.3em] text-blue-200/50">
              Read · Collect · Repeat
            </Typography>
          </div>
        </section>

        <section className="flex w-full flex-col justify-center px-5 py-10 sm:px-8 lg:w-1/2 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-3 lg:hidden">
              <img src={navLogo} alt="Boighor" className="h-10 w-auto" />
            </Link>

            <div className="mb-8 space-y-2">
              <Typography
                variant="h3"
                color="blue-gray"
                className="!font-semibold"
              >
                {title}
              </Typography>
              <Typography className="text-sm text-blue-gray-500">
                {subtitle}
              </Typography>
            </div>

            <Card className="border border-blue-gray-100 p-6 shadow-xl shadow-blue-gray-900/5 sm:p-8">
              {children}
            </Card>

            <div className="mt-6 text-center text-sm text-blue-gray-500">
              {footer}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
