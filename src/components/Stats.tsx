import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Star, Flame, Trophy, Award } from 'lucide-react';

interface CountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
}

function CountUp({ end, duration = 1.5, decimals = 0 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60); // assumes 60fps
    let current = 0;

    const interval = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [end, duration]);

  return <span ref={countRef}>{count.toFixed(decimals)}</span>;
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      label: 'Locally Verified Reviews',
      value: 189,
      postfix: '+',
      decimals: 0,
      icon: Trophy,
      color: 'text-pizza-red'
    },
    {
      label: 'Average Customer Rating',
      value: 4.7,
      postfix: '★',
      decimals: 1,
      icon: Star,
      color: 'text-golden-cheese'
    },
    {
      label: 'Fresh Local Ingredients',
      value: 100,
      postfix: '%',
      decimals: 0,
      icon: Award,
      color: 'text-basil-green'
    },
    {
      label: 'Blazing Oven Fire Heat',
      value: 300,
      postfix: '°C',
      decimals: 0,
      icon: Flame,
      color: 'text-burnt-orange'
    }
  ];

  return (
    <div
      ref={elementRef}
      className="py-16 bg-gradient-to-r from-rich-espresso via-warm-brown to-rich-espresso border-y border-warm-brown/40 relative overflow-hidden"
    >
      {/* Background warm particles overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-burnt-orange/5 via-transparent to-transparent opacity-90" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((s, index) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="space-y-2 p-4 rounded-2xl bg-rich-espresso/30 border border-warm-brown/20 glow-box-orange"
              >
                {/* Micro Icon badge */}
                <div className="mx-auto h-10 w-10 rounded-full bg-warm-brown flex items-center justify-center border border-burnt-orange/15 mb-2">
                  <Icon className={`h-4 w-4 ${s.color} animate-pulse`} />
                </div>

                {/* Counter value */}
                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center justify-center">
                  {isVisible ? (
                    <CountUp end={s.value} decimals={s.decimals} />
                  ) : (
                    <span>0</span>
                  )}
                  <span className={`${s.color} font-serif`}>{s.postfix}</span>
                </h3>

                {/* Mini divider */}
                <div className="h-0.5 w-8 bg-burnt-orange/30 mx-auto rounded-full" />

                {/* Subtitle label info */}
                <p className="font-poppins text-[11px] font-bold tracking-wider text-cream-white/70 uppercase">
                  {s.label}
                </p>
                <p className="font-sans text-[10px] text-cream-white/40 mt-1">
                  {index === 0 && "100% genuine G-reviews"}
                  {index === 1 && "Top rated on Swathi road"}
                  {index === 2 && "Prepared daily, no mimics"}
                  {index === 3 && "Authentic stone slabs"}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
