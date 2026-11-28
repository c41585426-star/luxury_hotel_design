import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '../common/Icon';

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  onBookNow: () => void;
  onOpenAuth: () => void;
}

const DRAWER_LINKS = [
  { to: '/', label: 'Home', subtitle: 'Royal welcome & highlights', icon: 'hotel_class' },
  { to: '/rooms', label: 'Rooms & Suites', subtitle: 'Palatial accommodations', icon: 'bed' },
  { to: '/dining', label: 'Dining & Lounges', subtitle: 'Mewari gastronomy', icon: 'restaurant' },
  { to: '/experiences', label: 'Experiences & Amenities', subtitle: 'Spa, lake cruises & weddings', icon: 'explore' },
  { to: '/overview', label: 'Palace Overview', subtitle: 'Complete heritage showcase', icon: 'castle' },
  { to: '/portal', label: 'My Stay & Requests', subtitle: 'Itinerary tasks & bookings', icon: 'concierge' },
];

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  open,
  onClose,
  onBookNow,
  onOpenAuth,
}) => {
  const { user, logout } = useAuth();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[65] bg-primary/50 backdrop-blur-sm flex"
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation"
      onClick={onClose}
    >
      <aside
        className="w-80 max-w-[85vw] h-full bg-surface-container-lowest shadow-2xl flex flex-col justify-between p-space-lg overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-space-lg">
          <div className="flex items-center justify-between border-b border-outline-variant/40 pb-space-md">
            <div>
              <span className="font-headline-sm text-headline-sm text-on-surface block">
                The Haveli
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                Grand Heritage • Udaipur
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Navigation Menu"
              className="w-9 h-9 rounded-lg bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high"
            >
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>

          <nav className="flex flex-col gap-space-xs">
            {DRAWER_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-space-sm p-space-sm rounded-xl transition-colors ${
                    isActive
                      ? 'bg-secondary-container/70 text-on-secondary-container font-semibold'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`
                }
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary flex-shrink-0">
                  <Icon name={link.icon} className="text-[20px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md uppercase tracking-wider">
                    {link.label}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {link.subtitle}
                  </span>
                </div>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-space-sm pt-space-md border-t border-outline-variant/40">
          {user ? (
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              className="h-11 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Icon name="logout" className="text-[18px] text-secondary" />
              Sign Out ({user.name.split(' ')[0]})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="h-11 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
            >
              <Icon name="login" className="text-[18px]" />
              Guest Sign In / Register
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookNow();
            }}
            className="h-12 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-sm"
          >
            <Icon name="calendar_today" className="text-[18px] text-secondary-fixed" />
            Book Your Stay
          </button>
        </div>
      </aside>
    </div>
  );
};
