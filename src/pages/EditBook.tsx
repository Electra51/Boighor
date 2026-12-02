import type { FormEvent } from 'react';
import { useState } from 'react';
import {
  Button,
  Card,
  Input,
  Textarea,
  Typography,
} from '@material-tailwind/react';
import BanknotesIcon from '@heroicons/react/24/outline/BanknotesIcon';
import BookOpenIcon from '@heroicons/react/24/outline/BookOpenIcon';
import CalendarDaysIcon from '@heroicons/react/24/outline/CalendarDaysIcon';
import CheckIcon from '@heroicons/react/24/outline/CheckIcon';
import PencilSquareIcon from '@heroicons/react/24/outline/PencilSquareIcon';
import PhotoIcon from '@heroicons/react/24/outline/PhotoIcon';
import TagIcon from '@heroicons/react/24/outline/TagIcon';
import UserIcon from '@heroicons/react/24/outline/UserIcon';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import BookPreviewCard from '../components/ui/BookPreviewCard';
import { usePageTitle } from '../lib/usePageTitle';
import type { IBook } from '../types/globalTypes';

interface IEditBookLocationState {
  data?: IBook;
}

export default function EditBook() {
  const location = useLocation();
  const navigate = useNavigate();
  const book = (location.state as IEditBookLocationState | null)?.data;

  const [title, setTitle] = useState(book?.title ?? '');
  const [author, setAuthor] = useState(book?.author ?? '');
  const [image, setImage] = useState(book?.image ?? '');
  const [genre, setGenre] = useState(book?.genre ?? '');
  const [price, setPrice] = useState(book?.price ?? '');
  const [description, setDescription] = useState(book?.description ?? '');
  const [publication_date, setPublicationDate] = useState(
    book?.publication_date ?? ''
  );

  usePageTitle(book ? `Edit ${book.title}` : 'Edit Book');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const editbook = {
      title,
      author,
      image,
      genre,
      price,
      description,
      publication_date,
    };

    toast.success(`${editbook.title || 'Book'} updated`);
  };

  if (!book) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center lg:px-8">
        <Typography
          variant="h3"
          color="blue-gray"
          className="!text-2xl !font-semibold"
        >
          No book selected
        </Typography>
        <Typography className="mt-2 text-sm text-blue-gray-600">
          Open a book from the library to edit its details.
        </Typography>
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
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
          <PencilSquareIcon className="h-4 w-4" />
          Edit details
        </span>
        <Typography
          variant="h1"
          color="blue-gray"
          className="mt-3 !text-3xl !font-semibold sm:!text-4xl"
        >
          Edit book
        </Typography>
        <Typography className="mt-1 text-sm text-blue-gray-600">
          Update the information for{' '}
          <span className="font-medium text-blue-gray-700">{book.title}</span>.
        </Typography>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <Card className="rounded-3xl border border-blue-gray-100 p-6 shadow-sm sm:p-8">
          <form onSubmit={submit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                size="lg"
                label="Title"
                name="title"
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                icon={<BookOpenIcon className="h-5 w-5" />}
              />
              <Input
                size="lg"
                label="Author"
                name="author"
                id="author"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                icon={<UserIcon className="h-5 w-5" />}
              />
              <Input
                size="lg"
                label="Genre"
                name="genre"
                id="genre"
                value={genre}
                onChange={(event) => setGenre(event.target.value)}
                icon={<TagIcon className="h-5 w-5" />}
              />
              <Input
                size="lg"
                label="Publication date"
                name="publication_date"
                id="publication_date"
                value={publication_date}
                onChange={(event) => setPublicationDate(event.target.value)}
                icon={<CalendarDaysIcon className="h-5 w-5" />}
              />
              <Input
                size="lg"
                label="Price"
                name="price"
                id="price"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                icon={<BanknotesIcon className="h-5 w-5" />}
              />
              <Input
                size="lg"
                label="Cover image URL"
                name="image"
                id="image"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                icon={<PhotoIcon className="h-5 w-5" />}
              />
              <div className="sm:col-span-2">
                <Textarea
                  label="Description"
                  name="description"
                  id="description"
                  rows={5}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                color="blue"
                variant="gradient"
                className="flex items-center gap-2 rounded-full px-6 !font-medium"
              >
                <CheckIcon className="h-4 w-4" />
                Save changes
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outlined"
                color="blue-gray"
                className="rounded-full px-6 !font-medium"
                onClick={() => navigate(`/bookdetail/${book._id}`)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>

        <div className="lg:sticky lg:top-24">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-blue-gray-600">
            Live preview
          </div>
          <BookPreviewCard
            title={title}
            author={author}
            image={image}
            genre={genre}
            price={price}
            publication_date={publication_date}
          />
        </div>
      </div>
    </div>
  );
}
