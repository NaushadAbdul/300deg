import React from 'react';
import { motion } from 'motion/react';
import { Star, Flame, ArrowRight, Phone, Heart } from 'lucide-react';

interface HeroProps {
  onViewMenu: () => void;
  onOrderNow: () => void;
}

export default function Hero({ onViewMenu, onOrderNow }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 px-4 md:px-8 bg-rich-espresso"
    >
      {/* Cinematic Dark Background Layer with Wood Fired pizza focus */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-rich-espresso via-rich-espresso/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-rich-espresso via-transparent to-rich-espresso/40 z-10" />
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1542444459-db37a5da9d5f?q=80&w=1600"
          alt="Cinematic Artisan Woodfired Pizza Oven Background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Floating Animated Artisan Particles (Basil & Tomatoes) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Basil leaf floating */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [12, -8, 12],
            x: [0, 15, 0]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[20%] left-[10%] opacity-40 md:opacity-60"
        >
          <svg className="w-12 h-12 text-basil-green fill-current" viewBox="0 0 24 24">
            <path d="M12 2C8 6 4 10 4 15c0 3.3 2.7 6 6 6s6-2.7 6-6c0-5-4-9-8-13zm2 13c0 2.2-1.8 4-4 4s-4-1.8-4-4c0-2.8 2.2-5.5 4-7.5 1.8 2 4 4.7 4 7.5z" />
          </svg>
        </motion.div>

        {/* Pepperoni wheel floating */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, 360],
            x: [0, -10, 0]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-[25%] right-[12%] opacity-30 md:opacity-50"
        >
          <div className="w-14 h-14 rounded-full bg-pizza-red/90 border-2 border-dashed border-burnt-orange shadow-lg flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-pizza-red border border-red-800" />
          </div>
        </motion.div>

        {/* Golden Cheese Melt element */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[30%] right-[20%] opacity-25"
        >
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-golden-cheese to-burnt-orange blur-md" />
        </motion.div>

        {/* Oven Sparks */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-44 bg-gradient-to-t from-burnt-orange/15 to-transparent blur-2xl rounded-full" />
      </div>

      {/* Hero Core Panel Container */}
      <div className="relative z-20 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Content Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 relative">
          
          {/* Subtle Ambient Glows embedded behind hero text */}
          <div className="absolute inset-0 opacity-15 pointer-events-none -z-10">
            <div className="absolute top-1/4 left-10 w-48 h-48 bg-burnt-orange blur-[100px] rounded-full" />
            <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-pizza-red blur-[120px] rounded-full" />
          </div>

          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-basil-green/20 text-[#6A994E] border border-basil-green/10"
          >
            <span className="bg-basil-green text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Wood-Fired Authentic</span>
            <div className="flex text-golden-cheese text-xs">
              ★★★★★ <span className="text-[10px] text-cream-white/60 ml-1.5">4.7 Rating</span>
            </div>
          </motion.div>

          {/* Display Heading matching the "Sophisticated Dark" signature style */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[84px] font-serif leading-[0.95] md:leading-[0.9] font-bold text-white tracking-tight mb-4 italic"
          >
            Authentic Pizza <br />
            <span className="text-burnt-orange not-italic">Crafted to</span> <br />
            Perfection.
          </motion.h1>

          {/* Subheading in soft italics and thin font-light */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-base sm:text-lg opacity-80 max-w-md leading-relaxed font-light italic mb-8"
          >
            Experience fresh ingredients, handmade dough, and authentic wood-fired flavors at the heart of Bhavanipuram, Vijayawada.
          </motion.p>

          {/* Interactive Social Display */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1"
          >
            <div className="flex items-center gap-2 pr-6 border-r border-white/10">
              <span className="text-golden-cheese font-serif text-3xl font-bold">189+</span>
              <span className="text-[10px] uppercase tracking-widest opacity-60">Happy Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-golden-cheese font-serif text-3xl font-bold">300°</span>
              <span className="text-[10px] uppercase tracking-widest opacity-60 font-semibold">Perfect Fire</span>
            </div>
          </motion.div>

          {/* Action CTAs in Sophisticated Theme style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
          >
            <button
              onClick={onOrderNow}
              className="px-8 py-4 bg-cream-white text-rich-espresso hover:bg-cream-white/90 rounded-md font-bold uppercase text-xs tracking-tighter shadow-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 font-sans"
              id="hero-order-now-btn"
            >
              <span>Explore The Menu</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>

            <button
              onClick={onViewMenu}
              className="px-8 py-4 border border-cream-white/30 hover:border-cream-white text-cream-white hover:bg-white/5 rounded-md font-bold uppercase text-xs tracking-tighter transition-colors cursor-pointer font-sans"
              id="hero-view-menu-btn"
            >
              <span>Book a Table</span>
            </button>

            <a
              href="tel:+919494763686"
              className="px-8 py-4 border border-cream-white/10 hover:border-cream-white/30 hover:bg-white/5 text-white rounded-md font-bold uppercase text-xs tracking-tighter transition-colors flex items-center justify-center gap-2 font-sans"
              id="hero-call-now-btn"
            >
              <Phone className="h-3.5 w-3.5 text-burnt-orange" />
              <span>Call Now</span>
            </a>
          </motion.div>

        </div>

        {/* Right Side: Hero Visual Element 3D Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, duration: 1, type: 'spring' }}
            className="relative w-80 h-80 sm:w-96 sm:h-96"
          >
            {/* Glowing Aura Ring */}
            <div className="absolute inset-4 rounded-full border border-burnt-orange/30 animate-spin-slow bg-gradient-to-tr from-pizza-red/10 to-transparent blur-sm" />
            <div className="absolute -inset-2 rounded-full border-2 border-dashed border-golden-cheese/25 animate-reverse-spin" />

            {/* Main Interactive Pizza Disc */}
            <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl shadow-black/80 border-4 border-warm-brown bg-rich-espresso group cursor-pointer overflow-hidden p-1">
              <motion.img
                animate={{ rotate: 360 }}
                transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000"
                alt="Fired Stone Pizza Wheel"
                className="w-full h-full object-cover rounded-full select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Absolute badge floating over the pizza wheel */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-2 bg-gradient-to-br from-warm-brown to-rich-espresso border border-burnt-orange/40 text-cream-white px-4 py-3 rounded-2xl shadow-xl max-w-[170px]"
            >
              <p className="font-serif text-xs font-bold leading-tight">Authentic Wood-Fired Crust</p>
              <p className="font-sans text-[10px] text-cream-white/60 mt-0.5">Stretched by hand and baked in 90 seconds!</p>
            </motion.div>

            {/* Fresh Basil Floating Overlay over the Pizza */}
            <motion.div
              animate={{ rotate: [0, -360], scale: [1, 1.05, 1] }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-3 -right-2 bg-basil-green text-white text-[11px] font-poppins font-bold uppercase tracking-wider py-1.5 px-3 rounded-full shadow-lg flex items-center gap-1 bg-gradient-to-r from-basil-green to-emerald-700"
            >
              <Flame className="h-3 w-3 fill-current text-white animate-pulse" />
              <span>100% Chef Special</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
