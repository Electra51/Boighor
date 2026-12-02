import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';
import CalendarDaysIcon from '@heroicons/react/24/outline/CalendarDaysIcon';
import TagIcon from '@heroicons/react/24/outline/TagIcon';
import TrashIcon from '@heroicons/react/24/outline/TrashIcon';
import HeartIcon from '@heroicons/react/24/solid/HeartIcon';
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Typography,
} from '@material-tailwind/react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { usePageTitle } from '../lib/usePageTitle';
import { removeFromWishList } from '../redux/feature/wishList/wishlistSlice';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import type { IBook } from '../types/globalTypes';

export default function Wishlist() {
  usePageTitle('My Wishlist');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { wish } = useAppSelector((state) => state.wishlist);
  const [bookToRemove, setBookToRemove] = useState<IBook | null>(null);

  const handleConfirmRemove = () => {
    if (!bookToRemove) return;

    dispatch(removeFromWishList(bookToRemove));
    toast.success('Removed from wishlist');
    setBookToRemove(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
            <HeartIcon className="h-4 w-4" />
            Saved books
          </span>
          <Typography
            variant="h1"
            color="blue-gray"
            className="mt-3 !text-3xl !font-semibold sm:!text-4xl"
          >
            My wishlist
          </Typography>
          <Typography className="mt-1 text-sm text-blue-gray-600">
            {wish.length > 0
              ? `${wish.length} book${wish.length === 1 ? '' : 's'} saved for later.`
              : 'Keep track of the books you want to read next.'}
          </Typography>
        </div>

        <Link
          to="/allbook"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-gray-200 px-4 py-2 text-sm font-medium text-blue-gray-700 transition-colors duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          Browse books
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {wish.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-blue-gray-200 bg-white px-6 py-20 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-blue-600">
            <HeartIcon className="h-7 w-7" />
          </span>
          <Typography
            variant="h4"
            color="blue-gray"
            className="mt-5 !text-xl !font-semibold"
          >
            Your wishlist is empty
          </Typography>
          <p className="mt-1 text-sm text-blue-gray-600">
            Save a book from the library and it will appear here.
          </p>
          <Button
            size="lg"
            color="blue"
            variant="gradient"
            className="mt-6 rounded-full px-6 !font-medium"
            onClick={() => navigate('/allbook')}
          >
            Browse books
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wish.map((book) => (
            <Card
              key={book._id}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-blue-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-gray-900/10"
            >
              <CardHeader
                floated={false}
                shadow={false}
                className="relative m-0 aspect-[3/4] overflow-hidden rounded-none"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-gray-900/55 via-transparent to-transparent" />

                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-700 shadow-sm backdrop-blur">
                  <TagIcon className="h-3 w-3" />
                  {book.genre}
                </span>

                <button
                  type="button"
                  onClick={() => setBookToRemove(book)}
                  aria-label={`Remove ${book.title} from wishlist`}
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-red-500 shadow-md backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-white"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </CardHeader>

              <CardBody className="flex flex-1 flex-col p-5">
                <p className="line-clamp-2 text-base font-semibold leading-snug text-blue-gray-900">
                  {book.title}
                </p>
                <p className="mt-1 line-clamp-1 text-sm text-blue-gray-600">
                  by {book.author}
                </p>

                <div className="mt-auto flex items-center gap-4 pt-4 text-xs text-blue-gray-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDaysIcon className="h-4 w-4" />
                    {book.publication_date}
                  </span>
                </div>
              </CardBody>

              <CardFooter className="p-5 pt-0">
                <Link
                  to={`/bookdetail/${book._id}`}
                  state={{ data: book }}
                  className="flex w-full items-center justify-between rounded-xl bg-blue-gray-50 px-4 py-2.5 text-sm font-medium text-blue-gray-700 transition-colors duration-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  View details
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(bookToRemove)}
        handler={() => setBookToRemove(null)}
        className="rounded-2xl"
      >
        <DialogHeader className="text-lg font-semibold text-blue-gray-900">
          Remove from wishlist
        </DialogHeader>
        <DialogBody divider className="text-sm text-blue-gray-600">
          Remove{' '}
          <span className="font-semibold text-blue-gray-900">
            {bookToRemove?.title}
          </span>{' '}
          from your wishlist?
        </DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="blue-gray"
            onClick={() => setBookToRemove(null)}
            className="mr-1"
          >
            Cancel
          </Button>
          <Button
            variant="gradient"
            color="red"
            onClick={handleConfirmRemove}
            className="flex items-center gap-2"
          >
            <TrashIcon className="h-4 w-4" />
            Remove
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
