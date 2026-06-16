import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ChefHat, Flame, Truck, CheckCircle2, Phone, AlertCircle, Sparkles, MapPin, ClipboardList, RefreshCw, Star, X } from 'lucide-react';
import { CartItem } from '../types';

interface TrackedOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  customerName: string;
  phone: string;
  method: 'Dine-In' | 'Takeaway' | 'Delivery';
  address?: {
    street: string;
    landmark: string;
    pincode: string;
  };
  tableNumber?: string;
  notes: string;
  paymentMethod: 'Card' | 'UPI' | 'Cash';
  timestamp: number;
  status: 'received' | 'preparing' | 'baking' | 'ready' | 'completed';
  driverName?: string;
  driverPhone?: string;
}

interface OrderTrackerProps {
  activeOrder: TrackedOrder | null;
  onClearActiveOrder: () => void;
  onUpdateOrderStatus: (status: TrackedOrder['status']) => void;
}

export default function OrderTracker({ activeOrder, onClearActiveOrder, onUpdateOrderStatus }: OrderTrackerProps) {
  const [elapsedTime, setElapsedTime] = useState(0);

  // Status index mapping
  const statuses: { key: TrackedOrder['status']; title: string; desc: string; icon: any; color: string }[] = [
    {
      key: 'received',
      title: 'Order Confirmed',
      desc: 'Ticket printed at kitchen & firing schedule booked.',
      icon: ClipboardList,
      color: 'text-[#FFB703]'
    },
    {
      key: 'preparing',
      title: 'Dough Stretching',
      desc: 'Hand stretching our signature 48-hour fermented dough.',
      icon: ChefHat,
      color: 'text-basil-green'
    },
    {
      key: 'baking',
      title: 'Baking at 300°C',
      desc: 'Sealing in wood fired intense flavors on our clay stone.',
      icon: Flame,
      color: 'text-burnt-orange'
    },
    {
      key: 'ready',
      title: 'Hot & Ready / Dispatch',
      desc: activeOrder?.method === 'Delivery' ? 'Packaged in thermal box and en route with driver.' : 'Hot and ready for pickup at Bhavanipuram counter!',
      icon: activeOrder?.method === 'Delivery' ? Truck : CheckCircle2,
      color: 'text-pizza-red'
    },
    {
      key: 'completed',
      title: 'Delivered / Completed',
      desc: 'Enjoy authentic Neapolitan crust slices. Share your love!',
      icon: CheckCircle2,
      color: 'text-emerald-500'
    }
  ];

  const currentStatusIndex = statuses.findIndex(s => s.key === (activeOrder?.status || 'received'));

  // Elapsed cooking tracker timer
  useEffect(() => {
    let timerStr: NodeJS.Timeout;
    if (activeOrder && activeOrder.status !== 'completed') {
      timerStr = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      setElapsedTime(0);
    }
    return () => clearInterval(timerStr);
  }, [activeOrder?.status, activeOrder?.id]);

  // Dynamic automatic state forward simulation over realistic periods
  useEffect(() => {
    let stateTimer: NodeJS.Timeout;
    if (activeOrder && activeOrder.status !== 'completed') {
      const nextStages: Record<TrackedOrder['status'], TrackedOrder['status']> = {
        received: 'preparing',
        preparing: 'baking',
        baking: 'ready',
        ready: 'completed',
        completed: 'completed'
      };

      // Auto-progress stages every 45 seconds for visualization
      stateTimer = setInterval(() => {
        const nextState = nextStages[activeOrder.status];
        if (nextState !== activeOrder.status) {
          onUpdateOrderStatus(nextState);
        }
      }, 45000);
    }
    return () => clearInterval(stateTimer);
  }, [activeOrder?.status, onUpdateOrderStatus]);

  if (!activeOrder) return null;

  const formatSecs = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Fast-Forward developer helper
  const handleFastForward = () => {
    const sequence: TrackedOrder['status'][] = ['received', 'preparing', 'baking', 'ready', 'completed'];
    const nextIdx = (currentStatusIndex + 1) % sequence.length;
    onUpdateOrderStatus(sequence[nextIdx]);
  };

  return (
    <div id="live-tracker-box" className="p-1 max-w-4xl mx-auto px-4 sm:px-6">
      
      {/* Container Card */}
      <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow ambient background elements */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-pizza-red/5 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-golden-cheese/5 blur-[80px] rounded-full pointer-events-none" />

        {/* Head branding blocks */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/5 gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#6A994E]/20 text-[#6A994E] px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                Live Stone-Hearth Tracker
              </span>
              <span className="text-[10px] text-golden-cheese font-mono font-bold uppercase bg-warm-brown/60 px-2 py-0.5 rounded border border-burnt-orange/10">
                {activeOrder.paymentMethod} Payment Settled
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-white mt-1.5 italic">
              Tracking Order: <span className="text-golden-cheese not-italic">{activeOrder.id}</span>
            </h3>
            <p className="text-xs text-cream-white/50 font-sans">
              Placed {new Date(activeOrder.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Mode of Order: {activeOrder.method}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Countdown timers */}
            {activeOrder.status !== 'completed' ? (
              <div className="flex items-center gap-2 bg-[#2A2118] px-4 py-2.5 rounded-xl border border-white/5">
                <Clock className="h-4 w-4 text-burnt-orange animate-pulse" />
                <div>
                  <p className="text-[8px] text-cream-white/40 uppercase tracking-widest font-bold">Elapsed time</p>
                  <p className="font-mono text-sm text-white font-bold">{formatSecs(elapsedTime)}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-basil-green/10 text-basil-green border border-basil-green/20 px-3 py-1.5 rounded-xl text-xs font-bold font-poppins">
                <CheckCircle2 className="h-4 w-4" />
                <span>Pizza Order Fulfilled!</span>
              </div>
            )}

            {/* Simulated Stage Fast Forward control */}
            {activeOrder.status !== 'completed' && (
              <button
                onClick={handleFastForward}
                className="px-3.5 py-2.5 bg-rich-espresso hover:bg-rich-espresso/80 text-golden-cheese hover:text-white border border-burnt-orange/30 hover:border-burnt-orange rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95 transition-all"
                title="Simulate next stage of pizza baking instantly"
              >
                <RefreshCw className="h-3 w-3 animate-spin" />
                <span>Simulate Stage ➔</span>
              </button>
            )}

            {/* Clear orders tracking desk */}
            <button
              onClick={onClearActiveOrder}
              className="text-cream-white/40 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              title="Close tracking screen"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Core Live Progression Line Map */}
        <div className="py-10 relative z-10">
          <div className="relative">
            
            {/* Segment Gray Line back bar */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2 rounded-full" />
            
            {/* Progressive highlight bar */}
            <div
              className="absolute top-1/2 left-0 h-1 bg-[#FFB703] -translate-y-1/2 rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%`
              }}
            />

            {/* Stepper circles */}
            <div className="grid grid-cols-5 relative justify-items-center">
              {statuses.map((stg, i) => {
                const Icon = stg.icon;
                const isPassed = i <= currentStatusIndex;
                const isActive = i === currentStatusIndex;
                return (
                  <div key={stg.key} className="flex flex-col items-center">
                    <motion.div
                      animate={isActive ? { scale: [1, 1.15, 1], filter: 'brightness(1.15)' } : {}}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className={`h-11 w-11 rounded-full border flex items-center justify-center transition-all duration-500 shadow-xl ${
                        isActive
                          ? 'bg-pizza-red border-pizza-red text-white ring-4 ring-pizza-red/20'
                          : isPassed
                          ? 'bg-golden-cheese border-golden-cheese text-rich-espresso'
                          : 'bg-[#1A1A1A] border-white/5 text-cream-white/30'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5 font-bold" />
                    </motion.div>
                    
                    {/* Caption title */}
                    <div className="text-center mt-3 max-w-[85px] sm:max-w-[120px]">
                      <p className={`font-serif text-[10px] sm:text-xs font-bold italic transition-colors leading-tight ${
                        isActive ? 'text-[#FFB703]' : isPassed ? 'text-white' : 'text-cream-white/20'
                      }`}>{stg.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Current status comment banner */}
        <div className="p-4 bg-rich-espresso/60 rounded-xl border border-white/5 space-y-1 text-center relative z-10 mb-8 max-w-xl mx-auto animate-pulse">
          <p className="text-xs text-white font-serif italic">
            "{statuses[currentStatusIndex].desc}"
          </p>
          <p className="text-[9px] text-[#FFB703] uppercase tracking-wider font-bold">
            {activeOrder.status === 'received' && '🛒 Kitchen has accepted ticket'}
            {activeOrder.status === 'preparing' && '🥣 Topping with organic ingredients'}
            {activeOrder.status === 'baking' && '🔥 Burning at 300° Celsius stone hearth'}
            {activeOrder.status === 'ready' && '🛵 Packaged hot & fresh'}
            {activeOrder.status === 'completed' && '🎉 Slatted and delivered! Enjoy.'}
          </p>
        </div>


        {/* Detailed Bill and Info split segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/5 relative z-10 text-xs">
          
          {/* Column A: Deliveries Detail */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white tracking-wide border-b border-white/5 pb-2">Fulfillment Dispatch Details</h4>
            
            <div className="space-y-2.5 text-cream-white/70">
              <div className="flex justify-between">
                <span className="opacity-60">Customer Name:</span>
                <span className="font-bold text-white">{activeOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Mobile:</span>
                <span className="font-mono text-white">{activeOrder.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Fulfillment:</span>
                <span className="font-bold text-golden-cheese">{activeOrder.method}</span>
              </div>
              {activeOrder.tableNumber && (
                <div className="flex justify-between">
                  <span className="opacity-60">Assigned Area:</span>
                  <span className="font-bold text-[#FFB703]">{activeOrder.tableNumber}</span>
                </div>
              )}
              {activeOrder.address && (
                <div className="space-y-1">
                  <span className="opacity-60 block">Delivery Address:</span>
                  <div className="p-2.5 bg-rich-espresso/50 rounded border border-white/5 text-[11px] text-white space-y-1">
                    <p className="font-sans">{activeOrder.address.street}</p>
                    {activeOrder.address.landmark && <p className="text-cream-white/50">Landmark: {activeOrder.address.landmark}</p>}
                    <p className="font-mono text-golden-cheese text-[10px]">PIN Code: {activeOrder.address.pincode}</p>
                  </div>
                </div>
              )}
              {activeOrder.notes && (
                <div className="p-2.5 bg-burnt-orange/5 rounded border border-burnt-orange/10 text-[11px] italic text-[#FFB703]/80">
                  <span className="font-black not-italic text-[9px] uppercase tracking-wider block mb-0.5">Kitchen instructions:</span>
                  "{activeOrder.notes}"
                </div>
              )}
            </div>
          </div>


          {/* Column B: Driver / Receipt details */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white tracking-wide border-b border-white/5 pb-2">
              {activeOrder.method === 'Delivery' ? 'Assigned Marshal Partner' : 'Counter Collection Receipt'}
            </h4>

            {activeOrder.method === 'Delivery' && activeOrder.driverName ? (
              <div className="p-3 bg-rich-espresso/60 rounded-xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-[#FFB703]/10 rounded-full flex items-center justify-center text-[#FFB703]">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-white italic">{activeOrder.driverName}</h5>
                    <p className="text-[10px] text-cream-white/40 font-semibold uppercase tracking-wider">Pizzeria Logistics Hub</p>
                  </div>
                </div>
                <a
                  href={`tel:${activeOrder.driverPhone}`}
                  className="px-3 py-1.5 bg-[#FFB703] text-[#1A1A1A] hover:bg-yellow-500 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Phone className="h-3 w-3 fill-current" />
                  <span>Call Marshal</span>
                </a>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-rich-espresso/50 border border-white/5 text-center space-y-1">
                <ChefHat className="h-5 w-5 text-golden-cheese mx-auto" />
                <p className="font-serif text-xs font-bold text-white mt-1">Hearth Fired Counter Pickup</p>
                <p className="text-[11px] text-cream-white/50 leading-relaxed">
                  Collect sizzling fresh at <strong className="text-white">Swathi Theatre Road, opposite DBS Bank, Vijayawada</strong>. Show your Order ID <strong className="text-golden-cheese font-mono">{activeOrder.id}</strong>.
                </p>
              </div>
            )}

            {/* Small billing receipt detail */}
            <div className="bg-rich-espresso/40 p-3 rounded-xl border border-white/5 text-[11px] space-y-1.5">
              <div className="flex justify-between text-cream-white/50">
                <span>Total Items Ordered:</span>
                <span className="font-bold text-white">{activeOrder.items.reduce((s, i) => s + i.quantity, 0)}x slices</span>
              </div>
              <div className="flex justify-between text-cream-white/50">
                <span>Customization Subtotal:</span>
                <span className="font-mono text-white">₹{activeOrder.subtotal}</span>
              </div>
              {activeOrder.deliveryFee > 0 && (
                <div className="flex justify-between text-cream-white/50">
                  <span>Shipping & Delivery Fee:</span>
                  <span className="font-mono text-white">₹{activeOrder.deliveryFee}</span>
                </div>
              )}
              {activeOrder.discount > 0 && (
                <div className="flex justify-between text-basil-green">
                  <span>Voucher Discount:</span>
                  <span className="font-mono">-₹{activeOrder.discount}</span>
                </div>
              )}
              <div className="h-px bg-white/5 my-1" />
              <div className="flex justify-between text-xs font-bold">
                <span className="text-white">Grand Transaction Total:</span>
                <span className="text-golden-cheese font-mono">₹{activeOrder.total}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
