import ArrowRightOnRectangleIcon from '@heroicons/react/24/outline/ArrowRightOnRectangleIcon';
import Bars3Icon from '@heroicons/react/24/outline/Bars3Icon';
import BookOpenIcon from '@heroicons/react/24/outline/BookOpenIcon';
import ChevronDownIcon from '@heroicons/react/24/outline/ChevronDownIcon';
import HeartIcon from '@heroicons/react/24/outline/HeartIcon';
import PlusIcon from '@heroicons/react/24/outline/PlusIcon';
import XMarkIcon from '@heroicons/react/24/outline/XMarkIcon';
import {
  Button,
  IconButton,
  Navbar as MTNavbar,
} from '@material-tailwind/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import navLogo from '../assets/images/navlogo.png.png';
import { logoutUser } from '../redux/feature/user/userSlice';
import { useAppDispatch, useAppSelector } from '../redux/hook';

const navLinks = [
  { to: '/allbook', label: 'All Books', icon: BookOpenIcon },
  { to: '/wishlist', label: 'Wishlist', icon: HeartIcon },
];

export default function Navbar() {
  const { user } = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const userInitial = user.email?.charAt(0).toUpperCase() || '?';

  useEffect(() => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isProfileOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProfileOpen]);

  const handleLogOut = () => {
    setIsProfileOpen(false);
    setIsMenuOpen(false);
    void dispatch(logoutUser());
  };

  return (
    <>
      <MTNavbar
        fullWidth
        shadow={false}
        blurred={false}
        className="sticky top-0 z-50 h-max border-b border-blue-gray-100/80 bg-white/80 px-4 py-3 text-blue-gray-700 backdrop-blur-md lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Boighor home"
            className="inline-flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03]"
          >
            <img src={navLogo} alt="Boighor" className="h-12 w-auto" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.to;

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`group relative py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-700'
                      : 'text-blue-gray-700 hover:text-blue-700'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-blue-600 transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              {user.email ? (
                <>
                  <Link
                    to="/addnewbook"
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-blue-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                  >
                    <PlusIcon className="h-4 w-4" />
                    Add Book
                  </Link>

                  <div ref={profileRef} className="relative">
                    <Button
                      variant="text"
                      color="blue-gray"
                      aria-haspopup="menu"
                      aria-expanded={isProfileOpen}
                      onClick={() => setIsProfileOpen((prev) => !prev)}
                      className="flex items-center gap-1.5 rounded-full p-1.5 pr-2 normal-case transition-colors hover:bg-blue-gray-50"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                        {userInitial}
                      </span>
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isProfileOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </Button>

                    <div
                      role="menu"
                      aria-orientation="vertical"
                      aria-hidden={!isProfileOpen}
                      className={`absolute right-0 z-50 mt-2 w-64 origin-top-right rounded-2xl border border-blue-gray-100 bg-white p-2 shadow-xl shadow-blue-gray-900/10 transition-all duration-200 ${
                        isProfileOpen
                          ? 'visible translate-y-0 opacity-100'
                          : 'invisible -translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="px-3 py-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-blue-gray-600">
                          Signed in as
                        </p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-blue-gray-900">
                          {user.email}
                        </p>
                      </div>
                      <div className="my-1 h-px bg-blue-gray-100" />
                      <Link
                        to="/addnewbook"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-blue-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                      >
                        <PlusIcon className="h-4 w-4" />
                        Add New Book
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogOut}
                        className="mt-0.5 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4" />
                        Log out
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-full px-4 py-2 text-sm font-medium text-blue-gray-700 transition-colors duration-200 hover:bg-blue-gray-50 hover:text-blue-700"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/signup"
                    className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm shadow-blue-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>

            <IconButton
              variant="text"
              color="blue-gray"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="h-10 w-10 rounded-full transition-colors hover:bg-blue-gray-50 lg:hidden"
            >
              <span
                className={`grid place-items-center transition-transform duration-200 ${
                  isMenuOpen ? 'rotate-90' : ''
                }`}
              >
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </span>
            </IconButton>
          </div>
        </div>
      </MTNavbar>

      <div
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[60] transition-[visibility] duration-0 lg:hidden ${
          isMenuOpen ? 'visible delay-0' : 'invisible delay-300'
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setIsMenuOpen(false)}
          className={`absolute inset-0 bg-blue-gray-900/40 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <aside
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col rounded-l-3xl border-l border-blue-gray-100 bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-blue-gray-100 px-5 py-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Boighor home"
              className="inline-flex items-center"
            >
              <img src={navLogo} alt="Boighor" className="h-10 w-auto" />
            </Link>
            <IconButton
              variant="text"
              color="blue-gray"
              aria-label="Close menu"
              onClick={() => setIsMenuOpen(false)}
              className="h-10 w-10 rounded-full transition-colors hover:bg-blue-gray-50"
            >
              <XMarkIcon className="h-6 w-6" />
            </IconButton>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
            {user.email && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-base font-semibold text-white">
                  {userInitial}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700/70">
                    Signed in as
                  </p>
                  <p className="truncate text-sm font-medium text-blue-gray-900">
                    {user.email}
                  </p>
                </div>
              </div>
            )}

            <nav aria-label="Mobile primary" className="space-y-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-blue-gray-700 hover:bg-blue-gray-50 hover:text-blue-700'
                      }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="my-6 h-px bg-blue-gray-100" />

            <div className="space-y-2.5">
              {user.email ? (
                <>
                  <Link
                    to="/addnewbook"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-900/10 transition-colors hover:bg-blue-700"
                  >
                    <PlusIcon className="h-4 w-4" />
                    Add new book
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogOut}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4" />
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-900/10 transition-colors hover:bg-blue-700"
                  >
                    Create account
                  </Link>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center rounded-full border border-blue-gray-200 px-4 py-3 text-sm font-semibold text-blue-gray-700 transition-colors hover:bg-blue-gray-50"
                  >
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="border-t border-blue-gray-100 px-5 py-4">
            <p className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-blue-gray-600">
              Read · Collect · Repeat
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
