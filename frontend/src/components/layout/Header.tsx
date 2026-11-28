import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BRAND_LOGO_URL, LOCAL_LOGO_FALLBACK } from '../../data/hotelData';
import { Icon } from '../common/Icon';

interface HeaderProps {
  onOpenMenu: () => void;
  onBookNow: () => void;
  onOpenAuth: () => void;
  subtitle?: string;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/dining', label: 'Dining' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/overview', label: 'Palace Overview' },
  { to: '/portal', label: 'My Stay' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onBookNow,
  onOpenAuth,
  subtitle = 'Grand Heritage • Udaipur',
}) => {
  const [logoSrc, setLogoSrc] = useState(BRAND_LOGO_URL);
  const { user } = useAuth();

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_16px_rgba(40,30,20,0.06)] pt-safe">
      <div className="h-20 max-w-6xl mx-auto px-margin md:px-margin-tablet flex items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-xs sm:gap-space-sm min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open Navigation Menu"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container transition-colors lg:hidden"
          >
            <Icon name="menu" className="text-[22px]" />
          </button>

          <Link to="/" className="flex items-center gap-space-xs min-w-0">
            <img
              alt="The Haveli Logo"
              className="h-8 w-auto object-contain flex-shrink-0"
              src={logoSrc}
              onError={() => {
                if (logoSrc !== LOCAL_LOGO_FALLBACK) {
                  setLogoSrc(LOCAL_LOGO_FALLBACK);
                }
              }}
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-headline-sm leading-none text-on-surface tracking-tight truncate">
                The Haveli
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary truncate">
                {subtitle}
              </span>
            </div>
          </Link>
        </div>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-space-md">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-label-md text-label-md uppercase tracking-wider transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-secondary font-semibold border-b border-secondary pb-0.5'
                    : 'text-on-surface-variant hover:text-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-space-xs flex-shrink-0">
          {user ? (
            <Link
              to="/portal"
              aria-label="Open Guest Portal"
              title={`Signed in as ${user.name}`}
              className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md font-bold flex items-center justify-center shadow-sm"
            >
              {initials}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              aria-label="Sign In or Register"
              title="Guest Sign In"
              className="w-10 h-10 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center"
            >
              <Icon name="person" className="text-[20px]" />
            </button>
          )}

          <button
            type="button"
            onClick={onBookNow}
            className="h-11 px-space-sm sm:px-space-md rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md tracking-widest uppercase font-semibold shadow-[0_2px_8px_rgba(28,25,23,0.12)]"
          >
            <Icon name="calendar_today" className="text-[16px] mr-1 text-secondary-fixed" />
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};
