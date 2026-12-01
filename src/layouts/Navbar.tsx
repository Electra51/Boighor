import { useEffect, useRef, useState } from 'react';
import {
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  ChevronDownIcon,
  PlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { Button, IconButton, Navbar as MTNavbar } from '@material-tailwind/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import navLogo from '../assets/images/navlogo.png.png';
import { logoutUser } from '../redux/feature/user/userSlice';
import { useAppDispatch, useAppSelector } from '../redux/hook';

const navLinks = [
  { to: '/allbook', label: 'All Books' },
  { to: '/wishlist', label: 'Wishlist' },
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
    <MTNavbar
      fullWidth
      shadow={false}
      blurred={false}
      className="sticky top-0 z-50 h-max border-b border-blue-gray-100/80 bg-white/80 px-4 py-3 text-blue-gray-700 backdrop-blur-md lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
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
                      <p className="text-[11px] font-medium uppercase tracking-wider text-blue-gray-400">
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

      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`grid transition-all duration-300 ease-out lg:hidden ${
          isMenuOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-3 space-y-1.5 border-t border-blue-gray-100 pt-3">
            {user.email && (
              <div className="mb-2 rounded-xl bg-blue-gray-50 px-3 py-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-gray-400">
                  Signed in as
                </p>
                <p className="truncate text-sm font-medium text-blue-gray-900">
                  {user.email}
                </p>
              </div>
            )}

            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-blue-gray-700 hover:bg-blue-gray-50 hover:text-blue-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="my-2 h-px bg-blue-gray-100" />

            {user.email ? (
              <>
                <Link
                  to="/addnewbook"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add New Book
                </Link>
                <button
                  type="button"
                  onClick={handleLogOut}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4" />
                  Log out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center rounded-xl border border-blue-gray-200 px-3 py-2 text-sm font-medium text-blue-gray-700 transition-colors hover:bg-blue-gray-50"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </MTNavbar>
  );
}
