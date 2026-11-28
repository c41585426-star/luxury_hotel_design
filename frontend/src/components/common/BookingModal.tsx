import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, ApiError } from '../../services/api';
import { Icon } from './Icon';

export interface BookingModalContext {
  title: string;
  subtitle?: string;
  rate?: string;
  defaultInterest?: string;
  detailsOnly?: boolean;
  description?: string;
  features?: Array<{ icon: string; label: string }>;
  image?: string;
}

interface BookingModalProps {
  context: BookingModalContext | null;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ context, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [guestName, setGuestName] = useState(user?.name || '');
  const [contact, setContact] = useState(user?.email || '');
  const [checkIn, setCheckIn] = useState('2024-11-18');
  const [checkOut, setCheckOut] = useState('2024-11-21');
  const [guests, setGuests] = useState('2 Adults');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (context) {
      setSubmitted(false);
      setError(null);
      if (user) {
        setGuestName((prev) => prev || user.name);
        setContact((prev) => prev || user.email);
      }
    }
  }, [context, user]);

  if (!context) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.bookings.create({
        title: context.title,
        subtitle: context.subtitle,
        rate: context.rate,
        guestName,
        contact,
        checkIn,
        checkOut,
        guests,
      });
      setSubmitted(true);
      onSuccess?.(`Reservation confirmed for ${context.title}`);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.details?.[0]?.message || err.message);
      } else {
        setError('Unable to submit booking to server. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-primary/60 backdrop-blur-sm p-0 sm:p-space-md"
      role="dialog"
      aria-modal="true"
      aria-label={context.title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-2xl sm:rounded-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {context.image && (
          <div className="relative h-44 w-full bg-surface-container">
            <img src={context.image} alt={context.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3 right-3 w-9 h-9 rounded-pill bg-surface/90 text-on-surface flex items-center justify-center shadow-md hover:bg-surface"
            >
              <Icon name="close" className="text-[20px]" />
            </button>
            <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between text-on-primary">
              <h3 className="font-headline-sm text-headline-sm text-surface-bright">{context.title}</h3>
              {context.rate && (
                <span className="font-title-md text-title-md text-secondary-fixed">{context.rate}</span>
              )}
            </div>
          </div>
        )}

        {!context.image && (
          <div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between border-b border-outline-variant/40">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                Royal Concierge Reservation
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">{context.title}</h3>
              {context.subtitle && (
                <p className="font-body-md text-body-md text-on-surface-variant">{context.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-9 h-9 rounded-pill bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high"
            >
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>
        )}

        <div className="p-space-lg overflow-y-auto flex flex-col gap-space-md">
          {context.description && (
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {context.description}
            </p>
          )}

          {context.features && context.features.length > 0 && (
            <div className="grid grid-cols-2 gap-space-xs bg-surface-container-low rounded-lg p-space-sm">
              {context.features.map((feat) => (
                <div key={feat.label} className="flex items-center gap-space-xs text-on-surface-variant">
                  <Icon name={feat.icon} className="text-[18px] text-secondary" />
                  <span className="font-label-md text-label-md">{feat.label}</span>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
              {error}
            </div>
          )}

          {submitted ? (
            <div className="p-space-md rounded-xl bg-secondary-container text-on-secondary-container flex flex-col gap-2">
              <div className="flex items-center gap-2 font-title-md text-title-md">
                <Icon name="verified" className="text-[24px]" />
                <span>Khamma Ghani! Request Confirmed</span>
              </div>
              <p className="font-body-md text-body-md">
                Your booking for <strong>{context.title}</strong> ({checkIn} to {checkOut}, {guests}) has been saved to our concierge system.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 h-11 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-space-sm">
              <div className="grid grid-cols-2 gap-space-xs">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-xs">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Guest Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Vikram Singh"
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  >
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>2 Adults, 1 Child</option>
                    <option>4 Adults</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Email or Phone *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="name@domain.com or +91..."
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="h-12 mt-1 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
              >
                <Icon name="calendar_today" className="text-[18px] text-secondary-fixed" />
                {submitting
                  ? 'Confirming...'
                  : context.detailsOnly
                  ? 'Proceed to Reserve'
                  : 'Confirm Availability Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
