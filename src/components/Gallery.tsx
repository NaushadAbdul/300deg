import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Eye, Grid } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'pizza', label: 'Artisan Pizzas' },
    { id: 'interior', label: 'Cafe Ambience' },
    { id: 'ingredients', label: 'Fresh Prep' },
    { id: 'dining', label: 'Customer Moments' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 px-4 md:px-8 bg-gradient-to-b from-rich-espresso to-warm-brown relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Gallery Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-poppins text-xs font-bold tracking-widest text-pizza-red uppercase">
            Visual Craft
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Our Gallery & <span className="text-golden-cheese font-serif">Dining Moments</span>
          </h2>
          <div className="h-1 w-20 bg-burnt-orange mx-auto rounded-full" />
          <p className="font-sans text-sm text-cream-white/70">
            A sneak-peek into our wood-fired pizza kitchen, premium single-origin coffee brewing, warm custom light decorations, and memorable celebrations.
          </p>
        </div>

        {/* Gallery Filter buttons */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4 max-w-full no-scrollbar">
          <div className="flex items-center gap-2 bg-rich-espresso/50 border border-warm-brown/30 p-1.5 rounded-full">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`py-2 px-4 rounded-full font-poppins text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-burnt-orange text-white font-bold shadow-md'
                    : 'text-cream-white/60 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry/Grid photos cards */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(item)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-rich-espresso border border-warm-brown/30 shadow-lg hover:shadow-2xl cursor-pointer"
                id={`gallery-item-${item.id}`}
              >
                {/* Photo frame */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Black Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6" />

                {/* Content over hover */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[9px] font-poppins font-bold bg-pizza-red text-white py-1 px-2.5 rounded-md uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 space-y-1.5">
                    <h4 className="font-serif text-lg font-bold text-white tracking-wide">
                      {item.title}
                    </h4>
                    {item.description && (
                      <p className="font-sans text-[11px] text-cream-white/75 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center gap-1.5 text-golden-cheese text-xs font-semibold pt-1">
                      <Eye className="h-3.5 w-3.5" />
                      <span className="font-poppins text-[10px]">Click to view full photo</span>
                    </div>
                  </div>
                </div>

                {/* Zoom badge overlay button */}
                <div className="absolute top-4 right-4 bg-rich-espresso/80 border border-white/10 text-white h-9 w-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox popup Modal Frame */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.95 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex flex-col justify-between items-center p-4 md:p-8"
              >
                {/* Top close menu */}
                <div className="w-full flex justify-between items-center max-w-5xl text-white">
                  <div className="flex flex-col">
                    <p className="font-serif text-lg font-bold">300° Showcase</p>
                    <p className="font-sans text-xs text-cream-white/40">
                      Photo {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                    </p>
                  </div>
                  <button
                    onClick={closeLightbox}
                    className="p-3 rounded-full bg-warm-brown/80 text-white hover:bg-pizza-red flex items-center justify-center cursor-pointer border border-white/10"
                    aria-label="Close Lightbox"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Centered Image with slider arrows */}
                <div className="relative w-full max-w-4xl flex items-center justify-center py-4 flex-grow">
                  {/* Left arrow slider */}
                  <button
                    onClick={prevPhoto}
                    className="absolute left-2 md:left-4 z-20 p-3 rounded-full bg-warm-brown/80 border border-white/10 text-white hover:text-golden-cheese cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <motion.div
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="max-h-[60vh] md:max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden border border-warm-brown/50 bg-rich-espresso shadow-2xl relative"
                  >
                    <img
                      src={GALLERY_ITEMS[lightboxIndex].image}
                      alt={GALLERY_ITEMS[lightboxIndex].title}
                      className="max-w-full max-h-[60vh] md:max-h-[70vh] object-contain rounded-xl select-none"
                    />
                  </motion.div>

                  {/* Right arrow slider */}
                  <button
                    onClick={nextPhoto}
                    className="absolute right-2 md:right-4 z-20 p-3 rounded-full bg-warm-brown/80 border border-white/10 text-white hover:text-golden-cheese cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                {/* Bottom text explanation bar */}
                <div className="w-full text-center max-w-2xl bg-warm-brown/40 border border-white/[0.05] p-5 rounded-2xl backdrop-blur-2xl text-cream-white space-y-1">
                  <span className="text-[9px] font-poppins font-bold bg-burnt-orange text-white py-0.5 px-2 rounded uppercase tracking-wider">
                    {GALLERY_ITEMS[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white mt-1">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </h3>
                  {GALLERY_ITEMS[lightboxIndex].description && (
                    <p className="font-sans text-xs text-cream-white/70 max-w-xl mx-auto">
                      {GALLERY_ITEMS[lightboxIndex].description}
                    </p>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
