import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import { ROOMS_DATA, RoomCategory, RoomItem, STAY_INCLUSIONS } from '../data/hotelData';
import { api } from '../services/api';

const ROOM_FILTERS: Array<{ id: 'all' | RoomCategory; label: string }> = [
  { id: 'all', label: 'All (12)' },
  { id: 'lake-view', label: 'Lake View' },
  { id: 'garden-courtyard', label: 'Garden Courtyard' },
  { id: 'royal-suites', label: 'Royal Suites' },
  { id: 'plunge-pool', label: 'Plunge Pool' },
];

export const RoomsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | RoomCategory>('all');
  const [rooms, setRooms] = useState<RoomItem[]>(ROOMS_DATA);
  const [inclusions, setInclusions] = useState(STAY_INCLUSIONS);
  const { openBookingModal } = useOutletContext<LayoutOutletContext>();

  useEffect(() => {
    let cancelled = false;
    api.hotel
      .getRooms(activeFilter)
      .then((res) => {
        if (!cancelled && Array.isArray(res.rooms) && res.rooms.length > 0) {
          setRooms(res.rooms as RoomItem[]);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRooms(
            activeFilter === 'all'
              ? ROOMS_DATA
              : ROOMS_DATA.filter((room) => room.category === activeFilter)
          );
        }
      });

    api.hotel
      .getOverviewContent()
      .then((res) => {
        if (!cancelled && Array.isArray(res.content.inclusions)) {
          setInclusions(res.content.inclusions as typeof STAY_INCLUSIONS);
        }
      })
      .catch(() => {
        // fallback stays
      });

    return () => {
      cancelled = true;
    };
  }, [activeFilter]);

  const filteredRooms =
    activeFilter === 'all'
      ? rooms
      : rooms.filter((room) => room.category === activeFilter);

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto">
      {/* Page Header */}
      <section className="px-margin md:px-margin-tablet pt-space-lg pb-space-md">
        <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-high text-secondary mb-space-xs">
          <Icon name="stars" filled className="text-[14px]" />
          <span className="font-label-sm text-label-sm uppercase tracking-widest">Royal Living</span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-headline-lg-mobile text-on-surface tracking-tight">
          Palatial Accommodations
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed max-w-2xl">
          Sanctuaries of Rajputana elegance, hand-carved stone arches, and contemporary Mewari luxury.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section className="px-margin md:px-margin-tablet pb-space-md">
        <div className="flex items-center gap-space-xs overflow-x-auto pb-1 -mx-margin px-margin md:mx-0 md:px-0 scrollbar-none">
          {ROOM_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`h-9 px-space-md rounded-full font-label-md text-label-md tracking-wider uppercase whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Room Cards */}
      <section className="px-margin md:px-margin-tablet grid grid-cols-1 md:grid-cols-2 gap-space-lg pb-space-xl">
        {filteredRooms.map((room) => (
          <article
            key={room.id}
            className="group flex flex-col bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(28,25,23,0.06)] overflow-hidden"
          >
            <div className="relative w-full h-64 overflow-hidden bg-surface-container">
              <img
                src={room.image}
                alt={room.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-container/70 via-transparent to-transparent" />
              <div
                className={`absolute top-space-sm right-space-sm px-space-sm py-1 rounded-full flex items-center gap-1 shadow-sm ${
                  room.highlightBadge
                    ? 'bg-secondary-fixed text-on-secondary-fixed font-semibold'
                    : 'bg-surface-container-lowest/90 backdrop-blur-md text-on-surface'
                }`}
              >
                <Icon
                  name={room.badgeIcon}
                  className={`text-[13px] ${room.highlightBadge ? '' : 'text-secondary'}`}
                />
                <span className="font-label-sm text-label-sm uppercase tracking-wider">
                  {room.badge}
                </span>
              </div>
              <div className="absolute bottom-space-sm left-space-sm right-space-sm flex items-baseline justify-between text-on-primary">
                <div>
                  <span className="font-headline-sm text-headline-sm font-semibold">{room.price}</span>
                  <span className="font-label-sm text-label-sm opacity-80 uppercase tracking-widest ml-1">
                    / night
                  </span>
                </div>
                <span className="font-label-sm text-label-sm bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-semibold">
                  {room.size}
                </span>
              </div>
            </div>

            <div className="p-space-md flex flex-col gap-space-sm flex-1 justify-between">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-start justify-between">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                    {room.name}
                  </h2>
                  <div className="flex items-center text-secondary gap-0.5 flex-shrink-0">
                    <Icon name="star" filled className="text-[18px]" />
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      {room.rating}
                    </span>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">{room.description}</p>
                <div className="grid grid-cols-2 gap-space-xs py-space-xs my-space-xs bg-surface-container-low rounded-lg p-space-sm">
                  {room.features.map((feat) => (
                    <div key={feat.label} className="flex items-center gap-space-xs text-on-surface-variant">
                      <Icon name={feat.icon} className="text-[18px] text-secondary" />
                      <span className="font-label-md text-label-md">{feat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-space-xs pt-space-xs">
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      title: room.name,
                      rate: `${room.price} / night`,
                      description: room.description,
                      features: room.features,
                      image: room.image,
                      detailsOnly: true,
                    })
                  }
                  className="flex-1 h-11 px-space-sm rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md uppercase tracking-wider font-semibold transition-colors flex items-center justify-center"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      title: room.name,
                      rate: `${room.price} / night`,
                      description: room.description,
                      image: room.image,
                    })
                  }
                  className="flex-1 h-11 px-space-sm rounded-lg bg-primary text-on-primary hover:bg-surface-tint font-label-md text-label-md uppercase tracking-wider font-semibold transition-colors shadow-sm flex items-center justify-center gap-1"
                >
                  <span>Book Now</span>
                  <Icon name="arrow_forward" className="text-[16px] text-secondary-fixed" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Every Stay Includes */}
      <section className="px-margin md:px-margin-tablet pb-space-xl">
        <div className="bg-surface-container rounded-xl p-space-md flex flex-col gap-space-md shadow-sm">
          <div className="flex items-center gap-space-xs">
            <Icon name="verified" className="text-secondary text-[22px]" />
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Every Stay Includes</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
            {inclusions.map((inc) => (
              <div
                key={inc.title}
                className="bg-surface-container-lowest rounded-lg p-space-sm flex flex-col gap-1 shadow-sm"
              >
                <Icon name={inc.icon} className="text-secondary text-[20px]" />
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {inc.title}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {inc.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Rate Banner */}
      <section className="sticky bottom-20 md:bottom-4 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-margin md:px-margin-tablet py-space-sm shadow-[0_-8px_24px_rgba(28,25,23,0.08)] rounded-xl mx-margin md:mx-margin-tablet mb-space-md">
        <div className="flex items-center justify-between gap-space-sm">
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              Best Palace Rate
            </span>
            <span className="font-body-md text-body-md text-on-surface truncate">
              Rates from <strong>₹8,499</strong> / night
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              openBookingModal({
                title: 'Check Room Dates & Palace Rates',
                subtitle: 'Best Rate Guaranteed • Complimentary Breakfast & Boat Transfer',
              })
            }
            className="h-11 px-space-md rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md tracking-wider uppercase font-semibold whitespace-nowrap shadow-sm"
          >
            <Icon name="calendar_month" className="text-[18px] mr-1 text-secondary-fixed" />
            Check Dates
          </button>
        </div>
      </section>
    </div>
  );
};
