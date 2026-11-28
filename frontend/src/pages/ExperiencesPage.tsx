import React, { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import {
  HOTEL_AMENITIES,
  SIGNATURE_ENCOUNTERS,
  SignatureEncounter,
  WEDDING_IMAGE,
} from '../data/hotelData';
import { api, ApiError } from '../services/api';

type ExperienceCategory = 'all' | 'wellness' | 'lake' | 'weddings' | 'amenities';

const FILTER_CHIPS: Array<{ id: ExperienceCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'wellness', label: 'Wellness & Spa' },
  { id: 'lake', label: 'Lake Activities' },
  { id: 'weddings', label: 'Weddings & Events' },
  { id: 'amenities', label: 'Amenities' },
];

export const ExperiencesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory>('all');
  const [encounters, setEncounters] = useState<SignatureEncounter[]>(SIGNATURE_ENCOUNTERS);
  const [amenities, setAmenities] = useState(HOTEL_AMENITIES);
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [interestType, setInterestType] = useState('Sunset Boat Cruise');
  const [preferredDate, setPreferredDate] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useOutletContext<LayoutOutletContext>();
  const enquiryFormRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    api.hotel
      .getOverviewContent()
      .then((res) => {
        if (!cancelled) {
          if (Array.isArray(res.content.encounters)) {
            setEncounters(res.content.encounters as SignatureEncounter[]);
          }
          if (Array.isArray(res.content.amenities)) {
            setAmenities(res.content.amenities as typeof HOTEL_AMENITIES);
          }
        }
      })
      .catch(() => {
        // Fallback to static content
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleEncounters =
    activeCategory === 'all'
      ? encounters
      : encounters.filter((e) => e.category === activeCategory);

  const showWeddings = activeCategory === 'all' || activeCategory === 'weddings';
  const showAmenities = activeCategory === 'all' || activeCategory === 'amenities';

  const openBookingDrawer = (serviceName: string) => {
    const optionMap: Record<string, string> = {
      'Sunset Cruise': 'Sunset Boat Cruise',
      'Ayurvedic Spa': 'Jiva Spa & Wellness',
      'Haveli Walk': 'Haveli Heritage Walk',
    };
    setInterestType(optionMap[serviceName] || 'Other Custom Service');
    enquiryFormRef.current?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Selected ${serviceName} — Complete details below`);
  };

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      await api.enquiries.create({
        source: 'experiences',
        guestName,
        contact: guestContact,
        interest: interestType,
        preferredDate,
        notes: specialNotes,
      });
      setSubmitted(true);
      showToast('Enquiry successfully dispatched to Concierge');
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.details?.[0]?.message || err.message);
      } else {
        setFormError('Unable to transmit enquiry. Please verify the backend is running.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto pb-12">
      {/* Page Header */}
      <section className="px-margin md:px-margin-tablet pt-space-md pb-space-lg flex flex-col gap-space-xs text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container w-fit shadow-sm">
          <Icon name="stars" filled className="text-[14px]" />
          <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
            Royalty & Leisure
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-headline-lg-mobile text-on-surface font-normal tracking-tight mt-1">
          Curated Experiences & Amenities
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          Immerse yourself in authentic royal heritage, wellness, and unforgettable moments in the City of Lakes.
        </p>
      </section>

      {/* Interactive Category Filter Chips */}
      <section className="px-margin md:px-margin-tablet pb-space-lg">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeCategory === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveCategory(chip.id)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md uppercase tracking-wider transition-all whitespace-nowrap shadow-sm ${isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Signature Experiences Section */}
      {visibleEncounters.length > 0 && (
        <section className="px-margin md:px-margin-tablet flex flex-col gap-space-md mb-space-2xl">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                Exclusives
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Signature Encounters
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {visibleEncounters.length} Handcrafted
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {visibleEncounters.map((enc) => (
              <article
                key={enc.id}
                className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col transition-all duration-300"
              >
                <div className="relative w-full h-56">
                  <img src={enc.image} alt={enc.imageAlt} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-secondary shadow-sm">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                      {enc.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-inverse-surface/85 backdrop-blur-sm text-inverse-on-surface text-label-sm flex items-center gap-1">
                    <Icon name={enc.scheduleIcon} className="text-[14px]" />
                    <span>{enc.scheduleLabel}</span>
                  </div>
                </div>
                <div className="p-space-md flex flex-col gap-space-xs bg-surface-container-lowest flex-1 justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {enc.title}
                      </h3>
                      <span className="text-secondary font-semibold font-label-md text-label-md flex-shrink-0">
                        {enc.price}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {enc.description}
                    </p>
                  </div>
                  <div className="pt-space-xs flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 text-secondary">
                      {enc.highlights.map((hl) => (
                        <span key={hl.label} className="flex items-center text-label-sm gap-0.5">
                          <Icon name={hl.icon} className="text-[16px]" /> {hl.label}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openBookingDrawer(enc.bookingKey)}
                      className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md tracking-wider uppercase hover:bg-surface-tint transition-colors flex items-center gap-1 shadow-sm"
                    >
                      Reserve <Icon name="arrow_forward" className="text-[14px]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Celebrations & Royal Weddings */}
      {showWeddings && (
        <section className="px-margin md:px-margin-tablet mb-space-2xl flex flex-col gap-space-sm">
          <div className="bg-surface-container-high rounded-xl p-space-md shadow-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm uppercase tracking-wider">
                <Icon name="celebration" className="text-[14px]" /> Royal Occasions
              </div>
              <span className="font-label-sm text-label-sm text-secondary font-semibold">
                Capacity: Up to 450 Guests
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              The Darbar Banquet & Manek Lawns
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Host majestic royal weddings, moonlit sangeets, and milestone anniversaries beneath fragrant frangipani trees and majestic marble arches overlooking illuminated lake waters.
            </p>
            <div className="relative w-full h-48 md:h-64 rounded-lg overflow-hidden shadow-sm my-1">
              <img
                src={WEDDING_IMAGE}
                alt="Grand royal Indian destination wedding on waterfront palace lawns in Udaipur at dusk"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1">
              {[
                {
                  icon: 'campaign',
                  title: 'Royal Welcome',
                  desc: 'Live shehnai, nagada drummers & shower of rose petals.',
                },
                {
                  icon: 'palette',
                  title: 'Bespoke Decor',
                  desc: 'Custom heritage themes, brass filigree & royal canopies.',
                },
                {
                  icon: 'restaurant_menu',
                  title: 'Royal Feast',
                  desc: 'Authentic Mewari Thals & international fine dining banquets.',
                },
                {
                  icon: 'support_agent',
                  title: 'Dedicated Concierge',
                  desc: 'End-to-end wedding planners & hospitality managers.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-2.5 rounded-lg bg-surface-container-lowest flex flex-col gap-0.5 shadow-sm"
                >
                  <div className="flex items-center gap-1 text-secondary">
                    <Icon name={item.icon} className="text-[16px]" />
                    <span className="font-label-sm text-label-sm font-semibold">{item.title}</span>
                  </div>
                  <span className="text-label-sm text-on-surface-variant">{item.desc}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setInterestType('Royal Wedding / Banquet');
                  enquiryFormRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 h-12 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md tracking-widest uppercase font-semibold shadow-sm"
              >
                Plan an Event
              </button>
              <button
                type="button"
                onClick={() => showToast('Downloading Royal Wedding & Celebrations E-Brochure')}
                className="h-12 px-4 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface transition-colors flex items-center justify-center font-label-md text-label-md tracking-wider uppercase shadow-sm"
              >
                <Icon name="download" className="text-[18px] mr-1 text-secondary" /> PDF
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Hotel Amenities Grid */}
      {showAmenities && (
        <section className="px-margin md:px-margin-tablet mb-space-2xl flex flex-col gap-space-md">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Comfort & Convenience
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Distinguished Hotel Amenities
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
              Crafted hospitality tailored to modern luxury standards.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {amenities.map((amenity) => (
              <div
                key={amenity.title}
                className="p-space-sm rounded-xl bg-surface-container-lowest flex flex-col gap-2 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <Icon name={amenity.icon} className="text-[20px]" />
                </div>
                <div>
                  <h4 className="font-title-md text-[14px] leading-tight text-on-surface">
                    {amenity.title}
                  </h4>
                  <p className="font-body-md text-[12px] leading-relaxed text-on-surface-variant mt-1">
                    {amenity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Concierge Direct Callout */}
      <section className="px-margin md:px-margin-tablet mb-space-2xl">
        <div className="bg-primary text-on-primary rounded-xl p-space-md shadow-md flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2">
            <Icon name="perm_phone_msg" className="text-secondary-fixed text-[24px]" />
            <h3 className="font-title-md text-title-md text-on-primary">Direct Concierge Desk</h3>
          </div>
          <p className="font-body-md text-body-md text-primary-fixed">
            Need bespoke arrangements, private helicopter transfer to Kumbhalgarh, or a custom lakeside dining setup tonight?
          </p>
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <a
              className="h-11 px-4 rounded bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold flex items-center justify-center gap-1 shadow-sm"
              href="tel:+912942428800"
            >
              <Icon name="call" className="text-[16px]" /> +91 294 242 8800
            </a>
            <a
              className="h-11 px-4 rounded bg-surface-container-highest/20 text-on-primary hover:bg-surface-container-highest/30 transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold flex items-center justify-center gap-1"
              href="https://wa.me/912942428800"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="chat" className="text-[16px]" /> WhatsApp Concierge
            </a>
          </div>
        </div>
      </section>

      {/* Experience & Event Concierge Enquiry Form */}
      <section ref={enquiryFormRef} className="px-margin md:px-margin-tablet flex flex-col gap-space-sm mb-space-lg">
        <div className="flex flex-col">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Get In Touch
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Curate Your Experience
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Send your request directly to our Heritage Guest Experience team.
          </p>
        </div>

        <form
          onSubmit={handleEnquiry}
          className="bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col gap-space-sm"
        >
          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md uppercase tracking-wider text-on-surface"
              htmlFor="guest-name"
            >
              Guest Name
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Maharani Devika Sharma"
              className="h-12 px-3 rounded-lg bg-surface-container text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md uppercase tracking-wider text-on-surface"
              htmlFor="guest-contact"
            >
              Email / WhatsApp Number
            </label>
            <input
              id="guest-contact"
              type="text"
              required
              value={guestContact}
              onChange={(e) => setGuestContact(e.target.value)}
              placeholder="name@example.com or +91..."
              className="h-12 px-3 rounded-lg bg-surface-container text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label
                className="font-label-md text-label-md uppercase tracking-wider text-on-surface"
                htmlFor="interest-type"
              >
                Interest
              </label>
              <select
                id="interest-type"
                value={interestType}
                onChange={(e) => setInterestType(e.target.value)}
                className="h-12 px-2 rounded-lg bg-surface-container text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md"
              >
                <option value="Sunset Boat Cruise">Sunset Cruise</option>
                <option value="Jiva Spa & Wellness">Spa & Stepwell</option>
                <option value="Haveli Heritage Walk">Heritage Walk</option>
                <option value="Royal Wedding / Banquet">Royal Wedding</option>
                <option value="Private Dining">Private Dining</option>
                <option value="Other Custom Service">Other Request</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                className="font-label-md text-label-md uppercase tracking-wider text-on-surface"
                htmlFor="preferred-date"
              >
                Preferred Date
              </label>
              <input
                id="preferred-date"
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="h-12 px-2 rounded-lg bg-surface-container text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md uppercase tracking-wider text-on-surface"
              htmlFor="special-notes"
            >
              Bespoke Requests & Guest Count
            </label>
            <textarea
              id="special-notes"
              rows={3}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="Tell us dietary preferences, celebration types, or guest counts..."
              className="p-3 rounded-lg bg-surface-container text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md"
            />
          </div>

          {formError && (
            <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
              {formError}
            </div>
          )}

          {!submitted && (
            <button
              type="submit"
              disabled={submitting}
              className={`h-12 mt-1 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md tracking-widest uppercase font-semibold shadow-sm gap-2 ${submitting ? 'opacity-75' : ''
                }`}
            >
              <Icon
                name={submitting ? 'progress_activity' : 'send'}
                className={`text-[18px] ${submitting ? 'animate-spin' : ''}`}
              />
              {submitting ? 'Transmitting...' : 'Submit Concierge Request'}
            </button>
          )}

          {submitted && (
            <div className="p-3 rounded-lg bg-secondary-container text-on-secondary-container text-center font-body-md">
              Khamma Ghani! Your request has been transmitted to our Chief Concierge. We will attend to you within 2 hours.
            </div>
          )}
        </form>
      </section>
    </div>
  );
};
