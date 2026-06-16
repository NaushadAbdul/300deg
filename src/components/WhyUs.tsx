import React from 'react';
import { motion } from 'motion/react';
import { Flame, Star, ChefHat, Sparkles, Heart, Zap, ShieldAlert, Check } from 'lucide-react';

export default function WhyUs() {
  const cards = [
    {
      title: 'Authentic 300° Recipes',
      description: 'Centuries-old stone fire cooking methodologies. No compromise, zero speed shortcuts, pure Neapolitan heart.',
      icon: ChefHat,
      color: 'text-pizza-red',
      borderColor: 'hover:border-pizza-red/40',
      glow: 'rgba(214, 40, 40, 0.15)'
    },
    {
      title: 'Fresh Garden Ingredients',
      description: 'Juicy local San Marzano-style field tomatoes, handpicked sweet garden basil, and organic cold pressed oils.',
      icon: Sparkles,
      color: 'text-basil-green',
      borderColor: 'hover:border-basil-green/40',
      glow: 'rgba(106, 153, 78, 0.15)'
    },
    {
      title: 'Handmade Slow Dough',
      description: 'Naturally leavened 48-hour dough stretching. Hand stretched to order for a delightfully elastic charred thin crust.',
      icon: Flame,
      color: 'text-burnt-orange',
      borderColor: 'hover:border-burnt-orange/40',
      glow: 'rgba(247, 127, 0, 0.15)'
    },
    {
      title: 'Premium Milk Buffalo Cheese',
      description: 'Authentic moist milk fat pearls that melt into bubbling creamy grids rather than low-end block milk powder mimics.',
      icon: Star,
      color: 'text-golden-cheese',
      borderColor: 'hover:border-golden-cheese/40',
      glow: 'rgba(255, 183, 3, 0.15)'
    },
    {
      title: 'Cozy Warm Candlelit Ambient',
      description: 'Elegant rustic brick walls, soft Edison bulb glow, and soothing indie music tracks. Great for romantic dates & families.',
      icon: Heart,
      color: 'text-pink-500',
      borderColor: 'hover:border-pink-500/40',
      glow: 'rgba(236, 72, 153, 0.15)'
    },
    {
      title: 'Honest Fast Warm Service',
      description: 'Pizzas cooked in exactly 90-120 seconds in our blazing stone hearth, delivering sizzling hot tables inside minutes.',
      icon: Zap,
      color: 'text-amber-500',
      borderColor: 'hover:border-amber-500/40',
      glow: 'rgba(245, 158, 11, 0.15)'
    }
  ];

  return (
    <section id="why-us" className="py-24 px-6 md:px-12 bg-rich-espresso relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-poppins text-xs font-bold tracking-widest text-golden-cheese uppercase">
            Artisan Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Why Customers Love <br />
            Our <span className="text-pizza-red font-serif">Pizza Experience</span>
          </h2>
          <div className="h-1 w-20 bg-pizza-red mx-auto rounded-full" />
          <p className="font-sans text-sm text-cream-white/70">
            We hold ourselves to a rigorous gourmet standards rule. Every crust, sauce swirl, and bubbling slice represents our dedication to culinary perfection.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((c, index) => {
            const IconComponent = c.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 10px 30px ${c.glow}`
                }}
                className={`p-8 rounded-2xl bg-warm-brown/40 border border-warm-brown/30 ${c.borderColor} transition-all cursor-default relative overflow-hidden group`}
              >
                {/* Visual subtle corner gradient */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/[0.02] to-transparent rounded-bl-full" />

                {/* Animated colored icon box */}
                <div className="h-14 w-14 rounded-2xl bg-rich-espresso/80 border border-warm-brown/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className={`h-6 w-6 ${c.color} group-hover:animate-pulse`} />
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-golden-cheese transition-colors">
                  {c.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm text-cream-white/60 leading-relaxed">
                  {c.description}
                </p>

                {/* Premium checklist highlights at card footer */}
                <div className="flex items-center gap-1.5 mt-5 opacity-60 group-hover:opacity-100 transition-opacity">
                  <span className="h-4 w-4 rounded-full bg-basil-green/20 text-basil-green flex items-center justify-center text-[10px]">
                    <Check className="h-2.5 w-2.5 font-bold" />
                  </span>
                  <span className="font-poppins text-[10px] text-cream-white/80 font-bold tracking-wider uppercase">
                    300° Certified Quality
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
