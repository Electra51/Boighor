import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
} from '@material-tailwind/react';
import { useState } from 'react';
import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';
import BookOpenIcon from '@heroicons/react/24/outline/BookOpenIcon';
import CalendarDaysIcon from '@heroicons/react/24/outline/CalendarDaysIcon';
import HeartIconOutline from '@heroicons/react/24/outline/HeartIcon';
import TagIcon from '@heroicons/react/24/outline/TagIcon';
import HeartIconSolid from '@heroicons/react/24/solid/HeartIcon';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { usePostWishListMutation } from '../../redux/api/apiSlice';
import {
  addToWishList,
  removeFromWishList,
} from '../../redux/feature/wishList/wishlistSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import type { IBook } from '../../types/globalTypes';

interface IProps {
  card: IBook;
}

export default function SingleCard({ card }: IProps) {
  const dispatch = useAppDispatch();
  const [postWishList] = usePostWishListMutation();
  const { wish } = useAppSelector((state) => state.wishlist);
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(card.image) && !imageFailed;
  const isWishlisted = wish.some((item) => item._id === card._id);

  const handleToggleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishList(card));
      toast.success('Removed from wishlist');
      return;
    }

    dispatch(addToWishList(card));
    void postWishList(card);
    toast.success('Added to wishlist');
  };

  return (
    <Card
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-blue-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-gray-900/10"
    >
      <CardHeader
        floated={false}
        shadow={false}
        className="relative m-0 aspect-[3/4] overflow-hidden rounded-none"
      >
        {showImage ? (
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-blue-gray-50 px-6 text-center text-blue-gray-600">
            <BookOpenIcon className="h-10 w-10" />
            <span className="text-xs font-medium uppercase tracking-[0.15em]">
              {card.title}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-gray-900/55 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-700 shadow-sm backdrop-blur">
          <TagIcon className="h-3 w-3" />
          {card.genre}
        </span>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${card.title} from wishlist`
              : `Add ${card.title} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-white ${
            isWishlisted
              ? 'text-red-500'
              : 'text-blue-gray-600 hover:text-red-500'
          }`}
        >
          {isWishlisted ? (
            <HeartIconSolid className="h-5 w-5" />
          ) : (
            <HeartIconOutline className="h-5 w-5" />
          )}
        </button>
      </CardHeader>

      <CardBody className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-base font-semibold leading-snug text-blue-gray-900">
          {card.title}
        </p>
        <p className="mt-1 line-clamp-1 text-sm text-blue-gray-600">
          by {card.author}
        </p>

        <div className="mt-auto flex items-center gap-4 pt-4 text-xs text-blue-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDaysIcon className="h-4 w-4" />
            {card.publication_date}
          </span>
        </div>
      </CardBody>

      <CardFooter className="p-5 pt-0">
        <Link
          to={`/bookdetail/${card._id}`}
          state={{ data: card }}
          className="flex w-full items-center justify-between rounded-xl bg-blue-gray-50 px-4 py-2.5 text-sm font-medium text-blue-gray-700 transition-colors duration-200 hover:bg-blue-50 hover:text-blue-700"
        >
          View details
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
