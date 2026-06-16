import React from 'react';
import { Flame, Star, Phone, MapPin, Instagram, Facebook, MessageCircle, ChevronUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Home Base', href: '#home' },
    { label: 'Our Story', href: '#about' },
    { label: 'Stone Oven Menu', href: '#menu' },
    { label: 'Daily Specials', href: '#specials' },
    { label: 'Why Customers Love Us', href: '#why-us' },
    { label: 'Gallery Moments', href: '#gallery' },
    { label: 'Real Reviews', href: '#reviews' },
    { label: 'Location & Map', href: '#contact' }
  ];

  return (
    <footer className="bg-[#2A2118] border-t border-white/5 pt-16 pb-12 px-6 md:px-12 relative overflow-hidden text-[#FFF8E7]/75">
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Top Highlight Stats Row matching Sophisticated Dark specification */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5 text-center md:text-left">
          <div>
            <span className="text-[#FFB703] font-serif text-3xl font-bold">⭐ 4.7 / 5</span>
            <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1">Average Google Rating</p>
          </div>
          <div>
            <span className="text-[#FFB703] font-serif text-3xl font-bold">❤️ 189+</span>
            <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1">Verified Local Reviews</p>
          </div>
          <div>
            <span className="text-[#FFB703] font-serif text-3xl font-bold">300°C</span>
            <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1">Authentic Stone Fire</p>
          </div>
        </div>

        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Col 1: Pizzeria Brand block */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#home" className="flex items-center gap-3 group max-w-max">
              <span className="w-10 h-10 bg-pizza-red rounded-full flex items-center justify-center font-serif text-xl font-bold italic text-white shadow-[0_0_15px_rgba(214,40,40,0.5)]">
                300
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-bold tracking-tight text-white uppercase group-hover:text-golden-cheese transition-colors">
                  Degrees
                </span>
                <span className="font-poppins text-[9px] tracking-widest text-[#FFB703] uppercase font-semibold">
                  AUTHENTIC PIZZERIA
                </span>
              </div>
            </a>

            <p className="font-sans text-xs sm:text-sm text-cream-white/60 leading-relaxed max-w-sm">
              We bring the heat of Naples to Vijayawada Swathi Theatre road. High-end, certified hand-stretched dough proofed for 48 hours and fired at exactly 300° Celsius.
            </p>

            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-warm-brown/80 border border-warm-brown text-white hover:text-burnt-orange flex items-center justify-center transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>

              {/* Facebook */}
              <a
                href={BUSINESS_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-warm-brown/80 border border-warm-brown text-white hover:text-burnt-orange flex items-center justify-center transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>

              {/* WhatsApp direct */}
              <a
                href={BUSINESS_INFO.socials.whatsapp1}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-warm-brown/80 border border-warm-brown text-white hover:text-burnt-orange flex items-center justify-center transition-colors"
                aria-label="Connect via WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-poppins text-xs uppercase font-bold text-white tracking-widest">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-xs text-cream-white/70 hover:text-burnt-orange transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Quick Coordinates Summary */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-poppins text-xs uppercase font-bold text-white tracking-widest">
              Vijayawada Kitchen
            </h4>
            <div className="space-y-3.5">
              <div className="flex gap-2.5 items-start">
                <MapPin className="h-4 w-4 text-pizza-red flex-shrink-0 mt-0.5" />
                <p className="font-sans text-[11px] text-cream-white/60 leading-normal">
                  1st Floor, 75-8-5, Swathi Theatre Road, <br />
                  Opposite DBS Bank, Bhavanipuram, Vijayawada, AP
                </p>
              </div>

              <div className="flex gap-2.5 items-center">
                <Phone className="h-4 w-4 text-burnt-orange flex-shrink-0" />
                <div className="font-sans text-xs text-cream-white/70 space-x-2">
                  <a href="tel:+919494763686" className="hover:text-white">+91 9494763686</a>
                  <span>/</span>
                  <a href="tel:+919550788755" className="hover:text-white">+91 9550788755</a>
                </div>
              </div>
            </div>

            {/* Glowing review badge */}
            <div className="p-3 bg-[#1A1A1A] rounded-xl border border-white/5 flex items-center gap-2.5">
              <span className="flex text-golden-cheese text-sm">★</span>
              <p className="font-poppins text-[10px] text-cream-white/50 leading-tight">
                ⭐ <strong className="text-white">4.7 / 5 rating</strong> on Google maps with over 189 genuine local user reviews.
              </p>
            </div>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-px bg-white/5" />

        {/* Bottom copyright alignment row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream-white/40 text-center sm:text-left">
            &copy; {currentYear} 300 Degrees Authentic Pizzeria. All rights reserved. <br className="sm:hidden" />
            <span className="font-serif">Artisinally prepared for food lovers in Bhavanipuram, Vijayawada.</span>
          </p>

          <button
            onClick={onScrollToTop}
            className="flex items-center gap-1 py-1.5 px-3 rounded-lg bg-warm-brown hover:bg-burnt-orange text-white text-xs font-semibold font-poppins transition-all cursor-pointer border border-warm-brown/50"
            aria-label="Scroll to top of pizzeria page"
          >
            <span>Scroll to Top</span>
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
