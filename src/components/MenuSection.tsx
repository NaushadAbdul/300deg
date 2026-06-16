import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Star, Coffee, Sliders, Check, ShoppingCart, Info, CheckSquare } from 'lucide-react';
import { MenuItem, CartItem } from '../types';

interface MenuSectionProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem, customization: { size: 'Regular' | 'Medium' | 'Large'; extraCheese: boolean; extraVeggies: boolean; crust?: string; sauce?: string; selectedToppings?: string[] }) => void;
}

export default function MenuSection({ menuItems, onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItemForCustomize, setSelectedItemForCustomize] = useState<MenuItem | null>(null);

  // Customization modal local states
  const [customSize, setCustomSize] = useState<'Regular' | 'Medium' | 'Large'>('Medium');
  const [extraCheese, setExtraCheese] = useState<boolean>(false);
  const [extraVeggies, setExtraVeggies] = useState<boolean>(false);
  
  // Extended modular customizations
  const [customCrust, setCustomCrust] = useState<string>('Classic Neapolitan');
  const [customSauce, setCustomSauce] = useState<string>('Classic San Marzano Marinara');
  const [checkedToppings, setCheckedToppings] = useState<string[]>([]);
  
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const CRUSTS = [
    { name: 'Classic Neapolitan', price: 0, desc: 'Traditionally light & airy charred edges' },
    { name: 'Stuffed Premium Cheese', price: 90, desc: 'Creamy mozzarella stuffed inside' },
    { name: 'Thin & Crispy Wheat', price: 40, desc: 'Extra crunchy lighter wheat flour' },
    { name: 'Gluten-Free Cauliflower', price: 110, desc: 'Healthy cauliflower alternative' }
  ];

  const SAUCES = [
    { name: 'Classic San Marzano Marinara', price: 0, desc: 'Organic sweet vine tomatoes & garlic' },
    { name: 'Creamy Alfredo White', price: 20, desc: 'Rich garlic-infused parmesan butter cream' },
    { name: 'Basil Pesto Infusion', price: 40, desc: 'Aromatic cold pressed pine nuts & basil' },
    { name: 'Spicy Guntur Hot Chilli', price: 30, desc: 'Local fiery Chilli spice oil base' }
  ];

  const PREMIUM_TOPPINGS = [
    { name: 'Extra Buffalo Mozzarella', price: 50 },
    { name: 'Cured Italian Pepperoni', price: 80 },
    { name: 'Clay Oven Chicken Tikka', price: 70 },
    { name: 'Sautéed Garlic Mushrooms', price: 30 },
    { name: 'Sweet Golden Corn', price: 25 },
    { name: 'Zesty Jalapeño Slices', price: 30 },
    { name: 'Fresh Italian Basil Leaves', price: 15 }
  ];

  const categories = [
    { id: 'all', label: 'All Delicacies' },
    { id: 'wood-fired', label: 'Wood Fired Pizzas' },
    { id: 'cheese-burst', label: 'Cheese Burst Specials' },
    { id: 'veg', label: 'Veg Pizzas' },
    { id: 'non-veg', label: 'Non-Veg Pizzas' },
    { id: 'pasta-sides', label: 'Pasta & Sides' },
    { id: 'beverages', label: 'Cafe Beverages' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const openCustomizeModal = (item: MenuItem) => {
    setSelectedItemForCustomize(item);
    setCustomSize('Medium');
    setExtraCheese(false);
    setExtraVeggies(false);
    setCustomCrust('Classic Neapolitan');
    setCustomSauce('Classic San Marzano Marinara');
    setCheckedToppings([]);
  };

  const handleAddWithCustomization = () => {
    if (selectedItemForCustomize) {
      onAddToCart(selectedItemForCustomize, {
        size: customSize,
        extraCheese,
        extraVeggies,
        crust: customCrust,
        sauce: customSauce,
        selectedToppings: checkedToppings
      });
      setJustAddedId(selectedItemForCustomize.id);
      setSelectedItemForCustomize(null);

      setTimeout(() => {
        setJustAddedId(null);
      }, 2000);
    }
  };

  // Quick Instant Add (Default Values)
  const handleInstantAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(item, {
      size: 'Medium',
      extraCheese: false,
      extraVeggies: false,
      crust: 'Classic Neapolitan',
      sauce: 'Classic San Marzano Marinara',
      selectedToppings: []
    });
    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 2000);
  };

  const getPriceForSize = (basePrice: number, size: 'Regular' | 'Medium' | 'Large') => {
    if (size === 'Regular') return basePrice - 50;
    if (size === 'Large') return basePrice + 120;
    return basePrice; // Medium is base price
  };

  const getCustomizedPrice = () => {
    if (!selectedItemForCustomize) return 0;
    let price = getPriceForSize(selectedItemForCustomize.price, customSize);
    
    // Add crust
    const chosenCrust = CRUSTS.find(c => c.name === customCrust);
    if (chosenCrust) price += chosenCrust.price;

    // Add sauce
    const chosenSauce = SAUCES.find(s => s.name === customSauce);
    if (chosenSauce) price += chosenSauce.price;

    // Add checked toppings
    checkedToppings.forEach((topName) => {
      const topData = PREMIUM_TOPPINGS.find(t => t.name === topName);
      if (topData) price += topData.price;
    });

    if (extraCheese) price += 40;
    if (extraVeggies) price += 30;
    return price;
  };

  return (
    <section id="menu" className="py-24 px-4 md:px-8 bg-rich-espresso relative">
      {/* Decorative Warm Oven Glow Backgrounds */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-burnt-orange/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-pizza-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Center Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-poppins text-xs font-bold tracking-widest text-[#FFB703] uppercase">
            Artisanal Feast
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight text-white mb-4 italic">
            Our Signature <span className="text-burnt-orange not-italic">Stone Oven</span> <span className="text-golden-cheese">Menu</span>
          </h2>
          <div className="h-1 w-24 bg-burnt-orange mx-auto rounded-full" />
          <p className="font-sans text-sm text-cream-white/70 leading-relaxed font-light italic">
            Charred blisters, bubbling cheese, fresh local ingredients. Every single recipe is tailored to perfection and fired inside our authentic 300°C stone heart oven.
          </p>
        </div>

        {/* Tabbed Categories Selector with Horizontal Scrolling */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-4 max-w-full no-scrollbar px-4 rounded-full bg-[#2A2118] border border-white/5 p-2 shadow-2xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-poppins text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-pizza-red to-burnt-orange text-white shadow-lg shadow-pizza-red/20 scale-102 font-bold'
                    : 'text-cream-white/70 hover:text-white hover:bg-rich-espresso/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl bg-[#2A2118] border border-white/5 overflow-hidden shadow-2xl hover:shadow-black/70 hover:border-white/10 transition-all flex flex-col justify-between"
                id={`menu-card-${item.id}`}
              >
                {/* Image Wrap Header */}
                <div className="relative overflow-hidden h-56 w-full bg-rich-espresso bg-cover bg-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle vignette layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-rich-espresso to-transparent" />

                  {/* Rating or Chef Special tags overlay */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {item.isChefSpecial && (
                      <span className="bg-gradient-to-r from-pizza-red to-burnt-orange text-white text-[10px] font-bold font-poppins px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 uppercase tracking-wide">
                        <Flame className="h-3 w-3 fill-white" />
                        Chef Special
                      </span>
                    )}
                    {item.isPopular && (
                      <span className="bg-golden-cheese text-rich-espresso text-[10px] font-bold font-poppins px-2.5 py-1 rounded-full shadow-lg flex items-center gap-0.5 uppercase tracking-wide">
                        <Star className="h-3 w-3 fill-rich-espresso" />
                        Popular Choice
                      </span>
                    )}
                  </div>

                  {/* Spicy rating tag overlay */}
                  {item.spicyLevel && item.spicyLevel > 0 && (
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-poppins px-2 py-1 rounded-full flex items-center gap-0.5">
                      <span className="text-pizza-red font-bold">🌶️ {'🌶️'.repeat(item.spicyLevel - 1)}</span>
                      <span className="text-cream-white/80 scale-90">Spicy</span>
                    </div>
                  )}

                  {/* Item Price Floating Tag */}
                  <div className="absolute bottom-4 right-4 bg-rich-espresso border border-white/10 text-golden-cheese px-3.5 py-1.5 rounded-full font-serif font-bold text-sm shadow-xl flex items-center gap-0.5">
                    <span className="text-[11px] font-sans font-normal text-cream-white/70">from</span>
                    <span>₹{item.price - 50}</span>
                  </div>
                </div>

                {/* Info Text Details */}
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-golden-cheese transition-colors italic">
                        {item.name}
                      </h3>
                      {/* Dietary dot indicator */}
                      <span className={`h-2.5 w-2.5 rounded-full mt-1.5 flex-shrink-0 ${
                        item.category === 'non-veg' ? 'bg-pizza-red' : 'bg-basil-green'
                      }`} title={item.category === 'non-veg' ? 'Non-Vegetarian' : 'Vegetarian'} />
                    </div>
                    <p className="font-sans text-xs text-cream-white/60 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {/* Tags List */}
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="text-[9px] font-poppins font-medium text-cream-white/50 bg-rich-espresso/80 border border-white/5 py-0.5 px-2 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Add to order actions bottom bar */}
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-rich-espresso/50">
                    <button
                      onClick={() => openCustomizeModal(item)}
                      className="py-2.5 px-3 rounded-lg bg-rich-espresso hover:bg-rich-espresso/80 text-cream-white font-poppins text-xs font-medium border border-burnt-orange/25 hover:border-burnt-orange/60 transition-all flex items-center justify-center gap-1 cursor-pointer"
                      title="Customize toppings and size"
                    >
                      <Sliders className="h-3.5 w-3.5 text-burnt-orange" />
                      <span>Customize</span>
                    </button>

                    <button
                      onClick={(e) => handleInstantAdd(item, e)}
                      className={`py-2.5 px-3 rounded-lg font-poppins text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                        justAddedId === item.id
                          ? 'bg-basil-green text-white scale-[1.01]'
                          : 'bg-pizza-red hover:bg-pizza-red/90 text-white shadow-md'
                      }`}
                      id={`btn-instant-add-${item.id}`}
                    >
                      {justAddedId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Quick Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Customized Popup Modal */}
        <AnimatePresence>
          {selectedItemForCustomize && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItemForCustomize(null)}
                className="fixed inset-0 z-[100] bg-black"
              />

              {/* Centered Modal Content Card */}
              <div className="fixed inset-0 z-[110] overflow-y-auto flex items-center justify-center p-4">
                <motion.div
                  initial={{ scale: 0.92, y: 30, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.92, y: 30, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="bg-warm-brown rounded-2xl max-w-lg w-full border border-burnt-orange/20 overflow-hidden shadow-2xl relative"
                  id="customization-modal"
                >
                  {/* Photo Head */}
                  <div className="relative h-44 bg-slate-900">
                    <img
                      src={selectedItemForCustomize.image}
                      alt={selectedItemForCustomize.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-warm-brown to-transparent" />
                    <button
                      onClick={() => setSelectedItemForCustomize(null)}
                      className="absolute top-4 right-4 h-8 w-8 rounded-full bg-rich-espresso/80 text-white hover:bg-pizza-red flex items-center justify-center font-bold font-poppins text-sm border border-burnt-orange/20 transition-colors"
                    >
                      ✕
                    </button>
                    <div className="absolute bottom-4 left-6">
                      <span className="font-poppins text-[10px] font-bold text-golden-cheese bg-rich-espresso px-2.5 py-1 rounded-md uppercase border border-burnt-orange/20">
                        {selectedItemForCustomize.category.replace('-', ' ')}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white mt-1.5 shadow-sm">
                        {selectedItemForCustomize.name}
                      </h3>
                    </div>
                  </div>

                  {/* Configuration Form options */}
                  <div className="p-6 space-y-5">
                    
                    {/* Scrollable container to prevent overflow */}
                    <div className="max-h-[280px] overflow-y-auto pr-1 space-y-5 scrollbar-thin">
                      
                      {/* Portion choice (Size) */}
                      <div className="space-y-2">
                        <label className="block font-poppins text-[10px] font-bold text-golden-cheese uppercase tracking-wider">
                          1. Choose Portion Size
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['Regular', 'Medium', 'Large'] as const).map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setCustomSize(sz)}
                              className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                                customSize === sz
                                  ? 'border-burnt-orange bg-burnt-orange/15 text-white font-bold'
                                  : 'border-rich-espresso bg-rich-espresso/40 text-cream-white/70 hover:border-burnt-orange/25'
                              }`}
                            >
                              <span className="font-poppins text-xs">{sz}</span>
                              <span className="font-sans text-[9px] text-cream-white/50 mt-0.5">
                                {sz === 'Regular'
                                  ? `₹${selectedItemForCustomize.price - 50}`
                                  : sz === 'Large'
                                  ? `₹${selectedItemForCustomize.price + 120}`
                                  : `₹${selectedItemForCustomize.price}`}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Crust Type */}
                      <div className="space-y-2">
                        <label className="block font-poppins text-[10px] font-bold text-golden-cheese uppercase tracking-wider">
                          2. Select Crust Sizzler
                        </label>
                        <div className="space-y-1.5">
                          {CRUSTS.map((cr) => (
                            <div
                              key={cr.name}
                              onClick={() => setCustomCrust(cr.name)}
                              className={`p-2 px-3 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                                customCrust === cr.name
                                  ? 'border-burnt-orange bg-burnt-orange/15 text-white'
                                  : 'border-rich-espresso bg-rich-espresso/40 hover:border-burnt-orange/20 text-cream-white/70'
                              }`}
                            >
                              <div>
                                <p className="font-sans text-xs font-semibold">{cr.name}</p>
                                <p className="text-[9px] text-cream-white/40">{cr.desc}</p>
                              </div>
                              <span className="font-sans text-xs font-bold text-[#FFB703]">
                                {cr.price > 0 ? `+₹${cr.price}` : 'Free'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sauce Base */}
                      <div className="space-y-2">
                        <label className="block font-poppins text-[10px] font-bold text-golden-cheese uppercase tracking-wider">
                          3. Select Sauce Base
                        </label>
                        <div className="space-y-1.5">
                          {SAUCES.map((sc) => (
                            <div
                              key={sc.name}
                              onClick={() => setCustomSauce(sc.name)}
                              className={`p-2 px-3 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                                customSauce === sc.name
                                  ? 'border-burnt-orange bg-burnt-orange/15 text-white'
                                  : 'border-rich-espresso bg-rich-espresso/40 hover:border-burnt-orange/20 text-cream-white/70'
                              }`}
                            >
                              <div>
                                <p className="font-sans text-xs font-semibold">{sc.name}</p>
                                <p className="text-[9px] text-cream-white/40">{sc.desc}</p>
                              </div>
                              <span className="font-sans text-xs font-bold text-[#FFB703]">
                                {sc.price > 0 ? `+₹${sc.price}` : 'Free'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Gourmet checkboxes Toppings */}
                      <div className="space-y-2">
                        <label className="block font-poppins text-[10px] font-bold text-golden-cheese uppercase tracking-wider">
                          4. Check Premium Ingredients
                        </label>
                        <div className="space-y-1.5">
                          {PREMIUM_TOPPINGS.map((tp) => {
                            const isChecked = checkedToppings.includes(tp.name);
                            return (
                              <div
                                key={tp.name}
                                onClick={() => {
                                  if (isChecked) {
                                    setCheckedToppings(checkedToppings.filter(item => item !== tp.name));
                                  } else {
                                    setCheckedToppings([...checkedToppings, tp.name]);
                                  }
                                }}
                                className={`p-2 px-3 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                                  isChecked
                                    ? 'border-burnt-orange bg-burnt-orange/15 text-white'
                                    : 'border-rich-espresso bg-rich-espresso/40 hover:border-burnt-orange/20 text-cream-white/70'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <div className={`h-4.5 w-4.5 rounded border flex items-center justify-center ${
                                    isChecked ? 'bg-pizza-red border-pizza-red text-white' : 'border-white/20'
                                  }`}>
                                    {isChecked && <Check className="h-3 w-3 text-white" />}
                                  </div>
                                  <span className="font-sans text-xs">{tp.name}</span>
                                </div>
                                <span className="font-sans text-xs font-bold text-golden-cheese">+₹{tp.price}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* Price Summary Footer */}
                    <div className="pt-4 border-t border-rich-espresso/55 flex items-center justify-between">
                      <div>
                        <p className="font-poppins text-[9px] text-cream-white/50 uppercase tracking-widest">Gourmet Subtotal</p>
                        <p className="font-serif text-2xl font-bold text-white">₹{getCustomizedPrice()}</p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedItemForCustomize(null)}
                          className="px-4 py-2.5 rounded-xl bg-rich-espresso border border-cream-white/10 hover:bg-rich-espresso/80 text-cream-white text-xs font-medium cursor-pointer"
                        >
                          Discard
                        </button>
                        <button
                          onClick={handleAddWithCustomization}
                          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pizza-red to-burnt-orange hover:brightness-110 font-poppins text-xs font-bold text-white shadow-lg flex items-center gap-2 cursor-pointer"
                        >
                          <ShoppingCart className="h-4 w-4" />
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
