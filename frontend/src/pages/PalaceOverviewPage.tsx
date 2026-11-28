import React, { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { AvailabilityWidget } from '../components/common/AvailabilityWidget';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import {
  GALLERY_PHOTOS,
  GalleryPhoto,
  OVERVIEW_FACILITIES,
  OVERVIEW_HERO_IMAGE,
  OVERVIEW_OFFERS,
  OVERVIEW_REVIEWS,
  OVERVIEW_ROOMS,
  WEDDING_IMAGE,
} from '../data/hotelData';
import { api, ApiError } from '../services/api';

type GalleryCategory = 'all' | 'palace-grounds' | 'royal-suites' | 'dining-bar' | 'stepwell-pool';

const GALLERY_TABS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'palace-grounds', label: 'Palace Grounds' },
  { id: 'royal-suites', label: 'Royal Suites' },
  { id: 'dining-bar', label: 'Dining & Bar' },
  { id: 'stepwell-pool', label: 'Stepwell Pool' },
];

export const PalaceOverviewPage: React.FC = () => {
  const [galleryTab, setGalleryTab] = useState<GalleryCategory>('all');
  const [facilities, setFacilities] = useState(OVERVIEW_FACILITIES);
  const [offers, setOffers] = useState(OVERVIEW_OFFERS);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [reviews, setReviews] = useState(OVERVIEW_REVIEWS);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('2024-10-15');
  const [checkOut, setCheckOut] = useState('2024-10-18');
  const [roomPref, setRoomPref] = useState('Premium Room • Lake View (₹12,999/night)');
  const [requests, setRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  const { openBookingModal, showToast } = useOutletContext<LayoutOutletContext>();
  const bookingFormRef = useRef<HTMLElement>(null);
  const roomsSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    api.hotel
      .getOverviewContent()
      .then((res) => {
        if (cancelled) return;
        const c = res.content;
        if (Array.isArray(c.facilities)) setFacilities(c.facilities as typeof OVERVIEW_FACILITIES);
        if (Array.isArray(c.offers)) setOffers(c.offers as typeof OVERVIEW_OFFERS);
        if (Array.isArray(c.gallery)) setGalleryPhotos(c.gallery as GalleryPhoto[]);
        if (Array.isArray(c.reviews)) setReviews(c.reviews as typeof OVERVIEW_REVIEWS);
      })
      .catch(() => {
        // Retain static preview data if backend is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleGallery =
    galleryTab === 'all'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === galleryTab);

  const scrollToForm = () => {
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStayEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      await api.enquiries.create({
        source: 'overview',
        guestName: fullName,
        phone,
        email,
        checkIn,
        checkOut,
        roomPreference: roomPref,
        notes: requests,
        interest: roomPref,
      });
      setFormSuccess(true);
      showToast('Royal enquiry sent to Lake Pichola reservations');
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.details?.[0]?.message || err.message);
      } else {
        setFormError('Unable to send enquiry. Please verify the backend is running.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-primary-container text-on-primary">
        <div
          className="relative w-full h-[520px] md:h-[580px] bg-cover bg-center flex flex-col justify-end p-margin md:p-margin-tablet pb-space-xl"
          style={{ backgroundImage: `url('${OVERVIEW_HERO_IMAGE}')` }}
          aria-label="Cinematic dusk view of The Haveli Grand Heritage palace hotel in Udaipur on Lake Pichola"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/60 to-transparent" />
          <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-space-sm">
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                <Icon name="hotel_class" className="text-[13px]" />
                5-Star Heritage Luxury
              </span>
              <span className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded-full bg-surface-container-highest/60 backdrop-blur-md text-on-surface font-label-sm text-label-sm uppercase tracking-wider">
                <Icon name="water" className="text-[13px]" />
                Lake Pichola
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-display-hero md:text-display-hero text-headline-lg-mobile leading-tight text-on-primary tracking-tight max-w-3xl">
              Your Stay, Your Comfort, Your Experience
            </h1>
            <p className="font-body-md text-body-md text-primary-fixed-dim leading-relaxed max-w-xl">
              Experience exceptional Rajputana hospitality, comfortable regal chambers, and unforgettable lakeside memories in Udaipur.
            </p>
            <div className="flex items-center gap-space-sm pt-space-xs max-w-md">
              <button
                type="button"
                onClick={scrollToForm}
                className="flex-1 h-12 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold shadow-md"
              >
                Book Your Stay
              </button>
              <button
                type="button"
                onClick={() => roomsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="flex-1 h-12 rounded-lg bg-surface-container-lowest/20 backdrop-blur-md text-on-primary hover:bg-surface-container-lowest/30 transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold"
              >
                Explore Rooms
              </button>
            </div>

            <div className="pt-space-sm flex items-center justify-between max-w-xl text-on-primary-container font-label-sm text-label-sm">
              <span className="flex items-center gap-1">
                <Icon name="verified" className="text-[15px] text-secondary-fixed" />
                Heritage Award &apos;24
              </span>
              <span className="flex items-center gap-1">
                <Icon name="star" className="text-[15px] text-secondary-fixed" />
                4.9 / 5 Guest Rating
              </span>
              <span className="flex items-center gap-1">
                <Icon name="castle" className="text-[15px] text-secondary-fixed" />
                Circa 1744
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPACT SEARCH & BOOKING BAR */}
      <section className="relative z-20 max-w-6xl mx-auto w-full px-margin md:px-margin-tablet -mt-space-md mb-space-lg">
        <AvailabilityWidget
          variant="overview"
          onCheckAvailability={(summary) => {
            showToast(`Searching suites for ${summary}`);
            openBookingModal({
              title: 'Search Availability & Suites',
              subtitle: `15 Oct – 18 Oct 2024 • ${summary}`,
            });
          }}
        />
      </section>

      {/* 3. ROOMS & SUITES SECTION */}
      <section
        ref={roomsSectionRef}
        className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-md flex flex-col gap-space-md"
      >
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Accommodations
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            Palatial Accommodations
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Sanctuaries of Rajputana elegance, hand-carved stone arches, and contemporary Mewari luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {OVERVIEW_ROOMS.map((room) => (
            <div
              key={room.id}
              className="w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col"
            >
              <div
                className="relative w-full h-52 bg-cover bg-center"
                style={{ backgroundImage: `url('${room.image}')` }}
              >
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider font-semibold ${
                    room.highlight
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface'
                  }`}
                >
                  {room.badge}
                </span>
              </div>
              <div className="p-space-md flex flex-col gap-space-sm flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                      {room.name}
                    </h3>
                    <div className="text-right">
                      <span className="font-title-md text-title-md text-on-surface font-bold">
                        {room.price}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">/night</span>
                    </div>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">{room.description}</p>
                  <div className="grid grid-cols-2 gap-2 text-on-surface font-label-sm text-label-sm pt-1">
                    {room.specs.map((spec) => (
                      <span key={spec.label} className="flex items-center gap-1.5 text-on-surface-variant">
                        <Icon name={spec.icon} className="text-[16px] text-secondary" />
                        {spec.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-space-xs pt-space-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        title: room.name,
                        rate: `${room.price}/night`,
                        description: room.description,
                        features: room.specs,
                        image: room.image,
                        detailsOnly: true,
                      })
                    }
                    className="flex-1 h-11 rounded-lg bg-surface-container text-on-surface hover:bg-surface-variant transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold"
                  >
                    View Room
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        title: room.name,
                        rate: `${room.price}/night`,
                        description: room.description,
                        image: room.image,
                      })
                    }
                    className="flex-1 h-11 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOTEL FACILITIES */}
      <section className="w-full bg-surface-container-low py-space-lg">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Signature Amenities
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
              Curated Experiences & Amenities
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every detail crafted to cradle you in antique grandeur with contemporary effortlessness.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
            {facilities.map((fac) => (
              <div
                key={fac.title}
                className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-1.5"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <Icon name={fac.icon} className="text-[22px]" />
                </div>
                <span className="font-title-md text-title-md text-on-surface font-semibold">
                  {fac.title}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-snug">
                  {fac.subtitle}
                </span>
              </div>
            ))}
          </div>

          <div className="p-space-md rounded-xl bg-surface-container-highest text-on-surface flex items-center gap-space-sm">
            <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex-shrink-0 flex items-center justify-center">
              <Icon name="directions_car" className="text-[24px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-title-md text-title-md font-semibold">
                Vintage Airport Transfers
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Chauffeured vintage cars and private ferry transfers across Lake Pichola.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT THE HOTEL */}
      <section className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-xl flex flex-col gap-space-md">
        <div
          className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-lg bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBrryUtMXr1ETSPdwu39JO3Lv07YRdg9As5Rc8iwsr3tK0KPZ1UP-FfKYC9b35sUpNMgXNZEhrjaCoj3RY4bAodrRx3HW7zwfe2-_EWMAdjIgRALbgjS-yPenPOyxQ_alIFrb1BcnMiungcniRX2xfmVBepKCVf6Kiqg6CWsSuZCNreWuhGLKbtImu1VW37nSvv62BuKUZmZ4gladjCIJqJqr-8YtNLuE6HwFTuOh7SpktkAkNtDTeH')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent flex items-end p-space-md">
            <span className="text-on-primary font-headline-sm text-headline-sm">
              Courtyard of Melodies
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Our Royal Story
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            Welcome to The Haveli Grand Heritage
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Originally commissioned in the 18th century as the lakeside residence for noble Rajput chieftains, The Haveli Grand Heritage has been painstakingly restored into an exclusive boutique palace.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            We marry unrivaled warmth with organic farm-to-table Mewari gastronomy, restorative botanical wellness, and soulful sunset sitar recitals beneath Rajasthan&apos;s starlit skies.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-space-xs text-center">
          <div className="p-space-sm rounded-xl bg-surface-container flex flex-col">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">280+</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Years Heritage</span>
          </div>
          <div className="p-space-sm rounded-xl bg-surface-container flex flex-col">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">4.9/5</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Guest Rating</span>
          </div>
          <div className="p-space-sm rounded-xl bg-surface-container flex flex-col">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">100%</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Lakefront Calm</span>
          </div>
        </div>

        <Link
          to="/experiences"
          className="w-full h-12 rounded-lg bg-surface-container-highest text-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold"
        >
          <Icon name="history_edu" className="text-[18px] mr-1" />
          Discover Our Story
        </Link>
      </section>

      {/* 6. DINING SECTION */}
      <section className="w-full bg-surface-container-high py-space-lg">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Royal Mewari Flavors
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
              Gastronomy Fit for Royalty
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Centuries-old recipes revived by master khansamas alongside world-class contemporary dining.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div className="w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-md">
              <div
                className="w-full h-48 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD7PUvKDbFjSWcbfd-s5cmdqj4kVEjadhg-KJgSKAgIn4zTWZgr-o_cpRbj5InabX8bbRFMcgn3WcKhSQNe_L8-0mICvrS5sTxoK8XsJhUFRecGl9498Hsa0qluxXp58J7n2n0BmGjIRs1PeKDNCBuswzkjwzmGZGXP2DZxqY6cqA3zsuDx_54YADvlsZTCpUkVpN5NQIeYdqffGSbroBPxJGzETY7O5AaoQlPLBdYQ9Xqu5qwHhyo4')",
                }}
              />
              <div className="p-space-md flex flex-col gap-space-xs">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                    Jharokha Lounge
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                    Lakeview Courtyard
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Perched on the lake’s edge, serving sunset high-tea, artisan coffees, and artisanal cocktails under canopied arches.
                </p>
              </div>
            </div>

            <div className="w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-md">
              <div
                className="w-full h-48 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA0OEWjoS3_LXzW7FFyWo5ijV4MsZo9f0YBT9IEUpHvAnea2EWGrDU3DWkklLXFllgFxKyF8Q4veYrKl5sNUeR-pYe1uDzzjmAJOZuIBSt6WMf3XY-mBmhkSIZW2FAddqNFy3vQ02cXEtnfG9oHU2Z6K6depktYFUiKWZzq8S0vFNDWNKbYda0_AEPPyStSY8bBUsQ2ycHxGN46gUwuhVWj3dAr4yZgICT53gIgHELaf2oip8ezm6bD')",
                }}
              />
              <div className="p-space-md flex flex-col gap-space-xs">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                    Sheesh Mahal
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-semibold">
                    Mewari & Multi-Cuisine
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Glimmering mirror-inlaid dining room featuring slow-cooked royal Mewari roasts, fragrant saffron biryanis, and global fine dining.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              'Rajasthani Thali',
              'Royal Breakfast Buffet',
              'Sunset High-Tea',
              'Candlelight Dinners',
              '24-Hr In-Room Feasts',
            ].map((pill) => (
              <span
                key={pill}
                className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm"
              >
                {pill}
              </span>
            ))}
          </div>

          <Link
            to="/dining"
            className="w-full h-12 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold"
          >
            <Icon name="menu_book" className="text-[18px] mr-1.5" />
            Explore Dining & Menus
          </Link>
        </div>
      </section>

      {/* 7. SPECIAL OFFERS & PACKAGES */}
      <section className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-xl flex flex-col gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Curated Escapes
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            Special Offers & Packages
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Tailored journeys with complimentary heritage boat cruises and pampering spa rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs justify-between"
            >
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                    {offer.badge}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {offer.meta}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                  {offer.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {offer.description}
                </p>
              </div>
              <div className="pt-space-xs flex items-center justify-between">
                <span className="font-title-md text-title-md text-secondary font-bold">
                  {offer.price}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      title: offer.title,
                      subtitle: `${offer.badge} • ${offer.meta}`,
                      rate: offer.price,
                      description: offer.description,
                    })
                  }
                  className="px-space-md h-9 rounded-lg bg-primary text-on-primary text-label-sm font-label-sm uppercase tracking-wider font-semibold"
                >
                  View Offer
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. MASONRY PHOTO GALLERY */}
      <section className="w-full bg-surface-container-low py-space-lg">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Visual Grandeur
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
              Palace Visual Gallery
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Immerse yourself in our restored courtyards, heritage suites, and twilight views.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {GALLERY_TABS.map((tab) => {
              const isActive = galleryTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full font-label-sm text-label-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-space-xs">
            {visibleGallery.map((photo) => (
              <div
                key={photo.id}
                className={`relative rounded-lg overflow-hidden shadow-sm bg-cover bg-center ${
                  photo.featured ? 'h-56 md:h-72 col-span-2' : 'h-44 md:h-56'
                }`}
                style={{ backgroundImage: `url('${photo.image}')` }}
                aria-label={photo.alt}
              >
                {photo.featured ? (
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/70 via-transparent to-transparent flex items-end p-space-sm">
                    <span className="text-on-primary font-title-md text-title-md font-semibold">
                      {photo.label}
                    </span>
                  </div>
                ) : (
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-primary-container/80 text-on-primary font-label-sm text-label-sm">
                    {photo.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EVENTS, WEDDINGS & CONFERENCES */}
      <section className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-xl flex flex-col gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Royal Gatherings
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            Celebrations of Grandeur
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            From destination royal weddings on Lake Pichola to executive conclaves in historical chambers.
          </p>
        </div>

        <div className="w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-md">
          <div
            className="w-full h-52 md:h-72 bg-cover bg-center"
            style={{ backgroundImage: `url('${WEDDING_IMAGE}')` }}
          />
          <div className="p-space-md flex flex-col gap-space-sm">
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                The Darbar Banquet & Lawns
              </h3>
              <span className="font-label-sm text-label-sm text-secondary font-semibold">
                Capacity: Up to 450 Guests
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Handcrafted floral decor, authentic royal baraat coordination with folk musicians, and customized imperial catering by master chefs.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-on-surface font-label-sm text-label-sm pt-1">
              <span className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="celebration" className="text-[16px] text-secondary" /> Royal Baraat Setup
              </span>
              <span className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="deck" className="text-[16px] text-secondary" /> Lakeview Terrace (200)
              </span>
              <span className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="mic" className="text-[16px] text-secondary" /> AV Conclave Tech
              </span>
              <span className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="support_agent" className="text-[16px] text-secondary" /> Dedicated Planner
              </span>
            </div>
            <button
              type="button"
              onClick={scrollToForm}
              className="w-full h-11 mt-space-xs rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold"
            >
              Plan Your Event
            </button>
          </div>
        </div>
      </section>

      {/* 10. REALISTIC GUEST REVIEWS */}
      <section className="w-full bg-surface-container-low py-space-lg">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Testimonials
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
              Words From Our Patrons
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              True accounts of Rajputana hospitality and unforgettable moments in Udaipur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            {reviews.map((review) => (
              <div
                key={review.author}
                className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-xs justify-between"
              >
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex text-secondary-container">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Icon key={s} name="star" filled className="text-[18px] text-secondary" />
                      ))}
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {review.date}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface italic">{review.quote}</p>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex flex-col">
                    <span className="font-title-md text-title-md font-semibold text-on-surface">
                      {review.author}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {review.location}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                    {review.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LOCATION & CONNECTIVITY */}
      <section className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-xl flex flex-col gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Location & Access
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            In the Heart of Udaipur
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Nestled on the banks of Lake Pichola, moments from legendary heritage sites.
          </p>
        </div>

        <div
          className="w-full h-52 md:h-64 bg-cover bg-center rounded-xl shadow-md"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdWPcbvU_VMIewp2B0aeVw8gJIEtKX1x4JI4QWuQSY_rRSwn0_1WAIU33euB9BLsbTtFTYAg8YMyBqAjNlFxZpDT3VaISTt5DPWbm6KAnx-8FIV_fIUiTyMrMfIl7lzYP8Nd2uhAeButfwugEX0n78FKl4z6cZ-yXQ7lkGm3t8LOPcC0IoDRbAscRkP8O0DR3mJm7dvp_a6jz_BbwBCPMZ-BmTpa_KB8ExGnXkmXjkRah2tyP6fQHI')",
          }}
        />

        <div className="p-space-sm rounded-xl bg-surface-container flex items-start gap-space-xs">
          <Icon name="location_on" className="text-secondary text-[22px] flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="font-title-md text-title-md font-semibold text-on-surface">
              The Haveli Grand Heritage Hotel
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant">
              14 Lake Palace Road, Pichola, Udaipur, Rajasthan 313001, India
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-xs">
          {[
            { label: 'Airport (UDR)', value: '24 km (35 mins)' },
            { label: 'Railway Station', value: '3.5 km (10 mins)' },
            { label: 'City Palace', value: '800 m (Walking)' },
            { label: 'Lake Ferry', value: 'Direct Private Jetty' },
          ].map((prox) => (
            <div key={prox.label} className="p-space-sm rounded-lg bg-surface-container-low flex flex-col">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                {prox.label}
              </span>
              <span className="font-body-md text-body-md font-semibold text-on-surface">
                {prox.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-space-xs">
          <a
            className="flex-1 h-11 rounded-lg bg-surface-container text-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold"
            href="https://maps.google.com/?q=Lake+Pichola+Udaipur"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="navigation" className="text-[18px] mr-1" />
            Get Directions
          </a>
          <a
            className="flex-1 h-11 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold"
            href="tel:+912942428800"
          >
            <Icon name="local_taxi" className="text-[18px] mr-1" />
            Request Pickup
          </a>
        </div>
      </section>

      {/* 12. PROMINENT CONTACT & ENQUIRY FORM */}
      <section ref={bookingFormRef} className="w-full bg-surface-container-high py-space-xl">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Direct Concierge
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
              Plan Your Royal Stay
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Our Reservations Master will personally contact you with bespoke options within 2 hours.
            </p>
          </div>

          <form onSubmit={handleStayEnquirySubmit} className="flex flex-col gap-space-sm">
            <div className="flex flex-col gap-1">
              <label
                className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                htmlFor="fullName"
              >
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Maharaja Vikram Singh"
                className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
              />
            </div>

            <div className="grid grid-cols-2 gap-space-xs">
              <div className="flex flex-col gap-1">
                <label
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                  htmlFor="phone"
                >
                  Phone *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                  htmlFor="email"
                >
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-space-xs">
              <div className="flex flex-col gap-1">
                <label
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                  htmlFor="checkIn"
                >
                  Check-in
                </label>
                <input
                  id="checkIn"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                  htmlFor="checkOut"
                >
                  Check-out
                </label>
                <input
                  id="checkOut"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label
                className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                htmlFor="roomPref"
              >
                Room & Suite Selection
              </label>
              <select
                id="roomPref"
                value={roomPref}
                onChange={(e) => setRoomPref(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
              >
                <option>Deluxe Room • Garden View (₹8,499/night)</option>
                <option>Premium Room • Lake View (₹12,999/night)</option>
                <option>Executive Room • Plunge Pool (₹18,500/night)</option>
                <option>Family Suite • Butler Service (₹27,000/night)</option>
                <option>Imperial Presidential Suite (Enquire)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold"
                htmlFor="requests"
              >
                Special Requests & Occasion
              </label>
              <textarea
                id="requests"
                rows={3}
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Anniversary setup, airport vintage pickup, dietary preferences..."
                className="w-full p-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface"
              />
            </div>

            {formError && (
              <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
                {formError}
              </div>
            )}

            {formSuccess && (
              <div className="p-space-sm rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                ✓ Thank you. Your royal enquiry has been sent to our Lake Pichola reservations team.
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors flex items-center justify-center font-label-md text-label-md uppercase tracking-wider font-semibold shadow-md disabled:opacity-60"
            >
              <Icon name="send" className="text-[18px] mr-1.5" />
              {submitting ? 'Sending...' : 'Send Booking Enquiry'}
            </button>
          </form>
        </div>
      </section>

      {/* 13. LUXURY HOTEL FOOTER */}
      <footer className="w-full bg-primary-container text-on-primary py-space-xl">
        <div className="max-w-6xl mx-auto px-margin md:px-margin-tablet flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-2">
              <Icon name="castle" className="text-secondary-fixed text-[26px]" />
              <span className="font-headline-sm text-headline-sm tracking-tight text-on-primary">
                The Haveli Grand Heritage
              </span>
            </div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
              Udaipur, Rajasthan, India
            </span>
            <p className="font-body-md text-body-md text-primary-fixed-dim pt-1 leading-relaxed max-w-2xl">
              A 280-year-old Rajput architectural gem preserved on the serene waters of Lake Pichola. Dedicated to timeless Mewari hospitality, eco-conscious stewardship, and unforgettable stays.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-space-sm text-primary-fixed-dim font-body-md text-body-md">
            <div className="flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary font-semibold">
                Explore
              </span>
              <Link className="hover:text-secondary-fixed transition-colors" to="/rooms">
                Palatial Suites
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/dining">
                Fine Dining
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/experiences">
                Lake Experiences
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/portal">
                Guest Portal
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary font-semibold">
                Events & More
              </span>
              <Link className="hover:text-secondary-fixed transition-colors" to="/experiences">
                Royal Weddings
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/experiences">
                Conferences
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/overview">
                Photo Gallery
              </Link>
              <Link className="hover:text-secondary-fixed transition-colors" to="/">
                Lake Heritage Pledge
              </Link>
            </div>
            <div className="col-span-2 md:col-span-1 p-space-sm rounded-xl bg-surface-container-highest/20 flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed font-semibold">
                Direct Concierge Desks
              </span>
              <div className="flex items-center gap-2 text-on-primary font-body-md text-body-md">
                <Icon name="call" className="text-[18px] text-secondary-fixed" />
                <a className="hover:underline" href="tel:+912942428800">
                  +91 294 242 8800
                </a>
              </div>
              <div className="flex items-center gap-2 text-on-primary font-body-md text-body-md">
                <Icon name="mail" className="text-[18px] text-secondary-fixed" />
                <a className="hover:underline truncate" href="mailto:reservations@thehaveliudaipur.com">
                  reservations@thehaveliudaipur.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-on-primary font-body-md text-body-md">
                <Icon name="chat" className="text-[18px] text-secondary-fixed" />
                <span>WhatsApp Concierge: +91 94140 12345</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-space-xs text-on-primary-container font-label-sm text-label-sm">
            <Icon name="eco" className="text-[18px] text-secondary-fixed" />
            <span>Proud guardian of Lake Pichola conservation • 100% Single-use plastic free</span>
          </div>

          <div className="pt-space-sm border-none flex flex-col gap-1 font-label-sm text-label-sm text-on-primary-container">
            <span>© 2024 The Haveli Grand Heritage Hotel & Resort Udaipur. All Rights Reserved.</span>
            <div className="flex items-center gap-4 text-primary-fixed-dim">
              <Link className="hover:underline" to="/overview">
                Privacy Policy
              </Link>
              <Link className="hover:underline" to="/overview">
                Terms of Hospitality
              </Link>
              <Link className="hover:underline" to="/overview">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
