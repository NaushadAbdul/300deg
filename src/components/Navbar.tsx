import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone, Star, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  activeSection: string;
}

export default function Navbar({ cart, onOpenCart, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Specials', href: '#specials' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 px-6 md:px-10 mt-2 mx-auto max-w-7xl rounded-full border border-white/5 bg-rich-espresso/80 backdrop-blur-md shadow-2xl glow-box-orange'
            : 'h-20 w-full flex items-center justify-between px-6 md:px-10 border-b border-white/5 bg-rich-espresso/80 backdrop-blur-md'
        }`}
        id="app-navbar"
      >
        <div className="flex items-center justify-between w-full">
          {/* Logo Brand matching Sophisticated Dark Theme */}
          <a href="#home" className="flex items-center gap-3 group">
            <span className="w-10 h-10 bg-pizza-red rounded-full flex items-center justify-center font-serif text-xl font-bold italic text-white shadow-[0_0_15px_rgba(214,40,40,0.5)] group-hover:scale-105 transition-transform">
              300
            </span>
            <div className="leading-tight flex flex-col">
              <h1 className="text-lg font-serif font-bold tracking-tight uppercase text-white group-hover:text-[#FFB703] transition-colors">Degrees</h1>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#FFF8E7]/60 font-semibold font-sans">Authentic Pizzeria</p>
            </div>
          </a>

          {/* Desktop Links (Sophisticated navigation items arrangement) */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-semibold uppercase tracking-widest">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`transition-opacity transition-colors relative py-1 ${
                  activeSection === item.href.slice(1)
                    ? 'text-golden-cheese'
                    : 'text-cream-white/60 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.href.slice(1) && (
                  <motion.span
                    layoutId="navbar-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-golden-cheese rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Cart, Call CTAs and Burger toggle */}
          <div className="flex items-center gap-3 md:gap-4_5">
            {/* Call button */}
            <a
              href="tel:+919494763686"
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-burnt-orange/40 hover:border-burnt-orange hover:bg-burnt-orange/10 font-poppins text-xs font-semibold text-cream-white transition-all"
              id="navbar-call-button"
            >
              <Phone className="h-3.5 w-3.5 text-burnt-orange" />
              <span>+91 94947 63686</span>
            </a>

            {/* Shopping Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-warm-brown hover:bg-pizza-red/20 border border-burnt-orange/20 text-cream-white hover:text-golden-cheese transition-all cursor-pointer shadow-inner"
              aria-label="Toggle Cart Drawer"
              id="navbar-cart-trigger"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCartItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={totalCartItems}
                  className="absolute -top-1.5 -right-1.5 h-5 min-w-[20px] px-1 flex items-center justify-center rounded-full bg-pizza-red border border-rich-espresso font-poppins text-[10px] font-bold text-white shadow-lg animate-bounce"
                >
                  {totalCartItems}
                </motion.span>
              )}
            </button>

            {/* Red Theme Button: Order Now */}
            <button
              onClick={onOpenCart}
              className="bg-[#D62828] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-lg active:scale-95 hover:brightness-110 transition-all cursor-pointer hidden md:block"
            >
              Order Now
            </button>

            {/* Mobile Burger Menu Icon */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 rounded-full bg-warm-brown/80 border border-warm-brown/30 text-cream-white hover:text-burnt-orange transition-all cursor-pointer"
              aria-label="Toggle Mobile Menu"
              id="navbar-mobile-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/90 backdrop-blur-sm lg:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm z-50 bg-warm-brown border-l border-burnt-orange/10 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-rich-espresso/50">
                  <div className="flex flex-col">
                    <span className="font-serif text-lg font-bold text-white tracking-wide">
                      300° DEGREES
                    </span>
                    <span className="text-[10px] text-golden-cheese uppercase tracking-wider font-semibold font-poppins">
                      AUTHENTIC PIZZERIA
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full bg-rich-espresso text-cream-white/80 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-5">
                  {menuItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-poppins text-lg font-medium tracking-wide transition-all ${
                        activeSection === item.href.slice(1)
                          ? 'text-burnt-orange py-1 px-3 bg-rich-espresso/50 rounded-lg border-l-4 border-pizza-red'
                          : 'text-cream-white hover:text-burnt-orange px-3'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom Drawer CTA Details */}
              <div className="pt-6 border-t border-rich-espresso/50 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pizza-red/10 text-pizza-red">
                    <Star className="h-4 w-4 fill-golden-cheese text-golden-cheese" />
                  </span>
                  <div>
                    <p className="font-poppins text-xs text-cream-white/60">Top Rated Artisan Pizzeria</p>
                    <p className="font-serif text-sm font-bold text-cream White">⭐ 4.7 (189+ Reviews)</p>
                  </div>
                </div>

                <a
                  href="tel:+919494763686"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-pizza-red to-burnt-orange font-poppins text-sm font-semibold text-white shadow-lg"
                >
                  <Phone className="h-4 w-4" />
                  Call Now to Order
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
