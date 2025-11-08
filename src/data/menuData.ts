import { MenuItem } from '@/types/menu';

import vegPuff from '@/assets/veg-puff.jpg';
import samosa from '@/assets/samosa.jpg';
import cheeseSandwich from '@/assets/cheese-sandwich.jpg';
import maggi from '@/assets/maggi.jpg';
import paneerButterMasala from '@/assets/paneer-butter-masala.jpg';
import vegThali from '@/assets/veg-thali.jpg';
import friedRice from '@/assets/fried-rice.jpg';
import coldCoffee from '@/assets/cold-coffee.jpg';
import tea from '@/assets/tea.jpg';
import gulabJamun from '@/assets/gulab-jamun.jpg';
import momos from '@/assets/momos.jpg';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Veg Puff',
    description: 'Flaky puff with spicy vegetable stuffing',
    price: 20,
    category: 'snacks',
    image: vegPuff,
    prepTime: 5,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: '2',
    name: 'Samosa',
    description: 'Golden fried snack filled with potato and peas',
    price: 15,
    category: 'snacks',
    image: samosa,
    prepTime: 5,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: '3',
    name: 'Cheese Sandwich',
    description: 'Grilled bread with cheese and veggies',
    price: 40,
    category: 'snacks',
    image: cheeseSandwich,
    prepTime: 8,
    rating: 4.3,
    isVeg: true,
  },
  {
    id: '4',
    name: 'Maggi',
    description: 'Masala noodles cooked hot',
    price: 30,
    category: 'snacks',
    image: maggi,
    prepTime: 10,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: '5',
    name: 'Paneer Butter Masala with Naan',
    description: 'Creamy paneer curry with naan bread',
    price: 120,
    category: 'meals',
    image: paneerButterMasala,
    prepTime: 15,
    rating: 4.8,
    isVeg: true,
  },
  {
    id: '6',
    name: 'Veg Thali',
    description: 'Rice, dal, 2 sabzis, roti, and sweet',
    price: 100,
    category: 'meals',
    image: vegThali,
    prepTime: 12,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: '7',
    name: 'Fried Rice & Manchurian',
    description: 'Indo-Chinese combo meal',
    price: 90,
    category: 'meals',
    image: friedRice,
    prepTime: 15,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: '8',
    name: 'Cold Coffee',
    description: 'Iced coffee with whipped cream',
    price: 50,
    category: 'beverages',
    image: coldCoffee,
    prepTime: 5,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: '9',
    name: 'Tea',
    description: 'Classic cutting chai',
    price: 10,
    category: 'beverages',
    image: tea,
    prepTime: 3,
    rating: 4.4,
    isVeg: true,
  },
  {
    id: '10',
    name: 'Gulab Jamun',
    description: 'Soft sweet balls dipped in sugar syrup',
    price: 30,
    category: 'desserts',
    image: gulabJamun,
    prepTime: 5,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: '11',
    name: 'Momos',
    description: 'Steamed dumplings with spicy chutney',
    price: 40,
    category: 'specials',
    image: momos,
    prepTime: 12,
    rating: 4.9,
    isVeg: true,
  },
];
