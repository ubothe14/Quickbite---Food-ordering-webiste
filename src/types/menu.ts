export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'snacks' | 'meals' | 'beverages' | 'desserts' | 'breakfast' | 'specials';
  image: string;
  prepTime: number;
  rating: number;
  isVeg: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'preparing' | 'ready' | 'completed';
  pickupTime: string;
  studentName: string;
  studentId: string;
  createdAt: Date;
}
