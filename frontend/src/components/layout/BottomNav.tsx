import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from '../common/Icon';

const BOTTOM_TABS = [
  { to: '/', label: 'Home', icon: 'hotel_class' },
  { to: '/rooms', label: 'Rooms', icon: 'bed' },
  { to: '/dining', label: 'Dining', icon: 'restaurant' },
  { to: '/experiences', label: 'Experiences', icon: 'explore' },
];

export const BottomNav: React.FC = () => (
  <nav
    aria-label="Bottom Navigation"
    className="fixed bottom-0 w-full z-50 pb-safe bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-4px_20px_rgba(28,25,23,0.06)] md:hidden"
  >
    <div className="h-20 px-space-sm flex items-center justify-around">
      {BOTTOM_TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center min-w-[56px] h-14 transition-colors ${
              isActive
                ? 'text-secondary font-semibold'
                : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <Icon name={tab.icon} className="text-[24px]" />
          <span className="font-label-sm text-label-sm tracking-wider uppercase mt-1">
            {tab.label}
          </span>
        </NavLink>
      ))}
    </div>
  </nav>
);
