import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';
import BookOpenIcon from '@heroicons/react/24/outline/BookOpenIcon';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle('Page Not Found');

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-blue-700">
        <BookOpenIcon className="h-7 w-7" />
      </span>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
        404
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-blue-gray-900 sm:text-4xl">
        This page is missing
      </h1>
      <p className="mt-2 text-sm text-blue-gray-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full border border-blue-gray-200 px-5 py-2.5 text-sm font-medium text-blue-gray-700 transition-colors hover:bg-blue-gray-50"
        >
          Back home
        </Link>
        <Link
          to="/allbook"
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Browse books
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
