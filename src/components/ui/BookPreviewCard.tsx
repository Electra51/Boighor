import { Card, CardBody } from '@material-tailwind/react';
import CalendarDaysIcon from '@heroicons/react/24/outline/CalendarDaysIcon';
import PhotoIcon from '@heroicons/react/24/outline/PhotoIcon';
import TagIcon from '@heroicons/react/24/outline/TagIcon';

interface IBookPreviewProps {
  title: string;
  author: string;
  image: string;
  genre: string;
  price: string;
  publication_date: string;
}

export default function BookPreviewCard({
  title,
  author,
  image,
  genre,
  price,
  publication_date,
}: IBookPreviewProps) {
  return (
    <Card className="overflow-hidden rounded-3xl border border-blue-gray-100 shadow-sm">
      <div className="aspect-[3/4] w-full bg-blue-gray-50">
        {image ? (
          <img
            src={image}
            alt={title || 'Book cover preview'}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-blue-gray-600">
            <PhotoIcon className="h-10 w-10" />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
              Cover preview
            </span>
          </div>
        )}
      </div>

      <CardBody>
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-700">
          <TagIcon className="h-3 w-3" />
          {genre || 'Genre'}
        </span>
        <p className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-blue-gray-900">
          {title || 'Untitled book'}
        </p>
        <p className="mt-1 line-clamp-1 text-sm text-blue-gray-600">
          by {author || 'Author name'}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-blue-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDaysIcon className="h-4 w-4" />
            {publication_date || 'Publication date'}
          </span>
        </div>

        {price && (
          <p className="mt-2 text-sm font-medium text-blue-gray-700">
            Price: {price}
          </p>
        )}
      </CardBody>
    </Card>
  );
}
