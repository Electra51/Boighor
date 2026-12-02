import MagnifyingGlassIcon from '@heroicons/react/24/outline/MagnifyingGlassIcon';
import XMarkIcon from '@heroicons/react/24/outline/XMarkIcon';
import {
  Button,
  Input,
  Option,
  Select,
  Typography,
} from '@material-tailwind/react';
import { useMemo, useState } from 'react';
import SingleCard from '../components/ui/SingleCard';
import { usePageTitle } from '../lib/usePageTitle';
import { useGetBooksQuery } from '../redux/api/apiSlice';

const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

export default function AllBook() {
  usePageTitle('All Books');

  const { data, isLoading, isError, refetch } = useGetBooksQuery(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const books = useMemo(() => data?.data ?? [], [data?.data]);

  const genres = useMemo(
    () => Array.from(new Set(books.map((book) => book.genre))).sort(),
    [books]
  );

  const genreOptions = [
    <Option key="all" value="all">
      All genres
    </Option>,
    ...genres.map((genre) => (
      <Option key={genre} value={genre}>
        {genre}
      </Option>
    )),
  ];

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return books.filter((book) => {
      const matchesQuery =
        query.length === 0 ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query);
      const matchesGenre =
        selectedGenre === 'all' || book.genre === selectedGenre;

      return matchesQuery && matchesGenre;
    });
  }, [books, searchQuery, selectedGenre]);

  const hasActiveFilters = searchQuery.length > 0 || selectedGenre !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGenre('all');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Typography
            variant="h1"
            color="blue-gray"
            className="mt-3 !text-3xl !font-semibold sm:!text-4xl"
          >
            All books
          </Typography>
          <Typography className="mt-1 text-sm text-blue-gray-600">
            Browse the full Boighor collection and find your next favourite
            read.
          </Typography>
        </div>
      </div>

      <div className="mb-6">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
          <Input
            size="lg"
            label="Search by title, author, or genre"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            icon={<MagnifyingGlassIcon className="h-5 w-5" />}
            className=""
          />
          <Select
            size="lg"
            label="Genre"
            value={selectedGenre}
            onChange={(value) => setSelectedGenre(value ?? 'all')}
            selected={() =>
              selectedGenre === 'all' ? 'All genres' : selectedGenre
            }
            className=" "
          >
            {genreOptions}
          </Select>
        </div>
      </div>

      {!isLoading && !isError && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-blue-gray-600">
          <p>
            Showing{' '}
            <span className="font-semibold text-blue-gray-900">
              {filteredBooks.length}
            </span>{' '}
            of {books.length} books
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium text-blue-700 transition-colors hover:bg-blue-50"
            >
              <XMarkIcon className="h-4 w-4" />
              Clear filters
            </button>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKELETON_ITEMS.map((item) => (
            <div
              key={item}
              className="animate-pulse overflow-hidden rounded-2xl border border-blue-gray-100 bg-white shadow-sm"
            >
              <div className="aspect-[3/4] w-full bg-blue-gray-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded-full bg-blue-gray-100" />
                <div className="h-3 w-1/2 rounded-full bg-blue-gray-100" />
                <div className="h-3 w-2/3 rounded-full bg-blue-gray-100" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-14 text-center">
          <p className="text-sm font-medium text-red-600">
            We couldn&apos;t load the library right now.
          </p>
          <p className="mt-1 text-sm text-red-500/80">
            Check your connection and try again.
          </p>
          <Button
            size="sm"
            color="blue"
            variant="gradient"
            className="mt-4 rounded-full"
            onClick={() => {
              void refetch();
            }}
          >
            Try again
          </Button>
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="rounded-2xl border border-blue-gray-100 bg-white px-6 py-16 text-center">
          <p className="text-base font-semibold text-blue-gray-900">
            {hasActiveFilters ? 'No books match your search' : 'No books yet'}
          </p>
          <p className="mt-1 text-sm text-blue-gray-600">
            {hasActiveFilters
              ? 'Try a different keyword or genre.'
              : 'New titles will appear here soon.'}
          </p>
          {hasActiveFilters && (
            <Button
              size="sm"
              variant="outlined"
              color="blue-gray"
              className="mt-4 rounded-full"
              onClick={handleResetFilters}
            >
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBooks.map((book) => (
            <SingleCard key={book._id} card={book} />
          ))}
        </div>
      )}
    </div>
  );
}
