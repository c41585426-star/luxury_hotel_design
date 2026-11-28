import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from './Icon';

interface AvailabilityWidgetProps {
  variant?: 'home' | 'overview';
  onCheckAvailability?: (summary: string) => void;
}

export const AvailabilityWidget: React.FC<AvailabilityWidgetProps> = ({
  variant = 'home',
  onCheckAvailability,
}) => {
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const navigate = useNavigate();

  const handleCycleGuests = () => {
    setGuests((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  const handleCycleRooms = () => {
    setRooms((prev) => (prev >= 3 ? 1 : prev + 1));
  };

  const handleSubmit = () => {
    const summary = `${guests} Adult${guests > 1 ? 's' : ''}, ${rooms} ${
      variant === 'home' ? `Suite${rooms > 1 ? 's' : ''}` : `Room${rooms > 1 ? 's' : ''}`
    }`;
    if (onCheckAvailability) {
      onCheckAvailability(summary);
    } else {
      navigate('/rooms');
    }
  };

  return (
    <div
      className={
        variant === 'home'
          ? 'bg-surface-container-lowest rounded-full shadow-xl p-space-md'
          : 'w-full bg-surface-container-lowest rounded-xl p-space-md shadow-xl flex flex-col gap-space-sm'
      }
    >
      {variant === 'home' ? (
        <>
          <div className="flex items-center justify-between mb-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
                Check Royal Availability
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary font-semibold">
              Best Rate Guaranteed
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-xs mb-space-sm">
            <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant flex items-center gap-1">
                <Icon name="calendar_today" className="text-[14px] text-secondary" /> Check-In
              </span>
              <span className="font-title-md text-title-md text-on-surface mt-1">18 Nov</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Thursday, 2024
              </span>
            </div>

            <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant flex items-center gap-1">
                <Icon name="event_available" className="text-[14px] text-secondary" /> Check-Out
              </span>
              <span className="font-title-md text-title-md text-on-surface mt-1">21 Nov</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Sunday, 2024
              </span>
            </div>

            <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">
                  Guests
                </span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">
                  {guests} Adult{guests > 1 ? 's' : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCycleGuests}
                aria-label="Change guests count"
                className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-on-surface shadow-sm hover:bg-surface-container-high transition-colors"
              >
                <Icon name="group" className="text-[18px]" />
              </button>
            </div>

            <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">
                  Rooms
                </span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">
                  {rooms} Suite{rooms > 1 ? 's' : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCycleRooms}
                aria-label="Change rooms count"
                className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-on-surface shadow-sm hover:bg-surface-container-high transition-colors"
              >
                <Icon name="meeting_room" className="text-[18px]" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-12 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-all flex items-center justify-center font-label-md text-label-md tracking-widest uppercase font-semibold shadow-md active:scale-[0.99]"
          >
            <Icon name="search" className="text-[18px] mr-2 text-secondary-fixed" />
            Check Availability
          </button>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold flex items-center gap-1">
              <Icon name="calendar_today" className="text-[16px]" />
              Reserve Direct for Royal Perks
            </span>
            <span className="font-label-sm text-label-sm text-secondary-fixed-dim bg-primary-container px-2 py-0.5 rounded-full font-semibold">
              Best Rate Guarantee
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-xs">
            <div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant tracking-wider">
                Check-in
              </span>
              <span className="font-title-md text-title-md text-on-surface font-semibold">
                15 Oct 2024
              </span>
              <span className="font-label-sm text-label-sm text-secondary">Tue • 2:00 PM</span>
            </div>

            <div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant tracking-wider">
                Check-out
              </span>
              <span className="font-title-md text-title-md text-on-surface font-semibold">
                18 Oct 2024
              </span>
              <span className="font-label-sm text-label-sm text-secondary">Fri • 11:00 AM</span>
            </div>

            <button
              type="button"
              onClick={handleCycleGuests}
              className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between text-left hover:bg-surface-container transition-colors"
            >
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Guests
                </span>
                <span className="font-body-md text-body-md font-semibold text-on-surface">
                  {guests} Adults, 1 Child
                </span>
              </div>
              <Icon name="group" className="text-secondary text-[20px]" />
            </button>

            <button
              type="button"
              onClick={handleCycleRooms}
              className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between text-left hover:bg-surface-container transition-colors"
            >
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Rooms
                </span>
                <span className="font-body-md text-body-md font-semibold text-on-surface">
                  {rooms} Room{rooms > 1 ? 's' : ''}
                </span>
              </div>
              <Icon name="meeting_room" className="text-secondary text-[20px]" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-12 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold shadow-sm"
          >
            <Icon name="travel_explore" className="text-[18px] mr-1.5" />
            Search Availability & Suites
          </button>
        </>
      )}
    </div>
  );
};
