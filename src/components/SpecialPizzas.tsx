import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Flame, ShoppingBag, Percent } from 'lucide-react';
import { MenuItem } from '../types';

interface SpecialPizzasProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem, customization: any) => void;
}

export default function SpecialPizzas({ menuItems, onAddToCart }: SpecialPizzasProps) {
  const specials = menuItems.filter(item => item.isChefSpecial || item.isPopular).slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % specials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + specials.length) % specials.length);
  };

  const handleAddSpecials = (item: MenuItem) => {
    onAddToCart(item, {
      size: 'Medium',
      extraCheese: false,
      extraVeggies: false
    });
  };

  const currentItem = specials[activeIndex];

  return (
    <section id="specials" className="py-24 px-6 md:px-12 bg-gradient-to-b from-warm-brown to-rich-espresso relative overflow-hidden">
      {/* Dynamic fire element shapes */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-pizza-red/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-10 w-96 h-96 rounded-full bg-golden-cheese/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div className="space-y-3 text-center md:text-left">
            <span className="font-poppins text-xs font-bold tracking-widest text-pizza-red uppercase block">
              Gourmet Highlights
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Chef Recommendations & <span className="text-burnt-orange font-serif">Specials</span>
            </h2>
            <div className="h-1 w-20 bg-golden-cheese mx-auto md:mx-0 rounded-full" />
          </div>

          {/* Slider controls */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-rich-espresso/80 border border-burnt-orange/20 text-cream-white hover:text-golden-cheese hover:border-burnt-orange transition-all cursor-pointer shadow-lg"
              aria-label="Previous special"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-rich-espresso/80 border border-burnt-orange/20 text-cream-white hover:text-golden-cheese hover:border-burnt-orange transition-all cursor-pointer shadow-lg"
              aria-label="Next special"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Carousel Split Panel */}
        <AnimatePresence mode="wait">
          {currentItem && (
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-rich-espresso/40 border border-warm-brown/40 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm relative"
            >
              
              {/* Badge Overlay */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                <span className="bg-pizza-red text-white text-[10px] font-bold font-poppins px-3.5 py-1.5 rounded-full flex items-center gap-1 uppercase tracking-wide shadow-md">
                  <Flame className="h-4 w-4 fill-white" />
                  Gourmet Star
                </span>
                <span className="bg-golden-cheese text-rich-espresso text-[11px] font-bold font-poppins px-3 py-1.5 rounded-full flex items-center gap-0.5 shadow-md">
                  ⭐ 4.9 Rating
                </span>
              </div>

              {/* Left Side: 3D-feeling tilting pizza photo with hover scale */}
              <div className="lg:col-span-6 flex justify-center">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-warm-brown bg-gradient-to-tr from-burnt-orange to-warm-brown group cursor-pointer"
                >
                  <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="w-full h-full object-cover select-none rounded-full"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all" />
                </motion.div>
              </div>

              {/* Right Side: Showcase Content Elements */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <p className="font-poppins text-xs font-bold text-golden-cheese uppercase tracking-widest">
                    Hot Deal Pick of the Day
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                    {currentItem.name}
                  </h3>
                  <div className="flex gap-2 items-center">
                    <span className="text-basil-green text-xs font-semibold font-poppins">100% Wood-Fired Hearth</span>
                    <span className="text-cream-white/20">•</span>
                    <span className="text-cream-white/70 text-xs font-poppins">Vijayawada Swathi Special</span>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-base text-cream-white/70 leading-relaxed">
                  {currentItem.description}
                </p>

                {/* Characteristics and features checklist */}
                <div className="grid grid-cols-2 gap-4 pb-2">
                  <div className="bg-warm-brown/40 p-4 rounded-xl border border-warm-brown/30">
                    <p className="font-poppins text-[10px] text-cream-white/40 uppercase tracking-widest">Hearth Temp</p>
                    <p className="font-serif text-lg font-bold text-white mt-0.5">300° Celsius</p>
                  </div>
                  <div className="bg-warm-brown/40 p-4 rounded-xl border border-warm-brown/30">
                    <p className="font-poppins text-[10px] text-cream-white/40 uppercase tracking-widest">Proofing window</p>
                    <p className="font-serif text-lg font-bold text-white mt-0.5">48 Hours slow fermentation</p>
                  </div>
                </div>

                {/* Pricing & Cart Action Block */}
                <div className="pt-6 border-t border-warm-brown/40 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <span className="font-sans text-xs text-cream-white/50 block">Special Offer Price</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-serif text-3xl font-extrabold text-golden-cheese">₹{currentItem.price}</span>
                      <span className="font-sans text-xs text-cream-white/40 line-through">₹{currentItem.price + 99}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddSpecials(currentItem)}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-pizza-red to-burnt-orange hover:brightness-110 font-poppins text-sm font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    id={`btn-specials-add-${currentItem.id}`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Order This Choice</span>
                  </button>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Mini dot slider indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {specials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === i ? 'w-8 bg-burnt-orange' : 'w-2.5 bg-warm-brown hover:bg-burnt-orange/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
