import { MenuItem, Review, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Category: Wood Fired Pizzas
  {
    id: 'wf-margherita',
    name: '300° Classic Margherita',
    description: 'The standard of Naples. San Marzano tomato sauce, fresh mozzarella pearls, cold-pressed olive oil, and fresh garden basil cooked on our stone hearth.',
    price: 349,
    category: 'wood-fired',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000',
    isChefSpecial: true,
    isPopular: true,
    tags: ['Best Seller', 'Handmade Dough', 'Vegan Optional']
  },
  {
    id: 'wf-diavola',
    name: 'Diavola Piccante',
    description: 'For those who love fire. Spicy Calabrian salami, house-smoked pepperoni, red chilies, hot honey drizzle, fresh basil, and aged mozzarella.',
    price: 499,
    category: 'wood-fired',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000',
    spicyLevel: 3,
    isPopular: true,
    tags: ['Spicy', 'House Special']
  },
  {
    id: 'wf-artisan-peri',
    name: 'Wood-Fired Peri Peri Paneer',
    description: 'Smoky, charred wood-fired paneer cubes, roasted bell peppers, red onions, drippled with house peri-peri aioli and fresh microgreens.',
    price: 449,
    category: 'wood-fired',
    image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?q=80&w=1000',
    spicyLevel: 2,
    tags: ['Artisan']
  },
  {
    id: 'wf-quattro',
    name: 'Quattro Formaggi',
    description: 'A luxurious creamy blend of four premium gourmet cheeses: Mozzarella, Gorgonzola, Parmesan Shavings, and tender Goat Cheese, with white sauce basis.',
    price: 529,
    category: 'wood-fired',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=1000',
    isChefSpecial: true,
    tags: ['Cheese Lover', 'Eggless']
  },

  // Category: Cheese Burst Specials
  {
    id: 'cb-supreme',
    name: 'Bhavanipuram Cheese Burst Supreme',
    description: 'An explosive volcanic crust bubbling with liquid cheddar-mozzarella blend, topped with sweet corn rings, black olives, gold bell peppers, and jalapeños.',
    price: 549,
    category: 'cheese-burst',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000',
    isPopular: true,
    tags: ['Cheese Burst', 'Local Favorite']
  },
  {
    id: 'cb-ultimate-chicken',
    name: 'Ultimate Chicken BBQ Burst',
    description: 'Overflowing liquid-cheese stuffed crust carrying hickory-smoke grilled chicken chunks, caramelized sweet baby onions, and coriander sprigs.',
    price: 599,
    category: 'cheese-burst',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000',
    tags: ['Stuffed Crust', 'Satisfying']
  },

  // Category: Veg Pizzas
  {
    id: 'veg-garden',
    name: 'Garden Abundance Pizza',
    description: 'Loaded with crispy red bell peppers, gold sweet corn, juicy tomatoes, black olives, marinated baby corn, fresh basil leaves, and hand-shredded cheese.',
    price: 399,
    category: 'veg',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1000',
    isPopular: true,
    tags: ['100% Veg', 'Fresh Toppings']
  },
  {
    id: 'veg-pesto',
    name: 'Basil Pesto Infusion',
    description: 'Creamy cold-pressed basil-pine nut pesto base, roasted cherry tomatoes, black olive slices, soft block feta cheese, and peppery arugula greens.',
    price: 459,
    category: 'veg',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=1000',
    isChefSpecial: true,
    tags: ['Signature Pesto', 'Gourmet']
  },

  // Category: Non-Veg Pizzas
  {
    id: 'nv-pepperoni',
    name: '300° Premium Pepperoni Classico',
    description: 'Double cured pork pepperoni, premium mozzarella, our organic marinara sauce, and shaved Parmigiano-Reggiano, with a charred crispy edge.',
    price: 529,
    category: 'non-veg',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000',
    isPopular: true,
    tags: ['Best Seller', 'Traditional']
  },
  {
    id: 'nv-tikka',
    name: 'Andhra-Style Fiery Chicken Tikka',
    description: 'Vijayawada special spicy marinated clay-oven chicken tikka bites, thin lime onion rings, green capsicum, and premium cheese with guntur-chilli cream.',
    price: 499,
    category: 'non-veg',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000',
    spicyLevel: 2,
    isChefSpecial: true,
    tags: ['Spicy Indian Fusion', 'Popular Local']
  },

  // Category: Pasta & Sides
  {
    id: 'pt-alfredo',
    name: 'Smoked Garlic Alfredo Pasta',
    description: 'Tender Fettuccine pasta tossed in rich, velvety garlic parmesan butter sauce, charred mushrooms, and finished with fresh parsley flakes.',
    price: 299,
    category: 'pasta-sides',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=1000',
    isPopular: true,
    tags: ['Creamy', 'Italian Classic']
  },
  {
    id: 'sd-garlic-bread',
    name: 'Stuffed Double-Cheese Garlic Bread',
    description: 'Freshly baked artisanal bread stuffed with premium mozzarella, sweet corn kernels, garlic-infused butter, and secret Italian herb seasoning.',
    price: 189,
    category: 'pasta-sides',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=1000',
    tags: ['Must Try Sidedish']
  },

  // Category: Cafe Beverages
  {
    id: 'bv-capuccino',
    name: 'Artisanal Hearth Cappuccino',
    description: 'Masterfully extracted single-origin espresso shot, silky micro-foamed milk, decorated with delicate hand-drawn visual latte art.',
    price: 149,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000',
    tags: ['100% Arabica', 'Cafe Selection']
  },
  {
    id: 'bv-mojito',
    name: 'Basilicum Mint Cooler',
    description: 'A crisp, refreshing summer drink made from crushed garden mint, fresh sweet basil leaves, pressed limes, and club soda over crushed ice cubes.',
    price: 129,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000',
    tags: ['Zero Mocktail', 'Refreshing']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Anjali Sharma',
    rating: 5,
    date: '3 days ago',
    comment: 'Authentic stone-oven fire crust pizzerias are very rare in Vijayawada! The Margherita had perfect leoparding and the cheese pull is just phenomenal. The cozy lighting made my anniversary evening extremely beautiful.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200',
    orderType: 'Dine-In'
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    rating: 5,
    date: '1 week ago',
    comment: 'Oh my word, the Bhavanipuram Cheese Burst is incredibly delicious. Literally stuffed with cheese and very generous toppings of corn and jalapenos. Outstanding customer service, very pleasant behavior.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200',
    orderType: 'Takeaway'
  },
  {
    id: 'rev-3',
    name: 'Sai Kiran Vardhan',
    rating: 4.8,
    date: '2 weeks ago',
    comment: 'Tried the Andhra-Style Fiery Chicken Tikka Pizza. The perfect combination of spicy clay-oven tikka and classic Italian woodfired crust. High quality, excellent values, definitely coming back with family!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200',
    orderType: 'Dine-In'
  },
  {
    id: 'rev-4',
    name: 'Priya Nambiar',
    rating: 5,
    date: '1 month ago',
    comment: 'A hidden artisanal gem in Bhavanipuram Swathi Road! Cozy cafe environment with fantastic coffee & woodfired pizzas. I highly recommend the stuffed garlic bread and Basilicum Mint cooler.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200',
    orderType: 'Dine-In'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Wood-Fired Hearth Action',
    category: 'ingredients',
    image: 'https://images.unsplash.com/photo-1542444459-db37a5da9d5f?q=80&w=800',
    description: 'Cooked at exactly 300° Celsius on stone oven slate for that signature airy charred crust.'
  },
  {
    id: 'gal-2',
    title: 'Signature Pizzeria Dough Stretch',
    category: 'ingredients',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=800',
    description: 'Our standard 48-hour slow proofing process guarantees light and crispy artisanal dough.'
  },
  {
    id: 'gal-3',
    title: 'Cozy Warm Pizzeria Dining Ambient',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800',
    description: 'Rustic brick walls with soft Edison ambient bulbs, perfect for dates and friends.'
  },
  {
    id: 'gal-4',
    title: 'Margherita Cheese Pulling Detail',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800',
    description: 'Pure buffalo mozzarella melting and pulling straight from our firing oven.'
  },
  {
    id: 'gal-5',
    title: 'Cafe Espresso Brewing',
    category: 'dining',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800',
    description: 'Premium organic Arabica beans ground fresh for every single cappuccino.'
  },
  {
    id: 'gal-6',
    title: 'Happy Pizzeria Customers Eating',
    category: 'dining',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    description: 'We host precious family gatherings, pizza parties, birthday celebrations, and work sessions.'
  }
];

export const STATISTICS = [
  { label: 'Customer Reviews', value: 189, postfix: '+', subtext: 'Happy customers' },
  { label: 'Average Rating', value: 4.7, postfix: '★', subtext: 'Top rated in city' },
  { label: 'Fresh Ingredients', value: 100, postfix: '%', subtext: 'No preservatives' },
  { label: 'Oven Oven Flame Heat', value: 300, postfix: '°C', subtext: 'Authentic stone fire' }
];

export const BUSINESS_INFO = {
  name: '300 Degrees Authentic Pizzeria',
  phone1: '+91 9494763686',
  phone2: '+91 9550788755',
  email: 'hello@300degreespizza.com',
  address: '1st Floor, 75-8-5, Swathi Theatre Road, Opposite DBS Bank, Bhavanipuram, Housing Board Colony, Vijayawada, Andhra Pradesh 520012',
  rating: 4.7,
  reviewsCount: 189,
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    whatsapp1: 'https://wa.me/919494763686',
    whatsapp2: 'https://wa.me/919550788755'
  }
};
