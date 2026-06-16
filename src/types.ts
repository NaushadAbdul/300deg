export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'wood-fired' | 'cheese-burst' | 'veg' | 'non-veg' | 'pasta-sides' | 'beverages';
  image: string;
  spicyLevel?: number; // 0, 1, 2, 3
  isChefSpecial?: boolean;
  isPopular?: boolean;
  tags?: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  image: string;
  orderType: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'pizza' | 'interior' | 'ingredients' | 'dining';
  image: string;
  description?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customization?: {
    size: 'Regular' | 'Medium' | 'Large';
    extraCheese: boolean;
    extraVeggies: boolean;
    crust?: string;
    sauce?: string;
    selectedToppings?: string[];
  };
}
