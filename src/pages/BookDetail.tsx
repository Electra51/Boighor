import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  IconButton,
  Typography,
} from '@material-tailwind/react';
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  PencilSquareIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon } from '@heroicons/react/24/solid';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import BookReview from '../components/ui/BookReview';
import {
  useDeleteBookMutation,
  useGetBookDetailQuery,
} from '../redux/api/apiSlice';
import { useAppSelector } from '../redux/hook';
import type { IBook } from '../types/globalTypes';

export default function BookDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useGetBookDetailQuery(id as string);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const navigate = useNavigate();
  const [deleteBook] = useDeleteBookMutation();
  const { user } = useAppSelector((state) => state.user);

  const handleOpen = () => setIsDeleteOpen((previous) => !previous);

  const handleRemoveBook = (book: IBook) => {
    const options = {
      id: id as string,
      data: book,
    };

    void deleteBook(options);
    toast.success('Successfully Deleted');
    navigate('/allbook');
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="grid animate-pulse gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div className="aspect-[3/4] w-full rounded-3xl bg-blue-gray-100" />
          <div className="space-y-4 pt-4">
            <div className="h-6 w-24 rounded-full bg-blue-gray-100" />
            <div className="h-10 w-3/4 rounded-full bg-blue-gray-100" />
            <div className="h-4 w-1/3 rounded-full bg-blue-gray-100" />
            <div className="h-28 w-full rounded-2xl bg-blue-gray-100" />
            <div className="h-12 w-40 rounded-full bg-blue-gray-100" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center lg:px-8">
        <Typography
          variant="h3"
          color="blue-gray"
          className="!text-2xl !font-semibold"
        >
          We couldn&apos;t load this book
        </Typography>
        <Typography className="mt-2 text-sm text-blue-gray-500">
          It may have been removed, or the link is incorrect.
        </Typography>
        <Link
          to="/allbook"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to all books
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Link
        to="/allbook"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-gray-500 transition-colors duration-200 hover:text-blue-700"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to all books
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start xl:gap-14">
        <div className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-3xl border border-blue-gray-100 bg-white shadow-xl shadow-blue-gray-900/10">
            <img
              src={data.image}
              alt={data.title}
              className="aspect-[3/4] w-full object-cover"
            />
            <IconButton
              size="sm"
              variant="text"
              color="gray"
              aria-label="Save to wishlist"
              className="absolute right-4 top-4 rounded-full bg-white/90 shadow-md backdrop-blur transition-colors hover:bg-white"
            >
              <HeartIcon className="h-5 w-5 text-red-500" />
            </IconButton>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
            <TagIcon className="h-4 w-4" />
            {data.genre}
          </span>

          <Typography
            variant="h1"
            color="blue-gray"
            className="mt-4 !text-3xl !font-semibold !leading-tight sm:!text-4xl"
          >
            {data.title}
          </Typography>

          <Typography className="mt-2 text-base text-blue-gray-500">
            by{' '}
            <span className="font-medium text-blue-gray-700">
              {data.author}
            </span>
          </Typography>

          <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-blue-gray-100 bg-blue-gray-50/60 p-4 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-blue-600 shadow-sm">
                <CalendarDaysIcon className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-blue-gray-400">
                  Published
                </dt>
                <dd className="text-sm font-medium text-blue-gray-900">
                  {data.publication_date}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-blue-600 shadow-sm">
                <TagIcon className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-blue-gray-400">
                  Genre
                </dt>
                <dd className="text-sm font-medium text-blue-gray-900">
                  {data.genre}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-amber-500 shadow-sm">
                <StarIcon className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-blue-gray-400">
                  Rating
                </dt>
                <dd className="text-sm font-medium text-blue-gray-900">
                  {data.rating ? `${data.rating} / 5` : 'Not rated'}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 rounded-2xl border border-blue-gray-100 bg-white p-6 shadow-sm">
            <Typography
              variant="h5"
              color="blue-gray"
              className="!font-semibold"
            >
              About this book
            </Typography>
            <Typography className="mt-2 text-sm leading-relaxed text-blue-gray-600">
              {data.description}
            </Typography>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              color="blue"
              variant="gradient"
              className="rounded-full px-7 !font-medium"
            >
              Read now
            </Button>

            {user.email && (
              <Button
                size="lg"
                variant="outlined"
                color="blue-gray"
                className="flex items-center gap-2 rounded-full px-6 !font-medium"
                onClick={() => navigate('/editbook', { state: { data } })}
              >
                <PencilSquareIcon className="h-4 w-4" />
                Edit
              </Button>
            )}

            {user.email && (
              <>
                <Button
                  size="lg"
                  variant="outlined"
                  color="red"
                  className="flex items-center gap-2 rounded-full px-6 !font-medium"
                  onClick={handleOpen}
                >
                  <TrashIcon className="h-4 w-4" />
                  Delete
                </Button>

                <Dialog
                  open={isDeleteOpen}
                  handler={handleOpen}
                  className="rounded-2xl"
                >
                  <DialogHeader className="text-lg font-semibold text-blue-gray-900">
                    Delete book
                  </DialogHeader>
                  <DialogBody divider className="text-sm text-blue-gray-600">
                    Are you sure you want to delete{' '}
                    <span className="font-semibold text-blue-gray-900">
                      {data.title}
                    </span>
                    ? This action cannot be undone.
                  </DialogBody>
                  <DialogFooter>
                    <Button
                      variant="text"
                      color="blue-gray"
                      onClick={handleOpen}
                      className="mr-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="gradient"
                      color="red"
                      onClick={() => handleRemoveBook(data)}
                      className="flex items-center gap-2"
                    >
                      <TrashIcon className="h-4 w-4" />
                      Delete
                    </Button>
                  </DialogFooter>
                </Dialog>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="mt-16 rounded-3xl border border-blue-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
          Reader reviews
        </span>
        <Typography
          variant="h2"
          color="blue-gray"
          className="mt-3 !text-xl !font-semibold sm:!text-2xl"
        >
          Reviews &amp; comments
        </Typography>
        <BookReview id={id!} />
      </section>
    </div>
  );
}
