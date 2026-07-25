import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import { FiPhoneCall } from 'react-icons/fi';
import companyDetails from '../data/companyDetails';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'text-accent-700 bg-accent-50'
        : 'text-gray-700 hover:text-accent-700 hover:bg-gray-50'
    }`;

  return (
    <nav
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-sm'
      }`}
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileOpen(false)}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-lg font-extrabold text-white shadow-md">
              RS
            </span>
            <span>
              <span className="block text-lg md:text-xl font-extrabold leading-tight text-primary-500">
                RS Enterprises
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-accent-600">
                AC Services
              </span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/booking"
              className="ml-3 rounded-lg bg-cta-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-xl"
            >
              Book Service
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${companyDetails.phone}`}
              className="rounded-lg p-2 text-primary-500 transition-colors hover:bg-gray-100"
              aria-label="Call RS Enterprises"
            >
              <FiPhoneCall className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setIsMobileOpen((open) => !open)}
              className="rounded-lg p-2 text-primary-500 transition-colors hover:bg-gray-100"
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <HiXMark className="h-7 w-7" /> : <HiBars3 className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="lg:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu overlay"
          />
          <div className="mobile-nav-enter fixed right-0 top-0 z-50 h-dvh w-80 max-w-[86vw] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-4">
              <span className="font-bold text-primary-500">RS Enterprises</span>
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                aria-label="Close menu"
              >
                <HiXMark className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsMobileOpen(false)}
                className="mt-4 rounded-lg bg-cta-500 px-5 py-3 text-center font-bold text-white transition-colors hover:bg-cta-600"
              >
                Book Service Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
