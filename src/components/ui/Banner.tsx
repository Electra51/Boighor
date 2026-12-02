import ArrowLeftIcon from '@heroicons/react/24/outline/ArrowLeftIcon';
import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';
import BookOpenIcon from '@heroicons/react/24/outline/BookOpenIcon';
import { Carousel, Typography } from '@material-tailwind/react';
import { Link } from 'react-router-dom';
import img1 from '../../assets/images/1.jpg';
import img2 from '../../assets/images/2.webp';
import img3 from '../../assets/images/5.jpg';

interface IHeroSlide {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  quote: string;
  author: string;
}

const slides: IHeroSlide[] = [
  {
    image: img1,
    alt: 'A stack of books next to a laptop in a bright library',
    eyebrow: 'Welcome to Boighor',
    title: 'Discover books worth getting lost in.',
    quote:
      'A good bookshop is just a genteel Black Hole that knows how to read.',
    author: 'Terry Pratchett, Guards! Guards!',
  },
  {
    image: img2,
    alt: 'Shelves full of books in a cozy library',
    eyebrow: 'Curated for readers',
    title: 'Stories that stay with you.',
    quote: 'Books were safer than other people anyway.',
    author: 'Neil Gaiman, The Ocean at the End of the Lane',
  },
  {
    image: img3,
    alt: 'A neat stack of books on a wooden floor',
    eyebrow: 'Grow with every page',
    title: 'Read more. Know more.',
    quote: 'The more that you read, the more things you will know.',
    author: 'Dr. Seuss, I Can Read With My Eyes Shut!',
  },
];

export default function Banner() {
  return (
    <section
      aria-label="Featured books"
      className="py-4 mt-5 mx-auto max-w-7xl"
    >
      <h1 className="sr-only">Boighor — Discover your next favourite book</h1>
      <Carousel
        autoplay
        loop
        autoplayDelay={6500}
        transition={{ type: 'tween', duration: 0.7 }}
        className="overflow-hidden rounded-3xl shadow-xl shadow-blue-gray-900/10"
        prevArrow={({ handlePrev }) => (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 lg:grid"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
        )}
        nextArrow={({ handleNext }) => (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 lg:grid"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        )}
        navigation={({ setActiveIndex, activeIndex, length }) => (
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {Array.from({ length }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className="grid h-7 w-7 place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'w-6 bg-white'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      >
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            className="relative h-[460px] w-full sm:h-[500px] lg:h-[560px]"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              {...(index === 0 ? { fetchpriority: 'high' } : {})}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-gray-900/95 via-blue-gray-900/70 to-blue-gray-800/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-gray-900/60 via-transparent to-transparent" />

            <div className="absolute inset-0 z-10 flex items-center px-6 sm:px-10 lg:px-20">
              <div className="max-w-xl text-white">
                <Typography
                  variant="h2"
                  className="mt-5 !text-3xl !font-semibold !leading-tight text-white sm:!text-4xl lg:!text-5xl"
                >
                  {slide.title}
                </Typography>

                <Typography className="mt-4 max-w-lg text-sm text-blue-100/80 sm:text-base">
                  &ldquo;{slide.quote}&rdquo;
                </Typography>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/70">
                  {slide.author}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/allbook"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-900 shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    Browse books
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/wishlist"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all duration-200 hover:bg-white/20"
                  >
                    <BookOpenIcon className="h-4 w-4" />
                    My wishlist
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </Carousel>
    </section>
  );
}
