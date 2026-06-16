import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ShieldCheck, Truck, Utensils, Smartphone, MapPin, CheckCircle, Flame, ArrowRight, Loader2, Sparkles, User, Percent } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  onOrderPlaced: (orderData: {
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
  }) => void;
}

export default function CheckoutModal({ isOpen, onClose, cart, subtotal, onOrderPlaced }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Delivery detail, 2: Payment options, 3: Processing simulation
  
  // Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [method, setMethod] = useState<'Dine-In' | 'Takeaway' | 'Delivery'>('Delivery');
  
  // Delivery specific
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');
  
  // Dine-In specific
  const [tableNumber, setTableNumber] = useState('');
  const [notes, setNotes] = useState('');

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'UPI' | 'Cash'>('Card');
  
  // Card Details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // UPI Details
  const [upiId, setUpiId] = useState('');
  const [isQrScanned, setIsQrScanned] = useState(false);
  const [qrCountdown, setQrCountdown] = useState(60);

  // Offers/Discounts
  const [promoCode, setPromoCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState(0); // in Rupees
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Processing States
  const [processingStatus, setProcessingStatus] = useState<'validating' | 'authorizing' | 'success'>('validating');

  // Load name/phone from local storage if previously used
  useEffect(() => {
    const savedName = localStorage.getItem('300pizzeria_custName');
    const savedPhone = localStorage.getItem('300pizzeria_custPhone');
    if (savedName) setName(savedName);
    if (savedPhone) setPhone(savedPhone);
  }, []);

  // UPI QR Countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 2 && paymentMethod === 'UPI') {
      timer = setInterval(() => {
        setQrCountdown((prev) => (prev > 1 ? prev - 1 : 60));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, paymentMethod]);

  const deliveryFee = method === 'Delivery' ? 40 : 0;
  const grandTotal = Math.max(0, subtotal + deliveryFee - activeDiscount);

  // Promo Engine
  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();

    if (!code) {
      setPromoError('Please enter a voucher code.');
      return;
    }

    if (code === 'STONE300' || code === 'FIRSTPIZZA') {
      const discountVal = Math.round(subtotal * 0.15); // 15% discount
      setActiveDiscount(discountVal);
      setPromoSuccess(`Special offer active! 15% discount formatted: -₹${discountVal} saved!`);
    } else if (code === 'CHEESELOVER') {
      setActiveDiscount(50);
      setPromoSuccess('Coupon applied successfully! Flat ₹50 saved.');
    } else {
      setPromoError('Invalid coupon code. Try "STONE300" for 15% off.');
    }
  };

  // Card Formatting helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, '').substring(0, 16);
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(v);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 2) {
      setCardExpiry(`${v.substring(0, 2)}/${v.substring(2, 4)}`);
    } else {
      setCardExpiry(v);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, '').substring(0, 3);
    setCardCvv(v);
  };

  // Step 1 Validation
  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (phone.replace(/\D/g, '').length < 10) {
      alert('Kindly double check and fill in a valid 10-digit Indian Contact Number!');
      return;
    }

    if (method === 'Delivery') {
      if (!street.trim()) {
        alert('Please fill in your Delivery Address Area!');
        return;
      }
      if (!pincode.trim() || pincode.replace(/\D/g, '').length !== 6) {
        alert('Please provide a valid 6-digit PIN code of Vijayawada!');
        return;
      }
    }

    if (method === 'Dine-In' && !tableNumber) {
      alert('You have chosen Dine-In. Please select or state your table number to serve hot!');
      return;
    }

    // Save defaults to LocalStorage
    localStorage.setItem('300pizzeria_custName', name);
    localStorage.setItem('300pizzeria_custPhone', phone);

    setStep(2);
  };

  // Step 2 Submission (Simulated Payment Portal Gateway)
  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === 'Card') {
      if (cardNumber.replace(/\s/g, '').length !== 16) {
        alert('Please enter a 16-digit credit/debit card number.');
        return;
      }
      if (cardExpiry.length !== 5) {
        alert('Please enter expiry in MM/YY form.');
        return;
      }
      if (cardCvv.length !== 3) {
        alert('Please provide a 3-digit CVV authorization code.');
        return;
      }
      if (!cardName.trim()) {
        alert("Please enter the card owner's name.");
        return;
      }
    }

    if (paymentMethod === 'UPI') {
      if (!isQrScanned && !upiId.toLowerCase().includes('@')) {
        alert('Please either scan the Dynamic GPay QR Code or fill a valid UPI ID (e.g., example@okaxis).');
        return;
      }
    }

    // Trigger Processing phase 3
    setStep(3);
    setProcessingStatus('validating');

    // Simulated Checkout Gate sequence:
    // 1. Validating credentials (1.2s)
    // 2. Authorizing secure multi-party vault amount (1.5s)
    // 3. Complete Success and register order.
    setTimeout(() => {
      setProcessingStatus('authorizing');
      setTimeout(() => {
        setProcessingStatus('success');
        setTimeout(() => {
          // Success order generation
          const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
          
          // Random driver allocation
          const drivers = [
            { name: 'Ramesh Vardhan', phone: '+91 94412 88201' },
            { name: 'Vijay Teja', phone: '+91 95420 11985' },
            { name: 'Kalyan Sai', phone: '+91 98851 22849' }
          ];
          const chosenDriver = method === 'Delivery' ? drivers[Math.floor(Math.random() * drivers.length)] : undefined;

          onOrderPlaced({
            id: orderId,
            items: [...cart],
            subtotal,
            deliveryFee,
            discount: activeDiscount,
            total: grandTotal,
            customerName: name,
            phone,
            method,
            address: method === 'Delivery' ? { street, landmark, pincode } : undefined,
            tableNumber: method === 'Dine-In' ? tableNumber : undefined,
            notes,
            paymentMethod,
            timestamp: Date.now(),
            status: 'received',
            driverName: chosenDriver?.name,
            driverPhone: chosenDriver?.phone
          });

          // Reset checkout state
          setStep(1);
          setActiveDiscount(0);
          setPromoCode('');
          setStreet('');
          setLandmark('');
          setPincode('');
          setTableNumber('');
          setNotes('');
        }, 1200);
      }, 1500);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[160] overflow-y-auto flex items-center justify-center p-4">
        {/* Dark blur backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0A09]/90 backdrop-blur-md"
        />

        {/* Modal Primary Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          className="bg-[#1A1A1A] border border-white/5 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row"
          id="checkout-portal"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 h-8 w-8 rounded-full bg-rich-espresso/80 hover:bg-pizza-red text-white flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Block: Sleek receipt layout summarizing order detail (Matches "Sophisticated Dark") */}
          <div className="w-full md:w-[42%] bg-[#2A2118] border-r border-white/5 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-8 rounded-full bg-pizza-red flex items-center justify-center font-serif text-sm font-bold italic text-white shadow-md">
                  300
                </span>
                <div>
                  <h4 className="font-serif text-xs font-bold text-white tracking-tight uppercase">Billing Registry</h4>
                  <p className="text-[9px] uppercase tracking-widest text-golden-cheese font-semibold">Genuine Stone Feast</p>
                </div>
              </div>

              {/* Items List inside Checkout */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                {cart.map((item, idx) => {
                  // customization descriptions
                  const hasCustom = item.customization;
                  const size = hasCustom?.size || 'Medium';
                  const crust = hasCustom?.crust || 'Neapolitan';
                  return (
                    <div key={idx} className="text-xs pb-3 border-b border-white/5 last:border-0 last:pb-0">
                      <div className="flex justify-between font-medium text-white mb-1">
                        <span className="font-serif italic line-clamp-1 flex-1 pr-2">{item.menuItem.name}</span>
                        <span className="font-mono text-golden-cheese">₹{item.menuItem.price * item.quantity}</span>
                      </div>
                      <div className="text-[10px] text-cream-white/50 space-y-0.5 font-sans">
                        <div className="flex justify-between">
                          <span>Qty: {item.quantity}x • {size} • {crust}</span>
                        </div>
                        {hasCustom?.selectedToppings && hasCustom.selectedToppings.length > 0 && (
                          <p className="text-basil-green/80">
                            + Toppings: {hasCustom.selectedToppings.join(', ')}
                          </p>
                        )}
                        {hasCustom?.sauce && hasCustom.sauce !== 'Classic San Marzano Marinara' && (
                          <p className="text-burnt-orange/80">Sauce: {hasCustom.sauce}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Calculations Sheet */}
            <div className="mt-6 pt-6 border-t border-white/5 space-y-2.5">
              <div className="flex justify-between text-xs text-cream-white/60">
                <span>Cart Subtotal</span>
                <span className="font-mono">₹{subtotal}</span>
              </div>
              {method === 'Delivery' && (
                <div className="flex justify-between text-xs text-cream-white/60">
                  <span>Authentic Delivery Fee</span>
                  <span className="font-mono">₹{deliveryFee}</span>
                </div>
              )}
              {activeDiscount > 0 && (
                <div className="flex justify-between text-xs text-basil-green">
                  <span>Voucher Discount</span>
                  <span className="font-mono">-₹{activeDiscount}</span>
                </div>
              )}
              
              {/* Promo Input Box */}
              {step < 3 && (
                <div className="pt-2">
                  <div className="flex gap-1.5 bg-[#1A1A1A] p-1 rounded-lg border border-white/5">
                    <input
                      type="text"
                      placeholder="PROMO CODE"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="bg-transparent text-white text-[10px] w-full px-2 py-1 focus:outline-none placeholder-cream-white/30 uppercase font-mono tracking-widest"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="bg-golden-cheese hover:bg-golden-cheese/90 text-[#1A1A1A] px-2.5 py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-[9px] text-pizza-red mt-1 font-sans">{promoError}</p>}
                  {promoSuccess && <p className="text-[9px] text-basil-green mt-1 font-sans">{promoSuccess}</p>}
                  <p className="text-[8px] text-cream-white/40 mt-1 italic">Try coupon "STONE300" for 15% discount</p>
                </div>
              )}

              <div className="h-px bg-white/5 my-3" />
              <div className="flex justify-between pt-1">
                <span className="font-serif text-sm font-bold text-white italic">Total Payable:</span>
                <span className="font-serif text-xl font-extrabold text-golden-cheese">₹{grandTotal}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] text-cream-white/35 justify-center mt-3 pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-basil-green" />
                <span>PCI-DSS SSL Secure Checkout Gateway</span>
              </div>
            </div>
          </div>


          {/* Right Block: Direct Forms Step Inputs */}
          <div className="w-full md:w-[58%] p-6 md:p-8 flex flex-col justify-center">
            
            {/* Nav Steps Header */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step >= 1 ? 'bg-pizza-red text-white' : 'bg-white/10 text-cream-white/45'
              }`}>1</span>
              <span className="text-[10px] text-cream-white/40 font-semibold">• • •</span>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step >= 2 ? 'bg-pizza-red text-white' : 'bg-white/10 text-cream-white/45'
              }`}>2</span>
              <span className="text-[10px] text-cream-white/40 font-semibold">• • •</span>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step === 3 ? 'bg-pizza-red text-white' : 'bg-white/10 text-cream-white/45'
              }`}>3</span>
              <span className="text-[10px] font-poppins font-bold text-white uppercase ml-auto tracking-wider">
                {step === 1 ? 'Fulfillment' : step === 2 ? 'Payment Vault' : 'Securing Order'}
              </span>
            </div>


            {/* STEP 1: Fulfillment Selection and Address/Table inputs */}
            {step === 1 && (
              <form onSubmit={handleNextToPayment} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-white italic">Fulfillment Preference</h3>
                  <p className="font-sans text-xs text-cream-white/60">How would you like to receive your artisanal stone pizza?</p>
                </div>

                {/* Grid 3 styles */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setMethod('Delivery')}
                    className={`py-3 px-2 rounded-xl flex flex-col items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      method === 'Delivery'
                        ? 'border-pizza-red bg-pizza-red/10 text-white font-bold'
                        : 'border-white/5 bg-white/5 text-cream-white/60 hover:text-white'
                    }`}
                  >
                    <Truck className="h-4 w-4" />
                    <span className="font-poppins text-[10px] uppercase tracking-wide">Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('Takeaway')}
                    className={`py-3 px-2 rounded-xl flex flex-col items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      method === 'Takeaway'
                        ? 'border-pizza-red bg-pizza-red/10 text-white font-bold'
                        : 'border-white/5 bg-white/5 text-cream-white/60 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span className="font-poppins text-[10px] uppercase tracking-wide">Takeaway</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('Dine-In')}
                    className={`py-3 px-2 rounded-xl flex flex-col items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      method === 'Dine-In'
                        ? 'border-pizza-red bg-pizza-red/10 text-white font-bold'
                        : 'border-white/5 bg-white/5 text-cream-white/60 hover:text-white'
                    }`}
                  >
                    <Utensils className="h-4 w-4" />
                    <span className="font-poppins text-[10px] uppercase tracking-wide">Dine-In</span>
                  </button>
                </div>

                {/* Sub Forms based on Choice */}
                <div className="space-y-3.5 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest flex items-center gap-1">
                        <User className="h-3 w-3 text-golden-cheese" /> Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Naushad Abdul"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-pizza-red"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={15}
                        placeholder="Indian number (+91 or standard)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-pizza-red"
                      />
                    </div>
                  </div>

                  {/* Delivery Specifics */}
                  {method === 'Delivery' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-3 pt-2 border-t border-white/5"
                    >
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-burnt-orange" /> Complete Delivery Address *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Premises name, flat details, Swathi road lane or building..."
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-pizza-red"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest">Closest Landmark</label>
                          <input
                            type="text"
                            placeholder="e.g. Opposite DBS Bank"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest">PIN Code (Vijayawada Area) *</label>
                          <input
                            type="text"
                            required
                            maxLength={6}
                            placeholder="520012"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-[9px] text-[#FFB703]/80 italic">🛡️ Firing fresh within 10km radius from Swathi Theatre Road, Bhavanipuram, Vijayawada.</p>
                    </motion.div>
                  )}

                  {/* Dine-In Specifics */}
                  {method === 'Dine-In' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-3 pt-2 border-t border-white/5 grid grid-cols-2 gap-3"
                    >
                      <div className="space-y-1 col-span-2">
                        <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest">Select Table Number *</label>
                        <select
                          required
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        >
                          <option value="">-- Choose Assigned Table / Pre-ordering --</option>
                          <option value="Table 1 (Window Side Row)">Table 1 (Window Side Row)</option>
                          <option value="Table 2 (Corner Sofa Nest)">Table 2 (Corner Sofa Nest)</option>
                          <option value="Table 3 (Couples Booth)">Table 3 (Couples Booth)</option>
                          <option value="Table 4 (Bar High Stools)">Table 4 (Bar High Stools)</option>
                          <option value="Table 5 (Large Family Board)">Table 5 (Large Family Board)</option>
                          <option value="Table 6 (Alfresco Balcony)">Table 6 (Alfresco Balcony)</option>
                          <option value="Table Pre-Book (Not arrived yet)">Pre-book Dinner Slot (Arriving shortly)</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  <div className="space-y-1 pt-1">
                    <label className="text-[10px] font-semibold text-cream-white/50 uppercase tracking-widest">Chef Special Instructions (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Please bake crust extra crisp / keep mushrooms on side..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#2A2118] border border-white/5 rounded-lg p-2.5 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4.5 bg-gradient-to-r from-pizza-red to-burnt-orange text-white rounded-xl font-bold uppercase tracking-wider text-xs shadow-xl active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Proceed to Secured Payment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}


            {/* STEP 2: Secure Payment Portal Forms */}
            {step === 2 && (
              <form onSubmit={handleProcessPayment} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-white italic">Protected Payment Portal</h3>
                  <p className="font-sans text-xs text-cream-white/60">Choose a highly secure option to fire your stone-hearth pizza.</p>
                </div>

                {/* Payment Option Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Card')}
                    className={`py-2 px-1.5 rounded-lg flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      paymentMethod === 'Card' ? 'border-pizza-red bg-pizza-red/10 text-white font-bold' : 'border-white/5 bg-white/5 text-cream-white/50'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    <span className="text-[9px] uppercase font-bold tracking-tight">Credit/Debit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`py-2 px-1.5 rounded-lg flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      paymentMethod === 'UPI' ? 'border-pizza-red bg-pizza-red/10 text-white font-bold' : 'border-white/5 bg-white/5 text-cream-white/50'
                    }`}
                  >
                    <div className="h-4 font-black text-xs font-mono tracking-tighter text-golden-cheese italic">UPI</div>
                    <span className="text-[9px] uppercase font-bold tracking-tight">UPI / GPay QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash')}
                    className={`py-2 px-1.5 rounded-lg flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      paymentMethod === 'Cash' ? 'border-pizza-red bg-pizza-red/10 text-white font-bold' : 'border-white/5 bg-white/5 text-cream-white/50'
                    }`}
                  >
                    <Utensils className="h-4 w-4" />
                    <span className="text-[9px] uppercase font-bold tracking-tight">
                      {method === 'Delivery' ? 'Cash on Delivery' : 'Pay at Counter'}
                    </span>
                  </button>
                </div>

                {/* Card input forms with Virtual live Card preview */}
                {paymentMethod === 'Card' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 pt-2"
                  >
                    {/* Live Virtual Card Render */}
                    <div className="relative w-full h-36 rounded-xl bg-gradient-to-tr from-[#312316] via-[#2A2118] to-rich-espresso p-5 border border-white/10 flex flex-col justify-between overflow-hidden shadow-xl">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-burnt-orange/5 blur-xl rounded-full" />
                      <div className="flex justify-between items-start relative z-10">
                        <Flame className="h-6 w-6 text-pizza-red fill-current" />
                        <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-[#FFB703]">300° SECURE PLATINUM</span>
                      </div>

                      <div className="space-y-1 relative z-10">
                        <p className="font-mono text-sm tracking-widest text-white">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </p>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[8px] uppercase tracking-widest opacity-40 text-white">Cardholder</p>
                            <p className="font-mono text-[10px] text-white uppercase truncate max-w-[150px]">
                              {cardName || 'NAUSHAD ABDUL'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[8px] uppercase tracking-widest opacity-40 text-white">Expiry</p>
                            <p className="font-mono text-[10px] text-white">{cardExpiry || 'MM/YY'}</p>
                          </div>
                          <div>
                            <p className="text-[8px] uppercase tracking-widest opacity-40 text-white">CVV</p>
                            <p className="font-mono text-[10px] text-white">{'***'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inputs panel */}
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <label className="text-[9px] font-semibold text-cream-white/50 uppercase tracking-widest">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Your printed name"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-semibold text-cream-white/50 uppercase tracking-widest">Card Number</label>
                        <input
                          type="text"
                          required
                          placeholder="4111 2222 3333 4444"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-semibold text-cream-white/50 uppercase tracking-widest">Expiry Date</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={handleExpiryChange}
                            className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-semibold text-cream-white/50 uppercase tracking-widest">CVV / CVN</label>
                          <input
                            type="password"
                            required
                            placeholder="•••"
                            value={cardCvv}
                            onChange={handleCvvChange}
                            maxLength={3}
                            className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}


                {/* UPI scan layout */}
                {paymentMethod === 'UPI' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 pt-1 text-center"
                  >
                    <div className="bg-[#2A2118] p-4 rounded-xl border border-white/5 flex flex-col items-center max-w-sm mx-auto">
                      <p className="text-[10px] text-golden-cheese font-bold uppercase tracking-wider mb-2">DYNAMIC GPAY-BHIM SECURED QR</p>
                      
                      {/* Dynamic SVG QR code */}
                      <div className="h-32 w-32 bg-white p-2 rounded-xl border-4 border-[#FFF8E7] shadow-inner relative flex items-center justify-center">
                        {/* Real feel QR graphic layout */}
                        <div className="grid grid-cols-5 gap-1.5 w-full h-full opacity-85">
                          {/* Anchor corners */}
                          <div className="bg-black rounded-sm border-2 border-white col-span-1 row-span-1 h-5 w-5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-black rounded-sm border-2 border-white col-span-1 row-span-1 h-5 w-5 ml-auto" />
                          
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />

                          <div className="bg-black rounded-sm border-2 border-white col-span-1 row-span-1 h-5 w-5 mt-auto" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-pizza-red rounded-full h-3 w-3 mx-auto" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />

                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#1A1A1A] rounded p-0.5" />
                          <div className="bg-[#2A2118] rounded p-0.5" />
                        </div>
                        {/* Center brand logo */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-pizza-red text-white text-[8px] font-black italic rounded px-1.5 py-0.5 shadow-md">300°</div>
                      </div>

                      <div className="mt-3 space-y-1.5 w-full">
                        <div className="flex justify-between text-[11px] px-2 text-cream-white/40">
                          <span>Merchant: 300 Degrees Pizza</span>
                          <span>Refresh in: <strong className="font-mono text-pizza-red">{qrCountdown}s</strong></span>
                        </div>
                        <div className="h-px bg-white/5 my-1" />
                        <p className="text-[10px] text-cream-white/70">Scan this code using Google Pay, PhonePe, Paytm or Mobikwik to pay <strong className="text-white">₹{grandTotal}</strong> instantly.</p>
                        
                        <div className="flex items-center gap-2 py-1 justify-center">
                          <input
                            type="checkbox"
                            id="qrchk"
                            checked={isQrScanned}
                            onChange={(e) => setIsQrScanned(e.target.checked)}
                            className="h-3.5 w-3.5 rounded bg-rich-espresso accent-pizza-red cursor-pointer"
                          />
                          <label htmlFor="qrchk" className="text-[10px] text-golden-cheese font-bold uppercase cursor-pointer select-none">I have completed scan on my phone</label>
                        </div>
                      </div>
                    </div>

                    <div className="relative flex py-2 items-center">
                      <div className="flex-grow border-t border-white/5"></div>
                      <span className="flex-shrink mx-4 text-cream-white/30 text-[9px] uppercase font-bold tracking-widest">Or enter Virtual UPI ID Address</span>
                      <div className="flex-grow border-t border-white/5"></div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-semibold text-cream-white/50 uppercase tracking-widest">Enter UPI VPA Address</label>
                      <input
                        type="text"
                        placeholder="naushad@okicici"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-[#2A2118] border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none placeholder-cream-white/20 font-mono"
                      />
                    </div>
                  </motion.div>
                )}


                {/* Cash/ काउंटर elements */}
                {paymentMethod === 'Cash' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-xl bg-[#2A2118] border border-white/5 text-center space-y-3"
                  >
                    <div className="h-10 w-10 bg-basil-green/10 rounded-full flex items-center justify-center text-basil-green mx-auto">
                      <Utensils className="h-5 w-5" />
                    </div>
                    {method === 'Delivery' ? (
                      <>
                        <h4 className="font-serif text-sm font-bold text-white">Cash on Delivery (COD) Selected</h4>
                        <p className="text-xs text-cream-white/60 max-w-sm mx-auto leading-relaxed">
                          Your pizza will be baked immediately! Pay <strong className="text-white font-mono">₹{grandTotal}</strong> in cash or scan driver QR when Ramesh reaches your doorstep. Please keep change ready.
                        </p>
                      </>
                    ) : (
                      <>
                        <h4 className="font-serif text-sm font-bold text-white">Counter Billing Selected</h4>
                        <p className="text-xs text-cream-white/60 max-w-sm mx-auto leading-relaxed">
                          Your pizza will be pre-cooked and fired hot and fresh. You can settle the bill of <strong className="text-white font-mono">₹{grandTotal}</strong> at the counter using card, cash or UPI when collecting.
                        </p>
                      </>
                    )}
                  </motion.div>
                )}


                {/* Form buttons */}
                <div className="pt-4 grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full py-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-white font-semibold uppercase tracking-wider text-xs transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="col-span-2 w-full py-4 bg-gradient-to-r from-pizza-red to-burnt-orange text-white rounded-xl font-bold uppercase tracking-wider text-xs shadow-xl active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Pay ₹{grandTotal} & Place Order</span>
                  </button>
                </div>
              </form>
            )}


            {/* STEP 3: Secure Checkout Handshake Simulator */}
            {step === 3 && (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
                
                {processingStatus === 'validating' && (
                  <motion.div
                    key="validating"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <Loader2 className="h-16 w-16 text-golden-cheese animate-spin mx-auto" />
                      <CreditCard className="h-6 w-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-lg font-bold text-white italic">Validating Secure Tunnel...</h4>
                      <p className="text-xs text-cream-white/50">Establishing SHA-512 handshake with merchant bank credentials.</p>
                    </div>
                  </motion.div>
                )}

                {processingStatus === 'authorizing' && (
                  <motion.div
                    key="authorizing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full bg-pizza-red/10 border-2 border-dashed border-pizza-red animate-spin mx-auto flex items-center justify-center" />
                      <ShieldCheck className="h-6 w-6 text-pizza-red absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-lg font-bold text-white italic">Authorizing payment amount...</h4>
                      <p className="text-xs text-cream-white/50">Sparing secure amount ₹{grandTotal} via PCI vaulted network.</p>
                    </div>
                  </motion.div>
                )}

                {processingStatus === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="h-16 w-16 bg-basil-green/20 rounded-full flex items-center justify-center text-basil-green mx-auto border border-basil-green/40 shadow-lg shadow-basil-green/10">
                      <CheckCircle className="h-8 w-8 animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-white italic">Payment Authorized Successfully!</h4>
                      <p className="text-xs text-basil-green font-semibold tracking-wide uppercase">Order Registered & Placed</p>
                      <p className="text-[11px] text-cream-white/50 max-w-xs mx-auto">
                        Your oven-firing schedule is booked. Redirecting to our live 300°C tracking lounge...
                      </p>
                    </div>
                  </motion.div>
                )}

              </div>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
