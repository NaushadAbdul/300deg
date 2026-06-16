import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowUp, X, ShoppingCart, MessageSquare, Trash2, Check, Send, Sparkles, AlertCircle, Phone, Flame } from 'lucide-react';

// Data and Type imports
import { MenuItem, CartItem } from './types';
import { MENU_ITEMS, BUSINESS_INFO } from './data';

// Components imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import SpecialPizzas from './components/SpecialPizzas';
import WhyUs from './components/WhyUs';
import Stats from './components/Stats';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);

  // checkout Form Legacy States (preserved for backwards-compatibility hooks)
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custMethod, setCustMethod] = useState<'Dine-In' | 'Takeaway' | 'Delivery'>('Dine-In');
  const [custNotes, setCustNotes] = useState('');
  const [isOrderingSimulated, setIsOrderingSimulated] = useState(false);

  // Modern Checkout & Status Tracking States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<any | null>(null);

  // Load persistent active live tracking order from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('300pizzeria_activeOrder');
    if (saved) {
      try {
        setActiveOrder(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse cached order state:', err);
      }
    }
  }, []);

  const handleOrderPlaced = (order: any) => {
    setActiveOrder(order);
    localStorage.setItem('300pizzeria_activeOrder', JSON.stringify(order));
    setCart([]); // Reset Cart
    setIsCartOpen(false); // Close Cart Drawer
    setIsCheckoutOpen(false); // Close Portal

    // Scroll cleanly down to our live stone-oven baking progress trackers
    setTimeout(() => {
      const liveTrackerSec = document.getElementById('tracking-desk-anchor');
      if (liveTrackerSec) {
        liveTrackerSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 450);
  };

  const handleUpdateOrderStatus = (status: any) => {
    if (activeOrder) {
      const updated = { ...activeOrder, status };
      
      // Assign fake delivery marshal details if status shifts to "ready" or "completed" and method is "Delivery"
      if (status === 'ready' && activeOrder.method === 'Delivery' && !activeOrder.driverName) {
        updated.driverName = 'Sai Teja (Vijayawada Marshall)';
        updated.driverPhone = '+919494763686';
      }
      
      setActiveOrder(updated);
      localStorage.setItem('300pizzeria_activeOrder', JSON.stringify(updated));
    }
  };

  const handleClearActiveOrder = () => {
    setActiveOrder(null);
    localStorage.removeItem('300pizzeria_activeOrder');
  };

  // Dismiss Loading screen after 1.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPreloaderActive(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Monitor Scroll Activities
  useEffect(() => {
    const handleScroll = () => {
      // Show/Hide back to top
      setShowScrollTop(window.scrollY > 400);

      // Section Highlight Spy logic
      const sections = ['home', 'about', 'menu', 'specials', 'why-us', 'gallery', 'reviews', 'contact'];
      const scrollPos = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add Item to active Order Tray logic
  const handleAddToCart = (
    item: MenuItem,
    customization: { size: 'Regular' | 'Medium' | 'Large'; extraCheese: boolean; extraVeggies: boolean }
  ) => {
    setCart((prevCart) => {
      // Check if item with exact same customization already exists
      const existingIdx = prevCart.findIndex(
        (c) =>
          c.menuItem.id === item.id &&
          c.customization?.size === customization.size &&
          c.customization?.extraCheese === customization.extraCheese &&
          c.customization?.extraVeggies === customization.extraVeggies
      );

      if (existingIdx !== -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [...prevCart, { menuItem: item, quantity: 1, customization }];
    });
  };

  // Decrement/Remove item from order tray
  const handleRemoveFromCart = (idx: number) => {
    setCart((prevCart) => {
      const updated = [...prevCart];
      if (updated[idx].quantity > 1) {
        updated[idx].quantity -= 1;
      } else {
        updated.splice(idx, 1);
      }
      return updated;
    });
  };

  // Direct cancel deletion
  const handleDirectTrash = (idx: number) => {
    setCart((prevCart) => {
      const updated = [...prevCart];
      updated.splice(idx, 1);
      return updated;
    });
  };

  // Calculate pricing
  const getItemPrice = (cartItem: CartItem) => {
    const base = cartItem.menuItem.price;
    let computed = base;
    
    // Size changes adjustments relative to Medium
    if (cartItem.customization?.size === 'Regular') computed -= 50;
    if (cartItem.customization?.size === 'Large') computed += 120;

    // Toppings logic (Legacy additions)
    if (cartItem.customization?.extraCheese) computed += 40;
    if (cartItem.customization?.extraVeggies) computed += 30;

    // Advanced modular crust configuration
    const crustPriceMap: Record<string, number> = {
      'Classic Neapolitan': 0,
      'Stuffed Premium Cheese': 90,
      'Thin & Crispy Wheat': 40,
      'Gluten-Free Cauliflower': 110,
    };
    if (cartItem.customization?.crust) {
      computed += crustPriceMap[cartItem.customization.crust] || 0;
    }

    // Advanced modular sauce configuration
    const saucePriceMap: Record<string, number> = {
      'Classic San Marzano Marinara': 0,
      'Creamy Alfredo White': 20,
      'Basil Pesto Infusion': 40,
      'Spicy Guntur Hot Chilli': 30,
    };
    if (cartItem.customization?.sauce) {
      computed += saucePriceMap[cartItem.customization.sauce] || 0;
    }

    // Advanced toppings checklist additions
    const toppingPriceMap: Record<string, number> = {
      'Extra Buffalo Mozzarella': 50,
      'Cured Italian Pepperoni': 80,
      'Clay Oven Chicken Tikka': 70,
      'Sautéed Garlic Mushrooms': 30,
      'Sweet Golden Corn': 25,
      'Zesty Jalapeño Slices': 30,
      'Fresh Italian Basil Leaves': 15,
    };
    if (cartItem.customization?.selectedToppings) {
      cartItem.customization.selectedToppings.forEach((topName) => {
        computed += toppingPriceMap[topName] || 0;
      });
    }

    return computed * cartItem.quantity;
  };

  const getSubtotal = () => {
    return cart.reduce((total, item) => total + getItemPrice(item), 0);
  };

  // Dynamic order receipt output formatter for WhatsApp Ordering
  const handleWhatsAppOrderSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (cart.length === 0) return;

    const customerName = custName || 'Artisan Patrons';
    const customerPhone = custPhone || '+91 94947 63686';

    let orderDetailsText = `🍕 *300 DEGREES AUTHENTIC PIZZERIA - WEBSITE fall-back ORDER* 🍕\n`;
    orderDetailsText += `--------------------------------------\n`;
    orderDetailsText += `*Customer:* ${customerName}\n`;
    orderDetailsText += `*Phone:* ${customerPhone}\n`;
    orderDetailsText += `*Option Style:* ${custMethod}\n`;
    if (custNotes) orderDetailsText += `*Kitchen Notes:* ${custNotes}\n`;
    orderDetailsText += `--------------------------------------\n`;
    orderDetailsText += `*ITEMS ORDERED:*\n`;

    cart.forEach((item, i) => {
      const sizeStr = item.customization?.size || 'Medium';
      const extras = [];
      if (item.customization?.crust) extras.push(`Crust: ${item.customization.crust}`);
      if (item.customization?.sauce) extras.push(`Sauce: ${item.customization.sauce}`);
      if (item.customization?.selectedToppings && item.customization.selectedToppings.length > 0) {
        extras.push(`Toppings: ${item.customization.selectedToppings.join(', ')}`);
      }
      if (item.customization?.extraCheese) extras.push('Extra Melted Buffalo Cheese (+₹40)');
      if (item.customization?.extraVeggies) extras.push('Extra Bell Peppers/Olives (+₹30)');

      orderDetailsText += `${i + 1}. *${item.menuItem.name}* (${sizeStr})\n`;
      orderDetailsText += `   Quantity: ${item.quantity}x\n`;
      if (extras.length > 0) {
        orderDetailsText += `   Customizations: ${extras.join(' | ')}\n`;
      }
      orderDetailsText += `   Subtotal: ₹${getItemPrice(item)}\n\n`;
    });

    orderDetailsText += `--------------------------------------\n`;
    orderDetailsText += `🔥 *TOTAL BILL AMOUNT: ₹${getSubtotal()}* 🔥\n`;
    orderDetailsText += `--------------------------------------\n`;
    orderDetailsText += `Hi 300 Degrees team, I have initialized this pizza order checkout on your web portal. Kindly confirm and schedule baking firing!`;

    const encodedURLStr = encodeURIComponent(orderDetailsText);
    const targetWhatsAppUrl = `${BUSINESS_INFO.socials.whatsapp1}?text=${encodedURLStr}`;
    
    setIsOrderingSimulated(true);

    setTimeout(() => {
      setIsOrderingSimulated(false);
      window.open(targetWhatsAppUrl, '_blank');
      
      // Auto-register as active tracked order inside live-tracker
      const trackedPayload = {
        id: `300D-${Math.floor(100000 + Math.random() * 900000)}`,
        items: cart,
        subtotal: getSubtotal(),
        deliveryFee: custMethod === 'Delivery' ? 60 : 0,
        discount: 0,
        total: getSubtotal() + (custMethod === 'Delivery' ? 60 : 0),
        customerName: customerName,
        phone: customerPhone,
        method: custMethod,
        notes: custNotes || 'Initiated via quick WhatsApp backup checkout.',
        paymentMethod: 'Cash' as const,
        timestamp: Date.now(),
        status: 'received' as const
      };

      handleOrderPlaced(trackedPayload);
    }, 1200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-rich-espresso text-cream-white font-sans selection:bg-pizza-red selection:text-white" id="main-scroller">
      
      {/* Floating active pizza firing progress badge indicator */}
      <AnimatePresence>
        {activeOrder && (
          <motion.div
            initial={{ opacity: 0, y: -45, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -45, x: '-50%' }}
            onClick={() => {
              const el = document.getElementById('tracking-desk-anchor');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="fixed top-22 left-1/2 -translate-x-1/2 z-[99] bg-[#E01E1E] hover:bg-burnt-orange text-white px-4 py-2 border border-white/10 rounded-full flex items-center gap-2.5 shadow-2xl shadow-pizza-red/25 text-[10px] uppercase font-bold tracking-wider cursor-pointer active:scale-95 transition-all text-center"
            title="Track your 300 Degrees brick-oven progress live!"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-golden-cheese opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-golden-cheese"></span>
            </span>
            <span className="font-serif italic text-white/90 normal-case font-bold">Heated order:</span>
            <span className="text-golden-cheese font-mono font-black">{activeOrder.id}</span>
            <span className="text-white bg-black/30 px-2 py-0.5 rounded-full text-[8px] font-black tracking-widest font-sans">
              {activeOrder.status === 'received' && 'Ticket Booked'}
              {activeOrder.status === 'preparing' && 'Dough Rolling'}
              {activeOrder.status === 'baking' && 'Seared 300°C'}
              {activeOrder.status === 'ready' && 'Packaging / Transit'}
              {activeOrder.status === 'completed' && 'Delivered'}
            </span>
            <span className="hover:translate-x-0.5 transition-transform">➔</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 1. Preloader Landing Screen Animation */}
      <AnimatePresence>
        {isPreloaderActive && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[200] bg-rich-espresso flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="space-y-6 max-w-sm">
              {/* Spinning Flaming Hearth graphics */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="relative h-20 w-20 mx-auto rounded-full border-2 border-dashed border-burnt-orange shadow-lg flex items-center justify-center bg-warm-brown/40 p-2"
              >
                <Flame className="h-10 w-10 text-pizza-red fill-current animate-pulse" />
              </motion.div>
              
              <div className="space-y-2">
                <h1 className="font-serif text-2xl font-bold tracking-tight text-white uppercase">
                  300° Degrees Pizzeria
                </h1>
                <p className="font-poppins text-xs font-semibold tracking-widest text-[#FFB703] uppercase">
                  Authentic Wood-Fired Hearth
                </p>
                {/* Visual loading bar */}
                <div className="w-48 h-1 bg-warm-brown rounded-full mx-auto overflow-hidden relative">
                  <motion.div
                    initial={{ left: '-100%' }}
                    animate={{ left: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                    className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-pizza-red to-golden-cheese rounded-full"
                  />
                </div>
              </div>
              <p className="font-sans text-[11px] text-cream-white/40 italic">Cooking at extreme heats, please wait...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Primary Glass Navbar Section */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
      />

      {/* 3. Hero Header Segment */}
      <Hero
        onViewMenu={() => scrollToSection('menu')}
        onOrderNow={() => setIsCartOpen(true)}
      />

      {/* 4. Heritage/Story Segment */}
      <About />

      {/* 5. Statistics Counters */}
      <Stats />

      {/* 6. Signature Menu Section */}
      <MenuSection
        menuItems={MENU_ITEMS}
        onAddToCart={handleAddToCart}
      />

      {/* 7. Special Pizza Showcases Slider */}
      <SpecialPizzas
        menuItems={MENU_ITEMS}
        onAddToCart={handleAddToCart}
      />

      {/* 8. Pillars Of Support */}
      <WhyUs />

      {/* 9. Visual Gallery */}
      <Gallery />

      {/* 10. Reviews & Ratings */}
      <Reviews />

      {/* 11. Live Progress Tracker (Only visible if an active order is being fired) */}
      <div id="tracking-desk-anchor" className="scroll-mt-24">
        <AnimatePresence>
          {activeOrder && (
            <motion.section
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="py-12 bg-black/40 border-y border-white/5 relative"
              id="live-tracker-section"
            >
              <OrderTracker
                activeOrder={activeOrder}
                onClearActiveOrder={handleClearActiveOrder}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* 12. Google Maps & Message Desk */}
      <Contact />

      {/* 13. Footnotes Branding */}
      <Footer onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      {/* 14. Secured Payments Checkout Portal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cart={cart}
            subtotal={getSubtotal()}
            onOrderPlaced={handleOrderPlaced}
          />
        )}
      </AnimatePresence>


      {/* --- FLOATING UTILITY WIDGET ATTACHMENTS --- */}

      {/* Widget A: Scroll-to-Top trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-6 z-40 p-3 rounded-xl bg-warm-brown/85 hover:bg-pizza-red border border-burnt-orange/20 text-white cursor-pointer shadow-xl backdrop-blur-md"
            aria-label="Scroll to top of pizzeria web site"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Widget B: Instant floating WhatsApp help chat */}
      <a
        href={BUSINESS_INFO.socials.whatsapp1}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-emerald-500 to-green-600 p-4 rounded-full text-white shadow-2xl hover:scale-108 active:scale-95 transition-transform flex items-center justify-center cursor-pointer group"
        title="Chat live on WhatsApp with Swathi Road branch"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-44 group-hover:pr-3 shrink-0 font-poppins text-xs font-bold uppercase tracking-wider transition-all duration-300">
          WhatsApp Order Help
        </span>
        <MessageSquare className="h-6 w-6" />
      </a>


      {/* --- ORDER TROLLEY GLASS DRAWER PANEL --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop black layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[140] bg-black"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] z-[150] bg-warm-brown text-cream-white flex flex-col justify-between shadow-2xl border-l border-burnt-orange/15 overflow-hidden"
              id="order-cart-drawer"
            >
              {/* Header section */}
              <div className="p-6 bg-rich-espresso/90 border-b border-warm-brown/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-golden-cheese" />
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide">Your Order Trolley</h3>
                  <span className="bg-pizza-red text-white text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold">
                    {cart.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full bg-warm-brown text-cream-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Items List Scroll Window */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-75 py-24">
                    <div className="h-16 w-16 bg-rich-espresso rounded-full flex items-center justify-center text-golden-cheese border border-burnt-orange/15">
                      <ShoppingCart className="h-8 w-8" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-serif text-lg font-bold">Your Trolley is empty</p>
                      <p className="font-sans text-xs text-cream-white/50 max-w-xs mx-auto">
                        Explore our Neapolitan wood-fired menu to customize and add some sizzling pizzas!
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        scrollToSection('menu');
                      }}
                      className="px-5 py-2 rounded-xl bg-pizza-red hover:bg-pizza-red/80 font-poppins text-xs font-semibold text-white tracking-wide cursor-pointer"
                    >
                      Browse Menu Now
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <motion.div
                      key={idx}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 rounded-xl bg-rich-espresso/45 border border-warm-brown/30 space-y-3 relative group"
                    >
                      {/* Flex heading row */}
                      <div className="flex items-start gap-3">
                        <div className="h-14 w-14 rounded-lg overflow-hidden bg-slate-900 flex-shrink-0">
                          <img src={item.menuItem.image} alt={item.menuItem.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-grow space-y-1">
                          <div className="flex justify-between items-start">
                            <h4 className="font-serif text-sm font-bold text-white group-hover:text-golden-cheese transition-colors line-clamp-1">{item.menuItem.name}</h4>
                            <button
                              onClick={() => handleDirectTrash(idx)}
                              className="text-cream-white/40 hover:text-pizza-red p-1 rounded-md transition-colors"
                              title="Delete item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          
                          {/* Portion detail size */}
                          <div className="flex flex-wrap gap-1.5 items-center">
                            <span className="text-[10px] font-poppins font-semibold bg-warm-brown text-golden-cheese py-0.5 px-2 rounded border border-burnt-orange/10">
                              {item.customization?.size}
                            </span>
                            
                            {item.customization?.extraCheese && (
                              <span className="text-[9px] font-sans text-basil-green bg-basil-green/10 py-0.5 px-2 rounded-sm font-semibold">
                                + Extra Mozzarella
                              </span>
                            )}
                            {item.customization?.extraVeggies && (
                              <span className="text-[9px] font-sans text-basil-green bg-basil-green/10 py-0.5 px-2 rounded-sm font-semibold">
                                + Extra Veggies
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Increments and billing item row */}
                      <div className="flex items-center justify-between pt-2 border-t border-warm-brown/20">
                        <div className="flex items-center gap-1.5 bg-rich-espresso/80 px-2.5 py-1 rounded-lg border border-warm-brown">
                          <button
                            onClick={() => handleRemoveFromCart(idx)}
                            className="text-cream-white hover:text-pizza-red px-1 font-bold font-poppins text-xs cursor-pointer"
                            title="Subtract quantity"
                          >
                            -
                          </button>
                          <span className="font-poppins text-xs font-bold text-white px-1">{item.quantity}</span>
                          <button
                            onClick={() => handleAddToCart(item.menuItem, item.customization || { size: 'Medium', extraCheese: false, extraVeggies: false })}
                            className="text-cream-white hover:text-golden-cheese px-1 font-bold font-poppins text-xs cursor-pointer"
                            title="Add quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-serif font-bold text-sm text-golden-cheese">₹{getItemPrice(item)}</span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Sticky checkout order details form */}
              {cart.length > 0 && (
                <div className="p-5 bg-[#1F1F1F] border-t border-white/5 space-y-4">
                  
                  {/* Calculations Subtotal & Total Bill block */}
                  <div className="border-b border-dashed border-white/10 flex justify-between items-baseline pb-2.5">
                    <span className="font-poppins text-xs font-semibold text-cream-white/50">Trolley Subtotal:</span>
                    <span className="font-serif text-2xl font-black text-[#FFB703]">₹{getSubtotal()}</span>
                  </div>

                  {/* Submit Order action buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setIsCheckoutOpen(true)}
                      className="w-full py-4 rounded-xl font-poppins font-bold text-xs uppercase tracking-widest text-[#1A1A1A] bg-[#FFB703] hover:bg-yellow-500 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-lg font-black"
                      id="proceed-checkout-portal-btn"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Proceed to Secured Checkout</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleWhatsAppOrderSubmit()}
                      disabled={isOrderingSimulated}
                      className="w-full py-2.5 rounded-lg font-poppins text-[10px] font-bold text-cream-white/40 hover:text-white border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {isOrderingSimulated ? (
                        <>
                          <Check className="h-3 w-3 animate-ping" />
                          <span>Generating WhatsApp Receipt...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3 w-3" />
                          <span>Alternative WhatsApp Checkout</span>
                        </>
                      )}
                    </button>

                    <p className="font-sans text-[9px] text-cream-white/40 text-center leading-normal">
                      We support instant debit cards, UPI routing, credit authorization, and cash on pickup. Full status tracking follows placement!
                    </p>
                  </div>

                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
