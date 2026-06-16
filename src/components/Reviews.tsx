import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCode, Quote, Sparkles, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  const [activeIdx, setActiveIdx] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () => setActiveIdx((prevIdx) => (prevIdx + 1) % REVIEWS.length),
      6000
    );

    return () => {
      resetTimeout();
    };
  }, [activeIdx]);

  const handleNext = () => {
    setActiveIdx((activeIdx + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveIdx((activeIdx - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const ratingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="h-4 w-4 fill-golden-cheese text-golden-cheese" />);
      } else if (i === fullStars && hasHalf) {
        stars.push(<Star key={i} className="h-4 w-4 fill-golden-cheese text-golden-cheese opacity-85" />);
      } else {
        stars.push(<Star key={i} className="h-4 w-4 text-cream-white/20" />);
      }
    }
    return stars;
  };

  return (
    <section id="reviews" className="py-24 px-6 md:px-12 bg-rich-espresso relative overflow-hidden">
      {/* Glow shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-pizza-red/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="font-poppins text-xs font-bold tracking-widest text-pizza-red uppercase block">
            Customer Voices
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            What Our <span className="text-golden-cheese font-serif">Afficionados Say</span>
          </h2>
          <div className="h-1 w-20 bg-burnt-orange mx-auto rounded-full" />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-poppins pt-2">
            <span className="bg-warm-brown border border-burnt-orange/20 px-4 py-1.5 rounded-full text-white font-bold flex items-center gap-1.5 shadow-sm">
              ⭐ 4.7 Average Google Rating
            </span>
            <span className="bg-warm-brown border border-burnt-orange/20 px-4 py-1.5 rounded-full text-white font-bold flex items-center gap-1.5 shadow-sm">
              ❤️ 189 Verified Reviews
            </span>
          </div>
        </div>

        {/* Carousel testmionials wrapper */}
        <div className="relative">
          
          {/* Large decorative quotation mark background */}
          <div className="absolute top-[-40px] left-[-20px] text-white/5 font-serif text-[180px] pointer-events-none h-20 leading-none">
            “
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 bg-warm-brown/60 border border-warm-brown/30 rounded-3xl p-8 md:p-12 glow-box-orange backdrop-blur-sm shadow-xl"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                
                {/* Profile Avatar Frame */}
                <div className="flex-shrink-0 relative">
                  <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-burnt-orange p-1 shadow-lg bg-rich-espresso">
                    <img
                      src={REVIEWS[activeIdx].image}
                      alt={REVIEWS[activeIdx].name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-basil-green text-white text-[9px] font-bold py-0.5 px-2 rounded-full flex items-center gap-0.5 shadow">
                    <Check className="h-2.5 w-2.5 font-bold" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Testimonial texts */}
                <div className="space-y-4 flex-grow text-center md:text-left">
                  {/* Rating stars & Type badge */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    <div className="flex justify-center md:justify-start gap-1">
                      {ratingStars(REVIEWS[activeIdx].rating)}
                    </div>
                    <span className="inline-block bg-rich-espresso text-golden-cheese text-[10px] font-semibold font-poppins py-1 px-3 rounded-full uppercase tracking-wider border border-warm-brown/20 self-center md:self-auto">
                      {REVIEWS[activeIdx].orderType}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="font-sans text-base sm:text-lg italic text-cream-white/90 leading-relaxed font-light">
                    "{REVIEWS[activeIdx].comment}"
                  </p>

                  {/* Profile info footer */}
                  <div className="pt-4 border-t border-rich-espresso/50 flex flex-col sm:flex-row justify-between items-center gap-2">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-white tracking-wide">
                        {REVIEWS[activeIdx].name}
                      </h4>
                      <p className="font-sans text-xs text-cream-white/40">Loyal Customer</p>
                    </div>
                    <span className="font-sans text-xs text-cream-white/30">
                      Posted {REVIEWS[activeIdx].date}
                    </span>
                  </div>

                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Left/Right Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-[-15px] md:left-[-30px] z-20">
            <button
              onClick={handlePrev}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-rich-espresso hover:bg-warm-brown text-cream-white hover:text-golden-cheese border border-burnt-orange/20 flex items-center justify-center cursor-pointer shadow-xl"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-[-15px] md:right-[-30px] z-20">
            <button
              onClick={handleNext}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-rich-espresso hover:bg-warm-brown text-cream-white hover:text-golden-cheese border border-burnt-orange/20 flex items-center justify-center cursor-pointer shadow-xl"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Carousel indicators dots */}
        <div className="flex justify-center gap-2.5 mt-10">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIdx === idx ? 'w-8 bg-golden-cheese' : 'w-2 bg-warm-brown'
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
