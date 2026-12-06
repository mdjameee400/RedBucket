import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Gift,
  MapPin,
  Percent,
  RotateCcw,
  Star,
  Store,
  Zap,
} from 'lucide-react';
import {
  IMG_HERO_BUCKET,
  IMG_PROMO_FEAST,
  REVIEWS,
  STORE_LOCATIONS,
} from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';

export const DesktopEditorialSections: React.FC = () => {
  const { setCategory, navigate, showToast, resetDemoData, erpUser } = useRedBucket();
  const [email, setEmail] = useState('');

  const handleOfferOrder = () => {
    setCategory('Buckets');
    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast(`Subscribed ${email.trim()} to RedBucket drops!`);
    setEmail('');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 min-[860px]:px-8 mt-6 min-[860px]:mt-12 space-y-8 sm:space-y-10 lg:space-y-16">
      {/* Mid-Page Exclusive Offer Banner (Visible on Mobile, Tablet, Laptop, Desktop) */}
      <section
        id="offers-section"
        className="max-w-3xl min-[860px]:max-w-none mx-auto rounded-3xl overflow-hidden bg-gradient-to-r from-[#F9E8DA] via-[#F7D7C0] to-[#F3C8A8] text-[#1A1A1A] shadow-warm border border-[#EFE3D6]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-6 p-4 min-[380px]:p-5 sm:p-7 lg:p-10 flex items-center justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#C8102E]">
                Exclusive Offer
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl uppercase leading-none mt-1 mb-1.5">
                Up to 30% OFF
              </h2>
              <p className="text-xs sm:text-sm text-[#4F4A45] mb-4">
                On selected buckets &amp; signature combos this week.
              </p>
              <button
                type="button"
                onClick={handleOfferOrder}
                className="inline-flex items-center gap-2.5 bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Order Now</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#C8102E] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            <div className="w-16 h-16 min-[380px]:w-20 min-[380px]:h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-[#C8102E] text-white flex flex-col items-center justify-center shrink-0 shadow-warm-lg">
              <span className="font-display text-xl min-[380px]:text-2xl sm:text-3xl lg:text-4xl leading-none">
                30%
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider">OFF</span>
            </div>
          </div>

          <div className="hidden md:block md:col-span-6 h-full min-h-[200px] lg:min-h-[240px]">
            <img
              src={IMG_PROMO_FEAST}
              alt="RedBucket exclusive combo feast"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Editorial Craft & Reviews (Responsive across Mobile, Tablet, Laptop & PC) */}
      <section
        id="story-section"
        className="max-w-3xl min-[860px]:max-w-none mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-stretch"
      >
        <div className="md:col-span-5 bg-white rounded-3xl p-5 sm:p-7 lg:p-8 shadow-warm border border-[#EFE3D6] flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-2">
              Our Craft
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl uppercase text-[#1A1A1A] leading-tight mb-3 sm:mb-4">
              Crunch With Purpose.
            </h2>
            <p className="text-sm lg:text-base text-[#6E6A65] leading-relaxed mb-3 sm:mb-4">
              Every RedBucket piece is marinated for 18 hours in our buttermilk and cayenne brine,
              hand-breaded in seasoned flour, and pressure-fried to seal in natural juiciness.
            </p>
            <p className="text-sm text-[#6E6A65] leading-relaxed">
              No heat lamps sitting for hours—orders drop straight to our Kitchen Display System so
              your bucket leaves the fryer minutes before dispatch.
            </p>
          </div>

          <div className="mt-6 pt-5 sm:pt-6 border-t border-[#EFE3D6] grid grid-cols-3 gap-2.5 sm:gap-4 tabular-nums">
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#C8102E]">18 HR</div>
              <div className="text-[11px] sm:text-xs text-[#6E6A65]">Buttermilk Marinade</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#C8102E]">100%</div>
              <div className="text-[11px] sm:text-xs text-[#6E6A65]">Fresh Whole Cuts</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#C8102E]">12 MIN</div>
              <div className="text-[11px] sm:text-xs text-[#6E6A65]">Avg Kitchen Prep</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          <div className="rounded-3xl overflow-hidden shadow-warm border border-[#EFE3D6] bg-white h-56 sm:h-auto min-h-[220px]">
            <img
              src={IMG_HERO_BUCKET}
              alt="RedBucket kitchen signature bucket"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-warm border border-[#EFE3D6] flex flex-col justify-between space-y-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-3">
                What Guests Say
              </div>
              <div className="space-y-4">
                {REVIEWS.slice(0, 2).map((rev, idx) => (
                  <div
                    key={idx}
                    className={idx > 0 ? 'pt-4 border-t border-[#EFE3D6]' : ''}
                  >
                    <div className="flex items-center gap-1 mb-1.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#1A1A1A] leading-relaxed mb-2">
                      “{rev.quote}”
                    </p>
                    <div className="text-xs text-[#6E6A65]">
                      <span className="font-semibold text-[#1A1A1A]">{rev.author}</span> ·{' '}
                      {rev.city}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RedBucket Rewards Benefits Strip */}
      <section className="max-w-3xl min-[860px]:max-w-none mx-auto bg-white rounded-3xl p-5 sm:p-8 shadow-warm border border-[#EFE3D6]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
              RedBucket Rewards
            </div>
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#1A1A1A] mt-1">
              Crunch More. Earn More.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('account')}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#FAF6F0] hover:bg-[#FDEBEC] border border-[#EFE3D6] text-xs sm:text-sm font-bold text-[#C8102E] transition-colors cursor-pointer whitespace-nowrap"
          >
            View Member Perks →
          </button>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {[
            {
              icon: Percent,
              title: '10 Points Per $1',
              desc: 'Redeem points for free sides, tenders, and full buckets.',
            },
            {
              icon: Zap,
              title: 'Skip-the-Line Pickup',
              desc: 'Track live KDS prep status and grab directly from the counter.',
            },
            {
              icon: Gift,
              title: 'Birthday Feast Gift',
              desc: 'Complimentary 5 Pcs Hot & Crispy box on your birthday week.',
            },
            {
              icon: Star,
              title: 'Early Combo Drops',
              desc: 'First access to limited seasonal sauces and family meal deals.',
            },
          ].map((perk) => (
            <div
              key={perk.title}
              className="rounded-2xl bg-[#FAF6F0] p-4 sm:p-5 border border-[#EFE3D6]/80"
            >
              <perk.icon className="w-5 h-5 text-[#C8102E] mb-2.5 sm:mb-3" />
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">{perk.title}</h3>
              <p className="text-xs text-[#6E6A65] leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Store Locations */}
      <section id="locations-section" className="max-w-3xl min-[860px]:max-w-none mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-4 sm:mb-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
              Kitchens Near You
            </div>
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#1A1A1A] mt-1">
              Find a RedBucket
            </h2>
          </div>
          <span className="text-xs sm:text-sm text-[#6E6A65]">Fresh batches every 15 minutes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {STORE_LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-warm border border-[#EFE3D6] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[#C8102E] font-bold text-sm mb-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{loc.name}</span>
                </div>
                <p className="text-sm text-[#1A1A1A] font-medium mb-1">{loc.address}</p>
                <div className="flex items-center gap-1.5 text-xs text-[#6E6A65]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{loc.hours}</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#FAF6F0] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#1E8E4E] font-semibold">{loc.prep}</span>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('Buckets');
                    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-[#C8102E] font-semibold hover:underline cursor-pointer whitespace-nowrap"
                >
                  Order Pickup
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Footer */}
      <footer className="max-w-3xl min-[860px]:max-w-none mx-auto rounded-3xl bg-[#1A1A1A] text-[#FAF6F0] p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="font-display italic text-3xl text-[#F59E0B] mb-2">RedBucket</div>
            <p className="text-sm text-[#FAF6F0]/75 max-w-sm leading-relaxed mb-5">
              Hot, crispy, and made fresh always. Order online for rapid delivery or manage live
              kitchen queues in our integrated ERP portal.
            </p>
            <form
              onSubmit={handleNewsletter}
              className="flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-2 max-w-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for combo drops..."
                aria-label="Newsletter email"
                className="flex-1 min-w-0 h-11 px-4 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#F59E0B]"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white text-sm font-bold whitespace-nowrap cursor-pointer shrink-0"
              >
                Join Club
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-bold text-white mb-3">Storefront</div>
              <ul className="space-y-2 text-[#FAF6F0]/70">
                <li>
                  <button
                    type="button"
                    onClick={() => document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-white cursor-pointer"
                  >
                    Popular Combos
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('track')}
                    className="hover:text-white cursor-pointer"
                  >
                    Live Order Tracker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('account')}
                    className="hover:text-white cursor-pointer"
                  >
                    My Account
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white mb-3">Operations</div>
              <ul className="space-y-2 text-[#FAF6F0]/70">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate(erpUser ? 'erp' : 'login')}
                    className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer text-left"
                  >
                    <Store className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    <span>{erpUser ? 'Open ERP Dashboard' : 'Staff / ERP Portal'}</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer text-left"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    <span>Reset Demo Data</span>
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white mb-3">Support</div>
              <ul className="space-y-2 text-[#FAF6F0]/70">
                <li>Daily 10:00 AM – 12:00 AM</li>
                <li className="break-all">support@redbucket.demo</li>
                <li>Allergen &amp; Nutrition Info</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#FAF6F0]/55">
          <span>© 2026 RedBucket Kitchens. All rights reserved.</span>
          <span>Crispy. Juicy. Irresistible.</span>
        </div>
      </footer>
    </div>
  );
};
