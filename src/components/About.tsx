import React from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Coffee, Heart, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: 'Authentic stone fire recipe', desc: 'Crafted with centuries-old Italian Neapolitan rules at 300°C.' },
    { title: '48-Hour hand stretched dough', desc: 'Slow proofed for a light, digestible, wonderfully bubbly crust.' },
    { title: 'Fresh handpicked ingredients', desc: 'Sourced fresh and prepared in-house daily for absolute crispiness.' },
    { title: 'Premium dairy cheese pulls', desc: 'Pure milk-fat buffalo mozzarella and gourmet cheddar blends.' },
    { title: 'Cozy and social cafe vibe', desc: 'A perfect ambient haven with Edison bulbs, dates, and warm families.' },
    { title: 'Family-friendly atmosphere', desc: 'Enjoy wonderful memories with spacious seating and kid-friendly sides.' }
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-gradient-to-b from-rich-espresso to-warm-brown overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Story Contents */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="font-poppins text-xs font-bold tracking-widest text-[#FFB703] uppercase block">
                Our Heritage Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[0.95] tracking-tight italic">
                Authentic Fire. <br />
                <span className="text-burnt-orange not-italic">Artisanal</span> Craftsmanship.
              </h2>
              <div className="h-1 w-20 bg-pizza-red rounded-full mt-2" />
            </div>

            <p className="font-sans text-sm sm:text-base text-cream-white/70 leading-relaxed font-light italic">
              At <strong className="text-white">300 Degrees Authentic Pizzeria</strong>, we believe making pizza is a sacred high art. 
              Our magic starts with our dedicated 48-hour slow proofing of hand-stretched dough. Our namesake 300° Celsius stone hearth oven then fires up 
              each pizza in minutes, locking in intense authentic flavor, char, and bubbling cheese perfection.
            </p>

            <p className="font-sans text-sm sm:text-base text-cream-white/70 leading-relaxed font-light italic">
              Located at Swathi Theatre Road, Vijayawada, we blend a high premium Italian pizzeria standard with a cozy, comfortable urban cafe ambience. 
              We are a dedicated space for those who appreciate premium quality gourmet food, premium coffee beans, and warm family-friendly moments.
            </p>

            {/* Grid of Key Features & Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((h, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="p-4 rounded-xl bg-[#2A2118] border border-white/5 flex gap-3 shadow-2xl hover:border-golden-cheese/20 transition-all cursor-default"
                >
                  <span className="flex-shrink-0 text-basil-green mt-0.5">
                    <CheckCircle2 className="h-5 w-5 fill-basil-green/10 text-basil-green" />
                  </span>
                  <div>
                    <h4 className="font-serif text-xs font-bold text-white tracking-wide italic">{h.title}</h4>
                    <p className="font-sans text-[11px] text-cream-white/60 mt-0.5 leading-normal">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Visual Montage & Glassmorphism Badge */}
          <div className="relative">
            {/* Visual background decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pizza-red/10 blur-3xl pointer-events-none" />

            {/* Main Visual Image Frame */}
            <div className="relative z-10 grid grid-cols-12 gap-4 items-center">
              
              {/* Back Image (Large) */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="col-span-8 rounded-2xl overflow-hidden shadow-2xl border-4 border-rich-espresso glow-box-orange"
              >
                <img
                  src="https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=800"
                  alt="Dough prep"
                  className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>

              {/* Front Image (Overlay) */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="col-span-6 -mt-20 ml-auto mr-[-20px] rounded-2xl overflow-hidden shadow-2xl border-4 border-rich-espresso relative z-20 glow-box-red"
              >
                <img
                  src="https://images.unsplash.com/photo-1542444459-db37a5da9d5f?q=80&w=600"
                  alt="Oven firing"
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>

            {/* Glowing floating callout card */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-8 -left-6 z-30 bg-[#2A2118] border border-white/10 rounded-2xl p-5 shadow-2xl max-w-[240px] backdrop-blur-lg glow-box-orange"
            >
              <div className="flex items-center gap-2 mb-2">
                <Coffee className="h-5 w-5 text-burnt-orange animate-pulse" />
                <span className="font-poppins text-xs font-bold text-white uppercase tracking-wider">Premium Dining</span>
              </div>
              <p className="font-serif text-sm font-bold text-cream-white leading-snug italic">
                "Where artisan pizza meets your favorite warm cafe"
              </p>
              <p className="font-sans text-[11px] text-cream-white/50 mt-1">
                Serving Vijayawada with absolute fresh pride, no compromised ingredients.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
