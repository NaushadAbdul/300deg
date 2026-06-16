import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Send, MessageSquare, Bell, Clock, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Contact() {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubject, setFormSubject] = useState('Feedback / Question');
  const [isCopied, setIsCopied] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    // Simulate sending contact inquiry
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormName('');
      setFormPhone('');
      setFormMessage('');
    }, 4000);
  };

  const speakToWhatsApp = () => {
    const text = encodeURIComponent(`Hello 300 Degrees Pizzeria! I am visiting your website and would like to ask a question.\nName: ${formName || 'Guest'}\nPhone: ${formPhone || 'N/A'}\nMessage: ${formMessage || 'Hello!'}`);
    window.open(`${BUSINESS_INFO.socials.whatsapp1}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-gradient-to-b from-warm-brown to-rich-espresso relative overflow-hidden">
      <div className="absolute top-1/2 right-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-burnt-orange/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-poppins text-xs font-bold tracking-widest text-pizza-red uppercase block">
            Visit & Connect
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Get In <span className="text-golden-cheese font-serif">Touch With Us</span>
          </h2>
          <div className="h-1 w-20 bg-pizza-red mx-auto rounded-full" />
          <p className="font-sans text-sm text-cream-white/70">
            Have a party booking request, customized food craving, or feedback? Reach out directly. Our teams are always delighted to assist.
          </p>
        </div>

        {/* Contact Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Coordinates details summary */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-rich-espresso/60 border border-warm-brown/30 rounded-3xl p-8 space-y-6 glow-box-orange">
              <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                Restaurant Coordinates
              </h3>

              <div className="h-px bg-warm-brown/50" />

              {/* Detail 1: Place location */}
              <div className="flex gap-4 items-start">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pizza-red/10 border border-pizza-red/20 text-pizza-red flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="space-y-2">
                  <p className="font-poppins text-xs font-bold text-golden-cheese uppercase tracking-wider">
                    Our Location
                  </p>
                  <p className="font-sans text-sm text-cream-white/80 leading-relaxed">
                    1st Floor, 75-8-5, Swathi Theatre Road, <br />
                    Opposite DBS Bank, Bhavanipuram, <br />
                    Housing Board Colony, Vijayawada, <br />
                    Andhra Pradesh 520012
                  </p>

                  <button
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 font-poppins text-[10px] font-bold text-burnt-orange hover:text-white uppercase tracking-wider cursor-pointer pt-1"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-basil-green" />
                        <span className="text-basil-green">Copied Address!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Address text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Detail 2: Hotline dial */}
              <div className="flex gap-4 items-start">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-burnt-orange/10 border border-burnt-orange/20 text-burnt-orange flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="font-poppins text-xs font-bold text-golden-cheese uppercase tracking-wider">
                    Phone Numbers
                  </p>
                  <div className="space-y-1">
                    <a
                      href="tel:+919494763686"
                      className="font-sans text-sm font-semibold text-white hover:text-burnt-orange block transition-colors"
                    >
                      +91 94947 63686
                    </a>
                    <a
                      href="tel:+919550788755"
                      className="font-sans text-sm font-semibold text-white hover:text-burnt-orange block transition-colors"
                    >
                      +91 95507 88755
                    </a>
                  </div>
                  <p className="font-sans text-[10px] text-cream-white/40 mt-1">Tap numbers directly to make a voice call</p>
                </div>
              </div>

              {/* Detail 3: Working hours */}
              <div className="flex gap-4 items-start">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-basil-green/10 border border-basil-green/20 text-basil-green flex-shrink-0">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-poppins text-xs font-bold text-golden-cheese uppercase tracking-wider">
                    Our Firing Hours
                  </p>
                  <p className="font-sans text-sm text-cream-white/85">
                    Open Daily: 11:00 AM - 11:00 PM <br />
                    <span className="text-[10px] text-basil-green font-semibold">Ready to take hot takeaways & deliveries</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Instant WhatsApp triggers block */}
            <div className="bg-warm-brown/40 border border-warm-brown/15 rounded-3xl p-8 space-y-4 text-center">
              <h4 className="font-serif text-lg font-bold text-white">Need Pizza Instantly?</h4>
              <p className="font-sans text-xs text-cream-white/60">Connect on WhatsApp for real-time delivery orders, menu advice, or coordinates share!</p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.socials.whatsapp1}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-600/20 font-poppins text-xs font-bold transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Line 1</span>
                </a>
                <a
                  href={BUSINESS_INFO.socials.whatsapp2}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-600/20 font-poppins text-xs font-bold transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Line 2</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form + Google Maps embedded preview inline */}
          <div className="lg:col-span-7 space-y-8">
            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-warm-brown/40 h-80 shadow-2xl relative">
              <iframe
                title="300 Degrees Authentic Pizzeria Google Map Swathi Theatre Road Opp DBS Bank Vijayawada"
                src="https://maps.google.com/maps?q=300%20Degrees%20Authentic%20Pizzeria%20Swathi%20Theatre%20Opposite%20DBS%20Bank%20Bhavanipuram%20Vijayawada&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 filter grayscale invert contrast-110 opacity-75 hover:opacity-100 transition-opacity"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* In-app contact query Form */}
            <div className="bg-rich-espresso/60 border border-warm-brown/30 rounded-3xl p-8 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                Send Direct Message
              </h3>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Field: Name */}
                  <div className="space-y-1.5">
                    <label className="block font-poppins text-[10px] uppercase font-bold text-cream-white/70 tracking-wider">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-rich-espresso border border-warm-brown text-cream-white text-sm font-sans focus:outline-none focus:border-burnt-orange focus:ring-1 focus:ring-burnt-orange transition-all"
                    />
                  </div>

                  {/* Field: Phone */}
                  <div className="space-y-1.5">
                    <label className="block font-poppins text-[10px] uppercase font-bold text-cream-white/70 tracking-wider">
                      Your Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 90000 00000"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-rich-espresso border border-warm-brown text-cream-white text-sm font-sans focus:outline-none focus:border-burnt-orange focus:ring-1 focus:ring-burnt-orange transition-all"
                    />
                  </div>
                </div>

                {/* Field: Subject */}
                <div className="space-y-1.5">
                  <label className="block font-poppins text-[10px] uppercase font-bold text-cream-white/70 tracking-wider">
                    Subject / Concern
                  </label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-rich-espresso border border-warm-brown text-cream-white text-sm font-sans focus:outline-none focus:border-burnt-orange transition-all"
                  >
                    <option value="Feedback">Just giving feedback</option>
                    <option value="Query">Artisan Menu / Ingredient Inquiry</option>
                    <option value="Booking">Party / Group Table Reservation</option>
                    <option value="Other">Other important concern</option>
                  </select>
                </div>

                {/* Field: Message */}
                <div className="space-y-1.5">
                  <label className="block font-poppins text-[10px] uppercase font-bold text-cream-white/70 tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you have in mind..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-rich-espresso border border-warm-brown text-cream-white text-sm font-sans focus:outline-none focus:border-burnt-orange focus:ring-1 focus:ring-burnt-orange transition-all h-24 max-h-36"
                  />
                </div>

                {/* Feedback success banners */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-4 rounded-xl bg-basil-green/10 border border-basil-green/30 text-basil-green flex items-center gap-2.5"
                    >
                      <Bell className="h-4 w-4 animate-bounce" />
                      <div className="text-xs">
                        <strong className="font-bold">Thank you, message simulated successfully!</strong> <br />
                        Our Swathi Theatre team will consult and reach back soon.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit row */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-grow py-3 px-6 rounded-xl bg-gradient-to-r from-pizza-red to-burnt-orange hover:brightness-110 text-white font-poppins text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Query Online</span>
                  </button>

                  <button
                    type="button"
                    onClick={speakToWhatsApp}
                    className="py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-poppins text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Send details via WhatsApp</span>
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
