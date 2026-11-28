import React, { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import {
  CULINARY_EXPERIENCES,
  CulinaryExperience,
  DINING_VENUES,
  DiningVenue,
} from '../data/hotelData';
import { api, ApiError } from '../services/api';

type DiningTab = 'all' | 'fine-dining' | 'lounge' | 'experiences';

const VENUE_TABS: Array<{ id: DiningTab; label: string }> = [
  { id: 'all', label: 'All Venues' },
  { id: 'fine-dining', label: 'Fine Dining' },
  { id: 'lounge', label: 'Lounge & Bar' },
  { id: 'experiences', label: 'Experiences' },
];

export const DiningPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DiningTab>('all');
  const [venues, setVenues] = useState<DiningVenue[]>(DINING_VENUES);
  const [experiences, setExperiences] = useState<CulinaryExperience[]>(CULINARY_EXPERIENCES);
  const [expandedDrawers, setExpandedDrawers] = useState<Record<string, boolean>>({});
  const [selectedVenue, setSelectedVenue] = useState('Sheesh Mahal');
  const [resDate, setResDate] = useState('2025-05-18');
  const [resTime, setResTime] = useState('07:30 PM');
  const [resGuests, setResGuests] = useState('2 Guests');
  const [seatingPref, setSeatingPref] = useState('lake');
  const [guestName, setGuestName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedText, setConfirmedText] = useState<string | null>(null);
  const { showToast } = useOutletContext<LayoutOutletContext>();
  const reservationSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    api.hotel
      .getDiningVenues()
      .then((res) => {
        if (!cancelled && Array.isArray(res.venues) && res.venues.length > 0) {
          setVenues(res.venues as DiningVenue[]);
        }
      })
      .catch(() => {
        // Fallback to static venues
      });

    api.hotel
      .getCulinaryExperiences()
      .then((res) => {
        if (!cancelled && Array.isArray(res.experiences) && res.experiences.length > 0) {
          setExperiences(res.experiences as CulinaryExperience[]);
        }
      })
      .catch(() => {
        // Fallback to static experiences
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const visibleVenues =
    activeTab === 'all'
      ? venues
      : activeTab === 'experiences'
      ? []
      : venues.filter((v) => v.category === activeTab);

  const showExperiences = activeTab === 'all' || activeTab === 'experiences';

  const toggleDrawer = (venueId: string) => {
    setExpandedDrawers((prev) => ({ ...prev, [venueId]: !prev[venueId] }));
  };

  const handleQuickReserve = (venueKey: string) => {
    setSelectedVenue(venueKey);
    reservationSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Pre-selected ${venueKey}`);
  };

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const displayGuest = guestName.trim() || 'Honored Guest';
    setSubmitting(true);
    setFormError(null);
    try {
      await api.diningReservations.create({
        venue: selectedVenue,
        date: resDate,
        time: resTime,
        partySize: resGuests,
        seatingPreference: seatingPref,
        guestName: displayGuest,
      });
      const summary = `${selectedVenue} • ${resTime} • ${resGuests} for ${displayGuest}`;
      setConfirmedText(summary);
      showToast('Table reservation confirmed');
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.details?.[0]?.message || err.message);
      } else {
        setFormError('Unable to submit reservation. Please verify the backend is running.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto pb-space-2xl">
      {/* Page Header Banner */}
      <section className="px-margin md:px-margin-tablet pt-space-lg pb-space-md flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-secondary mb-space-sm shadow-sm">
          <Icon name="restaurant" filled className="text-[14px]" />
          <span className="font-label-sm text-label-sm tracking-widest uppercase text-on-secondary-container">
            Epicurean Heritage
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-headline-lg-mobile text-on-surface tracking-tight mb-space-xs max-w-xs md:max-w-xl">
          Gastronomy Fit for Royalty
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
          Centuries-old recipes recreated by master khansamas alongside world-class contemporary dining overlooking Lake Pichola.
        </p>
        <div className="flex items-center justify-center gap-2 mt-space-md opacity-70">
          <div className="w-10 h-[1px] bg-secondary-container" />
          <Icon name="star_rate" className="text-[16px] text-secondary" />
          <div className="w-10 h-[1px] bg-secondary-container" />
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="px-margin md:px-margin-tablet mb-space-lg">
        <div className="flex items-center justify-start md:justify-center gap-space-xs overflow-x-auto no-scrollbar py-1">
          {VENUE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md uppercase tracking-wider transition-all whitespace-nowrap shadow-sm ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Venue Cards */}
      {visibleVenues.length > 0 && (
        <section className="px-margin md:px-margin-tablet grid grid-cols-1 md:grid-cols-2 gap-space-lg">
          {visibleVenues.map((venue) => {
            const isExpanded = Boolean(expandedDrawers[venue.id]);
            return (
              <article
                key={venue.id}
                className="rounded-xl bg-surface-container-lowest overflow-hidden shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    alt={venue.imageAlt}
                    src={venue.image}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-secondary font-label-sm text-label-sm uppercase tracking-wider shadow-sm flex items-center gap-1">
                    <Icon name={venue.badgeIcon} filled className="text-[13px]" />
                    {venue.badge}
                  </div>
                  <div className="absolute bottom-3 left-3 text-on-primary">
                    <h2 className="font-headline-md text-headline-md leading-tight drop-shadow-sm text-surface-bright">
                      {venue.name}
                    </h2>
                    <p className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider">
                      {venue.subtitle}
                    </p>
                  </div>
                </div>

                <div className="p-space-md flex flex-col gap-space-sm bg-surface-container-lowest flex-1 justify-between">
                  <div className="flex flex-col gap-space-sm">
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {venue.description}
                    </p>

                    {venue.specs.length > 0 && (
                      <div className="grid grid-cols-2 gap-space-xs py-space-xs bg-surface-container-low p-space-sm rounded-lg text-on-surface">
                        {venue.specs.map((spec) => (
                          <div key={spec.label} className="flex items-center gap-1.5">
                            <Icon name={spec.icon} className="text-secondary text-[18px]" />
                            <div className="flex flex-col">
                              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                                {spec.label}
                              </span>
                              <span className="font-body-md text-body-md font-medium">{spec.value}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {venue.inRoomNotice && (
                      <div className="p-space-sm rounded-lg bg-surface-container flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon name="ring_volume" className="text-secondary text-[22px]" />
                          <div className="flex flex-col">
                            <span className="font-body-md font-semibold text-on-surface">
                              {venue.inRoomNotice.title}
                            </span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              {venue.inRoomNotice.subtitle}
                            </span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-secondary font-label-sm text-label-sm font-semibold uppercase">
                          {venue.inRoomNotice.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {venue.ctaLabel && (
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between pt-space-xs mt-space-xs">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickReserve(
                              venue.id === 'jharokha-lounge' ? 'Jharokha Lakeside Lounge' : venue.name
                            )
                          }
                          className="px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-surface-tint transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <Icon name="table_restaurant" className="text-[16px] text-secondary-fixed" />
                          {venue.ctaLabel}
                        </button>

                        {venue.drawerLabel && (
                          <button
                            type="button"
                            onClick={() => toggleDrawer(venue.id)}
                            className="text-secondary font-label-md text-label-md uppercase tracking-wider flex items-center gap-0.5 hover:text-on-surface transition-colors"
                          >
                            <span>{venue.drawerLabel}</span>
                            <Icon
                              name="expand_more"
                              className={`text-[18px] transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}

                        {venue.footerNote && (
                          <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                            {venue.footerNote}
                          </span>
                        )}
                      </div>

                      {isExpanded && venue.drawerItems && (
                        <div className="mt-space-sm pt-space-sm bg-surface-container p-space-sm rounded-lg flex flex-col gap-2">
                          {venue.drawerItems.map((item) => (
                            <div key={item.name} className="flex flex-col gap-0.5">
                              <div className="flex justify-between items-center text-on-surface">
                                <span className="font-body-md font-semibold text-body-md">
                                  {item.name}
                                </span>
                                <span className="font-label-sm text-secondary uppercase font-semibold">
                                  {item.tag}
                                </span>
                              </div>
                              <p className="font-body-md text-[13px] text-on-surface-variant leading-snug">
                                {item.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Signature Culinary Experiences */}
      {showExperiences && (
        <section className="mt-space-2xl px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Curated Palatial Offerings
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Signature Experiences
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Immersive culinary journeys arranged exclusively for in-house residents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl bg-surface-container-lowest p-space-md shadow-md flex flex-col gap-space-sm justify-between"
              >
                <div className="flex flex-col gap-space-sm">
                  <div className="relative h-44 w-full rounded-lg overflow-hidden">
                    <img alt={exp.imageAlt} src={exp.image} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 bg-primary/80 backdrop-blur-sm text-surface-bright font-label-sm text-label-sm px-2.5 py-1 rounded-full uppercase">
                      {exp.tag}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">{exp.title}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {exp.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-space-xs">
                  <div className="flex items-center gap-1 text-secondary">
                    <Icon name={exp.metaIcon} className="text-[18px]" />
                    <span className="font-label-md text-label-md">{exp.metaText}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickReserve(exp.venueKey)}
                    className="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md uppercase tracking-wider hover:bg-secondary-container transition-colors"
                  >
                    {exp.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Table Reservation Modular Card Section */}
      <section ref={reservationSectionRef} className="mt-space-2xl px-margin md:px-margin-tablet">
        <div className="rounded-2xl bg-surface-container-lowest p-space-lg shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-secondary via-secondary-container to-secondary" />
          <div className="flex items-center gap-space-xs mb-space-xs">
            <Icon name="event_seat" className="text-secondary text-[24px]" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Priority Booking
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface leading-tight mb-1">
            Palatial Table Reservation
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            Secure your dining appointment with lake view preference and dietary personalization.
          </p>

          <form onSubmit={handleReservationSubmit} className="flex flex-col gap-space-sm">
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                Select Venue
              </label>
              <div className="relative">
                <select
                  value={selectedVenue}
                  onChange={(e) => setSelectedVenue(e.target.value)}
                  className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:bg-surface-container cursor-pointer"
                >
                  <option value="Sheesh Mahal">Sheesh Mahal (Fine Dining)</option>
                  <option value="Jharokha Lakeside Lounge">Jharokha Lakeside Lounge</option>
                  <option value="Darbari Poolside Deck">Darbari Poolside Deck</option>
                  <option value="Private Pier Candlelight">Sunset Pier Candlelight (Exclusive)</option>
                  <option value="Royal Thali Tasting">Royal Thali Degustation</option>
                  <option value="Heritage Masterclass">Heritage Spice Masterclass</option>
                </select>
                <Icon
                  name="expand_more"
                  className="absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-space-xs">
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                  Date
                </label>
                <input
                  type="date"
                  value={resDate}
                  onChange={(e) => setResDate(e.target.value)}
                  className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container cursor-pointer"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                  Time
                </label>
                <div className="relative">
                  <select
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:bg-surface-container cursor-pointer"
                  >
                    <option value="12:30 PM">12:30 PM (Lunch)</option>
                    <option value="01:30 PM">01:30 PM (Lunch)</option>
                    <option value="05:30 PM">05:30 PM (Sunset High Tea)</option>
                    <option value="07:30 PM">07:30 PM (Royal Dinner)</option>
                    <option value="08:30 PM">08:30 PM (Royal Dinner)</option>
                    <option value="09:30 PM">09:30 PM (Late Seating)</option>
                  </select>
                  <Icon
                    name="schedule"
                    className="absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-space-xs">
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                  Party Size
                </label>
                <div className="relative">
                  <select
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:bg-surface-container cursor-pointer"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ Royal Party">8+ Royal Party</option>
                  </select>
                  <Icon
                    name="group"
                    className="absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                  Preference
                </label>
                <div className="relative">
                  <select
                    value={seatingPref}
                    onChange={(e) => setSeatingPref(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:bg-surface-container cursor-pointer"
                  >
                    <option value="lake">Lake Facing</option>
                    <option value="courtyard">Arch Courtyard</option>
                    <option value="indoor">Mirror Chamber</option>
                  </select>
                  <Icon
                    name="nature_people"
                    className="absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                Guest Name or Suite #
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Maharaja Suite 204 / Lady Evelyn"
                className="w-full h-12 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container"
              />
            </div>

            {formError && (
              <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full h-12 mt-space-sm rounded-lg text-on-primary font-label-md text-label-md tracking-widest uppercase font-semibold flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.99] transition-all shadow-md disabled:opacity-60 ${
                confirmedText ? 'bg-surface-tint' : 'bg-primary'
              }`}
            >
              <Icon
                name={confirmedText ? 'check_circle' : 'bookmark_added'}
                className="text-[18px] text-secondary-fixed"
              />
              {submitting
                ? 'Confirming...'
                : confirmedText
                ? 'Table Requested'
                : 'Book Table Now'}
            </button>
          </form>

          {confirmedText && (
            <div className="mt-space-md p-space-md rounded-xl bg-secondary-container text-on-secondary-container flex items-center gap-3">
              <Icon name="verified" className="text-[28px] text-secondary" />
              <div className="flex flex-col">
                <span className="font-body-md font-semibold">Reservation Confirmed</span>
                <span className="font-label-sm text-label-sm opacity-90">{confirmedText}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Culinary Philosophy Note */}
      <section className="mt-space-xl px-margin md:px-margin-tablet mb-space-md text-center flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-secondary mb-space-xs">
          <Icon name="eco" className="text-[24px]" />
        </div>
        <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1">
          Palace Farm-to-Palate
        </h4>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
          All heirloom grains, slow-pressed oils, and edible blossoms are sourced daily from the organic estate gardens of Mewar.
        </p>
      </section>
    </div>
  );
};
