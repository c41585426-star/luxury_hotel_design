import React, { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { AvailabilityWidget } from '../components/common/AvailabilityWidget';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import { HOME_FEATURED_SUITES, HOME_HERO_IMAGE } from '../data/hotelData';
import { api } from '../services/api';

export const HomePage: React.FC = () => {
  const { openBookingModal, showToast } = useOutletContext<LayoutOutletContext>();
  const [featuredSuites, setFeaturedSuites] = useState(HOME_FEATURED_SUITES);
  const availabilityRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    api.hotel
      .getOverviewContent()
      .then((res) => {
        if (!cancelled && Array.isArray(res.content.featuredSuites)) {
          setFeaturedSuites(res.content.featuredSuites as typeof HOME_FEATURED_SUITES);
        }
      })
      .catch(() => {
        // Retain static preview data if backend is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToAvailability = () => {
    availabilityRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto">
      {/* Cinematic Hero Section */}
      <section className="relative w-full px-margin md:px-margin-tablet pt-space-md pb-space-lg">
        <div
          className="relative w-full rounded-full overflow-hidden shadow-xl min-h-[480px] md:min-h-[540px] flex flex-col justify-end p-space-md md:p-space-xl bg-cover bg-center"
          style={{ backgroundImage: `url('${HOME_HERO_IMAGE}')` }}
          aria-label="Sun-drenched marble courtyard of a luxury royal Mewari haveli in Udaipur over Lake Pichola"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />

          <div className="relative z-10 flex items-center gap-space-xs mb-space-sm">
            <span className="px-space-sm py-0.5 rounded-full bg-surface-container-low/80 backdrop-blur-md text-on-surface font-label-sm text-label-sm uppercase tracking-widest flex items-center gap-1 shadow-sm">
              <Icon name="stars" filled className="text-secondary text-[14px]" />
              Mewar Royal Splendor
            </span>
          </div>

          <div className="relative z-10 space-y-space-xs mb-space-md">
            <h1 className="font-display-hero-mobile md:font-display-hero md:text-display-hero text-display-hero-mobile text-surface leading-tight">
              Your Stay, <br />
              <span className="italic font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-secondary-fixed">
                Your Comfort,
              </span>{' '}
              <br />
              Your Experience.
            </h1>
            <p className="font-body-md md:font-body-lg md:text-body-lg text-body-md text-surface-container-high/90 max-w-xs md:max-w-lg">
              An intimate, hand-carved sanctuary on the edge of Lake Pichola, where the legendary hospitality of Udaipur royalty welcomes modern connoisseurs.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-space-xs">
            <button
              type="button"
              onClick={scrollToAvailability}
              className="h-12 px-space-lg rounded-lg bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-all flex items-center justify-center font-label-md text-label-md tracking-wider uppercase font-semibold shadow-md active:scale-95"
            >
              <Icon name="king_bed" className="text-[18px] mr-2" />
              Book Your Stay
            </button>
            <Link
              to="/rooms"
              className="h-12 px-space-md rounded-lg bg-surface/15 hover:bg-surface/25 backdrop-blur-md text-surface transition-all flex items-center justify-center font-label-md text-label-md tracking-wider uppercase"
            >
              Explore Rooms
              <Icon name="arrow_forward" className="text-[18px] ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Floating Luxury Search Availability Widget */}
      <section ref={availabilityRef} className="px-margin md:px-margin-tablet -mt-space-md relative z-20 mb-space-xl">
        <AvailabilityWidget
          variant="home"
          onCheckAvailability={(summary) => {
            showToast(`Checking royal suites for ${summary}`);
            openBookingModal({
              title: 'Check Royal Availability',
              subtitle: `18 Nov – 21 Nov 2024 • ${summary}`,
            });
          }}
        />
      </section>

      {/* Palatial Accommodations Preview */}
      <section className="w-full px-margin md:px-margin-tablet mb-space-xl">
        <div className="flex items-end justify-between mb-space-md">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary block mb-1">
              Palatial Accommodations
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Living the Royal Life
            </h2>
          </div>
          <Link
            to="/rooms"
            className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-1 font-semibold uppercase tracking-wider"
          >
            View All
            <Icon name="chevron_right" className="text-[16px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {featuredSuites.map((suite) => (
            <div
              key={suite.id}
              className="bg-surface-container-lowest rounded-full overflow-hidden shadow-md flex flex-col"
            >
              <div
                className="relative h-52 w-full bg-cover bg-center"
                style={{ backgroundImage: `url('${suite.image}')` }}
                aria-label={suite.imageAlt}
              >
                <div className="absolute top-space-sm right-space-sm">
                  <span className="px-space-sm py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm font-semibold tracking-wider uppercase shadow-sm">
                    {suite.badge}
                  </span>
                </div>
              </div>
              <div className="p-space-md flex flex-col justify-between flex-1">
                <div className="flex items-start justify-between mb-space-xs">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">{suite.name}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-0.5 line-clamp-1">
                      {suite.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm mb-space-sm">
                  {suite.specs.map((spec) => (
                    <span key={spec.label} className="flex items-center gap-1">
                      <Icon name={spec.icon} className="text-[15px] text-secondary" />
                      {spec.label}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-space-xs">
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase block">
                      Starting from
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-title-md text-title-md text-on-surface font-semibold">
                        {suite.price}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">/ night</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        title: suite.name,
                        rate: `${suite.price} / night`,
                        description: suite.description,
                        image: suite.image,
                      })
                    }
                    className="h-10 px-space-md rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-label-md tracking-wider uppercase font-semibold transition-colors flex items-center"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Heritage & Story Section */}
      <section className="w-full px-margin md:px-margin-tablet mb-space-xl">
        <div className="bg-surface-container-high rounded-full p-space-lg shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-space-xs">
            <div className="flex items-center gap-space-xs">
              <Icon name="account_balance" className="text-secondary text-[20px]" />
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                Our Heritage & Story
              </span>
            </div>
            <Link
              to="/overview"
              className="font-label-sm text-label-sm uppercase tracking-wider text-secondary hover:underline font-semibold flex items-center gap-0.5"
            >
              Palace Overview
              <Icon name="arrow_forward" className="text-[14px]" />
            </Link>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-space-sm">
            An 18th-Century Rajputana Legacy
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
            Erected in 1742 as the residence of the royal diwans, The Haveli has sheltered noble travelers and scholars for generations. Meticulously conserved under the guidance of master stone masons, every pillar, stained arch, and marble step whispers songs of Rajput valor and serene lakeside stillness.
          </p>
          <div className="grid grid-cols-3 gap-space-xs text-center">
            <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col items-center justify-center">
              <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">280+</span>
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
                Years Heritage
              </span>
            </div>
            <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col items-center justify-center">
              <span className="font-headline-sm text-headline-sm text-secondary font-semibold flex items-center gap-0.5">
                4.9 <Icon name="star" filled className="text-[16px]" />
              </span>
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
                Guest Rating
              </span>
            </div>
            <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col items-center justify-center">
              <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">100%</span>
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
                Lake Serenity
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Special Offers */}
      <section className="w-full px-margin md:px-margin-tablet mb-space-xl">
        <div className="flex items-center justify-between mb-space-md">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary block mb-1">
              Privilege Packages
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Curated Moments</h2>
          </div>
          <span className="px-space-sm py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase font-semibold">
            Limited Season
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="bg-surface-container rounded-full p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-start justify-between mb-space-xs">
              <div>
                <span className="px-space-xs py-0.5 rounded bg-surface font-label-sm text-label-sm text-secondary uppercase font-semibold">
                  Signature Package
                </span>
                <h3 className="font-title-md text-title-md text-on-surface mt-1">Weekend Royal Escape</h3>
              </div>
              <span className="font-title-md text-title-md text-secondary font-bold">25% OFF</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
              Complimentary vintage boat transfer, royal high tea at sunset terrace, and daily chef’s Mewari thali degustation.
            </p>
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Min. 2 Nights Stay</span>
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    title: 'Weekend Royal Escape (25% OFF)',
                    subtitle: 'Min. 2 Nights Stay • Signature Package',
                  })
                }
                className="h-9 px-space-md rounded-lg bg-primary text-on-primary font-label-md text-label-md tracking-wider uppercase font-semibold hover:bg-surface-tint transition-colors"
              >
                Claim Offer
              </button>
            </div>
          </div>

          <div className="bg-surface-container rounded-full p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-start justify-between mb-space-xs">
              <div>
                <span className="px-space-xs py-0.5 rounded bg-surface font-label-sm text-label-sm text-secondary uppercase font-semibold">
                  Honeymoon & Intimacy
                </span>
                <h3 className="font-title-md text-title-md text-on-surface mt-1">Couple Sanctuary</h3>
              </div>
              <span className="font-title-md text-title-md text-secondary font-bold">Includes Spa</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
              Private candlelit jharokha dinner, 60-minute Ayurvedic couple rejuvenation, and chilled handcrafted pomegranate wine on arrival.
            </p>
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Valid through Dec</span>
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    title: 'Couple Sanctuary Package',
                    subtitle: 'Includes Spa & Private Candlelit Jharokha Dinner',
                  })
                }
                className="h-9 px-space-md rounded-lg bg-primary text-on-primary font-label-md text-label-md tracking-wider uppercase font-semibold hover:bg-surface-tint transition-colors"
              >
                Claim Offer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Guest Reviews Snippet */}
      <section className="w-full px-margin md:px-margin-tablet mb-space-xl">
        <div className="bg-surface-container-low rounded-full p-space-lg shadow-sm">
          <div className="flex items-center gap-1 text-secondary mb-space-xs">
            {[1, 2, 3, 4, 5].map((star) => (
              <Icon key={star} name="star" filled className="text-[18px]" />
            ))}
          </div>
          <blockquote className="font-headline-sm text-headline-sm text-on-surface italic mb-space-sm leading-snug">
            &ldquo;Watching the sunset bathe Lake Pichola in gold from our private jharokha is a memory etched forever. The warm, gracious Mewari hospitality made us feel like royal family guests.&rdquo;
          </blockquote>
          <div className="flex items-center gap-space-sm pt-space-xs">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-headline-sm text-[16px] font-bold">
              AV
            </div>
            <div>
              <span className="font-title-md text-title-md text-on-surface block leading-tight">
                Lady Aurelia & Vikram S.
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                London & Mumbai • Stayed Oct 2024
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Concierge & Quick Contact Footer Card */}
      <section className="w-full px-margin md:px-margin-tablet pb-space-lg">
        <div className="bg-primary text-on-primary rounded-full p-space-lg shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-space-xs mb-space-xs">
            <Icon name="concierge" className="text-secondary-fixed text-[22px]" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-semibold">
              At Your Royal Service
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-surface mb-space-xs">
            Personal Concierge Desk
          </h3>
          <p className="font-body-md text-body-md text-primary-fixed-dim mb-space-md max-w-2xl">
            Have specific travel requests, private boat requirements, or royal dining arrangements? Our chief concierge is available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-space-xs">
            <a
              className="h-12 px-space-md rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container transition-all flex items-center justify-center font-label-md text-label-md uppercase font-semibold tracking-wider shadow-sm"
              href="https://wa.me/912942427000"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="chat" className="text-[20px] mr-2 text-secondary" />
              WhatsApp Concierge
            </a>
            <a
              className="h-12 px-space-md rounded-lg bg-surface/10 hover:bg-surface/20 text-surface transition-all flex items-center justify-center font-label-md text-label-md uppercase font-semibold tracking-wider"
              href="tel:+912942427000"
            >
              <Icon name="call" className="text-[20px] mr-2 text-secondary-fixed" />
              +91 (294) 242-7000
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
