import { ArrowRightIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { Typography } from '@material-tailwind/react';
import { Link } from 'react-router-dom';
import SingleCard from '../components/ui/SingleCard';
import { useGetRecentBooksQuery } from '../redux/api/apiSlice';

const SKELETON_ITEMS = Array.from({ length: 4 }, (_, index) => index);

export default function ResentlyAdded() {
  const { data, isLoading, isError } = useGetRecentBooksQuery(undefined);
  const books = data?.data ?? [];

  return (
    <section aria-label="Recently added books" className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
            <BookOpenIcon className="h-4 w-4" />
            Fresh on the shelf
          </span>
          <Typography
            variant="h2"
            color="blue-gray"
            className="mt-3 !text-2xl !font-semibold sm:!text-3xl"
          >
            Recently added
          </Typography>
          <Typography className="mt-1 text-sm text-blue-gray-500">
            The newest titles to land in our collection.
          </Typography>
        </div>

        <Link
          to="/allbook"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-gray-200 px-4 py-2 text-sm font-medium text-blue-gray-700 transition-colors duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          View all books
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKELETON_ITEMS.map((item) => (
            <div
              key={item}
              className="animate-pulse overflow-hidden rounded-2xl border border-blue-gray-100 bg-white shadow-sm"
            >
              <div className="h-60 w-full bg-blue-gray-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded-full bg-blue-gray-100" />
                <div className="h-3 w-1/2 rounded-full bg-blue-gray-100" />
                <div className="h-3 w-2/3 rounded-full bg-blue-gray-100" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-10 text-center">
          <p className="text-sm font-medium text-red-600">
            We couldn&apos;t load the latest books right now.
          </p>
          <p className="mt-1 text-sm text-red-500/80">
            Please refresh the page and try again.
          </p>
        </div>
      ) : books.length === 0 ? (
        <div className="rounded-2xl border border-blue-gray-100 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-blue-gray-700">
            No books have been added yet.
          </p>
          <p className="mt-1 text-sm text-blue-gray-500">
            Check back soon for new arrivals.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <SingleCard key={book._id} card={book} />
          ))}
        </div>
      )}
    </section>
  );
}
