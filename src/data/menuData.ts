import { MenuItem } from "@/types/menu";

// 🖼️ Images (you can replace with your own or use placeholders)
import vegPuff from "@/assets/veg-puff.jpg";
import samosa from "@/assets/samosa.jpg";
import cheeseSandwich from "@/assets/cheese-sandwich.jpg";
import maggi from "@/assets/maggi.jpg";
import paneerButterMasala from "@/assets/paneer-butter-masala.jpg";
import vegThali from "@/assets/veg-thali.jpg";
import friedRice from "@/assets/fried-rice.jpg";
import coldCoffee from "@/assets/cold-coffee.jpg";
import tea from "@/assets/tea.jpg";
import gulabJamun from "@/assets/gulab-jamun.jpg";
import momos from "@/assets/momos.jpg";

// Additional Images (add in /src/assets/)
import idli from "@/assets/idli.jpg";
import dosa from "@/assets/dosa.jpg";
import uttapam from "@/assets/uttapam.jpg";
import meduVada from "@/assets/medu-vada.jpg";
import puriBhaji from "@/assets/puri-bhaji.jpg";
import paneerRoll from "@/assets/paneer-roll.jpg";
import chickenRoll from "@/assets/chicken-roll.jpg";
import paratha from "@/assets/paratha.jpg";
import poha from "@/assets/poha.jpg";
import upma from "@/assets/upma.jpg";
import lassi from "@/assets/lassi.jpg";
import mangoShake from "@/assets/mango-shake.jpg";
import roseMilk from "@/assets/rose-milk.jpg";
import brownie from "@/assets/brownie.jpg";
import rasgulla from "@/assets/rasgulla.jpg";
import icecream from "@/assets/icecream.jpg";
import samosaChaat from "@/assets/samosa-chaat.jpg";
import springRoll from "@/assets/spring-roll.jpg";
import paneerTikka from "@/assets/paneer-tikka.jpg";
import chickenBiryani from "@/assets/chicken-biryani.jpg";
import eggCurry from "@/assets/egg-curry.jpg";
import butterChicken from "@/assets/butter-chicken.jpg";
import chickenFriedRice from "@/assets/chicken-fried-rice.jpg";
import fishCurry from "@/assets/fish-curry.jpg";
import chicken65 from "@/assets/chicken-65.jpg";
import eggRoll from "@/assets/egg-roll.jpg";
import vegBiryani from "@/assets/veg-biryani.jpg";
import pavBhaji from "@/assets/pav-bhaji.jpg";
import sandwichGrill from "@/assets/sandwich-grill.jpg";
import pizza from "@/assets/pizza.jpg";
import noodles from "@/assets/noodles.jpg";

export const menuItems: MenuItem[] = [
  // 🌯 Snacks
  {
    id: "1",
    name: "Veg Puff",
    description: "Flaky puff with spicy vegetable stuffing",
    price: 20,
    category: "snacks",
    image: vegPuff,
    prepTime: 5,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "2",
    name: "Samosa",
    description: "Golden fried snack filled with potato and peas",
    price: 15,
    category: "snacks",
    image: samosa,
    prepTime: 5,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "3",
    name: "Cheese Sandwich",
    description: "Grilled bread with cheese and veggies",
    price: 40,
    category: "snacks",
    image: cheeseSandwich,
    prepTime: 8,
    rating: 4.3,
    isVeg: true,
  },
  {
    id: "4",
    name: "Maggi",
    description: "Masala noodles cooked hot",
    price: 30,
    category: "snacks",
    image: maggi,
    prepTime: 10,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "5",
    name: "Paneer Roll",
    description: "Grilled roll stuffed with paneer and veggies",
    price: 60,
    category: "snacks",
    image: paneerRoll,
    prepTime: 10,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "6",
    name: "Spring Roll",
    description: "Crispy fried roll with noodles & veggies inside",
    price: 45,
    category: "snacks",
    image: springRoll,
    prepTime: 8,
    rating: 4.4,
    isVeg: true,
  },
  {
    id: "7",
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated in spicy masala",
    price: 80,
    category: "snacks",
    image: paneerTikka,
    prepTime: 12,
    rating: 4.8,
    isVeg: true,
  },
  {
    id: "8",
    name: "Chicken Roll",
    description: "Spicy chicken wrapped in paratha",
    price: 70,
    category: "snacks",
    image: chickenRoll,
    prepTime: 10,
    rating: 4.5,
    isVeg: false,
  },

  // 🍛 Meals
  {
    id: "9",
    name: "Paneer Butter Masala with Naan",
    description: "Creamy paneer curry with naan bread",
    price: 120,
    category: "meals",
    image: paneerButterMasala,
    prepTime: 15,
    rating: 4.8,
    isVeg: true,
  },
  {
    id: "10",
    name: "Veg Thali",
    description: "Rice, dal, 2 sabzis, roti, and sweet",
    price: 100,
    category: "meals",
    image: vegThali,
    prepTime: 12,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "11",
    name: "Fried Rice & Manchurian",
    description: "Indo-Chinese combo meal",
    price: 90,
    category: "meals",
    image: friedRice,
    prepTime: 15,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "12",
    name: "Puri Bhaji",
    description: "Maharashtrian-style puri with potato curry",
    price: 60,
    category: "meals",
    image: puriBhaji,
    prepTime: 10,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "13",
    name: "Veg Biryani",
    description: "Aromatic basmati rice with mixed vegetables & spices",
    price: 100,
    category: "meals",
    image: vegBiryani,
    prepTime: 15,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "14",
    name: "Butter Chicken",
    description: "Creamy tomato-based chicken curry",
    price: 140,
    category: "meals",
    image: butterChicken,
    prepTime: 20,
    rating: 4.9,
    isVeg: false,
  },
  {
    id: "15",
    name: "Fish Curry",
    description: "Tangy fish curry served with rice",
    price: 130,
    category: "meals",
    image: fishCurry,
    prepTime: 18,
    rating: 4.7,
    isVeg: false,
  },
  {
    id: "16",
    name: "Chicken Fried Rice",
    description: "Fried rice with chicken chunks & spring onions",
    price: 120,
    category: "meals",
    image: chickenFriedRice,
    prepTime: 12,
    rating: 4.7,
    isVeg: false,
  },

  // 🍹 Beverages
  {
    id: "17",
    name: "Cold Coffee",
    description: "Iced coffee with whipped cream",
    price: 50,
    category: "beverages",
    image: coldCoffee,
    prepTime: 5,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "18",
    name: "Tea",
    description: "Classic cutting chai",
    price: 10,
    category: "beverages",
    image: tea,
    prepTime: 3,
    rating: 4.4,
    isVeg: true,
  },
  {
    id: "19",
    name: "Lassi",
    description: "Sweet Punjabi-style yogurt drink",
    price: 40,
    category: "beverages",
    image: lassi,
    prepTime: 5,
    rating: 4.8,
    isVeg: true,
  },
  {
    id: "20",
    name: "Mango Shake",
    description: "Fresh mango blended with milk & dry fruits",
    price: 60,
    category: "beverages",
    image: mangoShake,
    prepTime: 5,
    rating: 4.9,
    isVeg: true,
  },
  {
    id: "21",
    name: "Rose Milk",
    description: "Refreshing chilled rose-flavored milk",
    price: 35,
    category: "beverages",
    image: roseMilk,
    prepTime: 3,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "22",
    name: "Poha",
    description: "Light breakfast dish with flattened rice, onions & peanuts",
    price: 35,
    category: "meals",
    image: poha,
    prepTime: 7,
    rating: 4.4,
    isVeg: true,
  },

  // 🍬 Desserts
  {
    id: "23",
    name: "Gulab Jamun",
    description: "Soft sweet balls dipped in sugar syrup",
    price: 30,
    category: "desserts",
    image: gulabJamun,
    prepTime: 5,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "24",
    name: "Rasgulla",
    description: "Spongy cheese balls soaked in syrup",
    price: 35,
    category: "desserts",
    image: rasgulla,
    prepTime: 5,
    rating: 4.8,
    isVeg: true,
  },
  {
    id: "25",
    name: "Brownie",
    description: "Rich chocolate brownie served warm",
    price: 70,
    category: "desserts",
    image: brownie,
    prepTime: 8,
    rating: 4.9,
    isVeg: true,
  },
  {
    id: "26",
    name: "Ice Cream Cup",
    description: "Classic vanilla or chocolate ice cream cup",
    price: 40,
    category: "desserts",
    image: icecream,
    prepTime: 3,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "27",
    name: "Samosa Chaat",
    description: "Crispy samosa topped with chutney & curd",
    price: 45,
    category: "snacks",
    image: samosaChaat,
    prepTime: 8,
    rating: 4.8,
    isVeg: true,
  },

  // 🥞 South Indian
  {
    id: "28",
    name: "Idli Sambar",
    description: "Soft idlis with hot sambar and chutney",
    price: 40,
    category: "specials",
    image: idli,
    prepTime: 8,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "29",
    name: "Masala Dosa",
    description: "Crispy dosa with spiced potato filling",
    price: 60,
    category: "specials",
    image: dosa,
    prepTime: 10,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "30",
    name: "Uttapam",
    description: "Thick dosa topped with onions and tomatoes",
    price: 55,
    category: "specials",
    image: uttapam,
    prepTime: 9,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "31",
    name: "Medu Vada",
    description: "Crispy lentil doughnuts served with chutney",
    price: 50,
    category: "specials",
    image: meduVada,
    prepTime: 9,
    rating: 4.4,
    isVeg: true,
  },

  // 🍗 Non-Veg Specials
  {
    id: "32",
    name: "Chicken 65",
    description: "Spicy fried chicken pieces in South Indian style",
    price: 110,
    category: "specials",
    image: chicken65,
    prepTime: 12,
    rating: 4.8,
    isVeg: false,
  },
  {
    id: "33",
    name: "Chicken Biryani",
    description: "Fragrant rice with marinated chicken & spices",
    price: 150,
    category: "specials",
    image: chickenBiryani,
    prepTime: 20,
    rating: 4.9,
    isVeg: false,
  },
  {
    id: "34",
    name: "Egg Curry",
    description: "Boiled eggs simmered in spicy onion-tomato gravy",
    price: 90,
    category: "meals",
    image: eggCurry,
    prepTime: 12,
    rating: 4.5,
    isVeg: false,
  },
  {
    id: "35",
    name: "Egg Roll",
    description: "Paratha roll stuffed with omelet and onions",
    price: 60,
    category: "snacks",
    image: eggRoll,
    prepTime: 8,
    rating: 4.6,
    isVeg: false,
  },

  // 🍕 Extras
  {
    id: "36",
    name: "Pav Bhaji",
    description: "Spicy mashed veggies served with buttered pav",
    price: 70,
    category: "meals",
    image: pavBhaji,
    prepTime: 10,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "37",
    name: "Grilled Sandwich",
    description: "Toasted sandwich with cheese and veggies",
    price: 50,
    category: "snacks",
    image: sandwichGrill,
    prepTime: 6,
    rating: 4.5,
    isVeg: true,
  },
  {
    id: "38",
    name: "Cheese Pizza",
    description: "Mini pizza with mozzarella cheese and veggies",
    price: 100,
    category: "snacks",
    image: pizza,
    prepTime: 12,
    rating: 4.7,
    isVeg: true,
  },
  {
    id: "39",
    name: "Veg Noodles",
    description: "Hakka noodles stir-fried with vegetables",
    price: 80,
    category: "meals",
    image: noodles,
    prepTime: 10,
    rating: 4.6,
    isVeg: true,
  },
  {
    id: "40",
    name: "Momos",
    description: "Steamed dumplings with spicy chutney",
    price: 40,
    category: "specials",
    image: momos,
    prepTime: 12,
    rating: 4.9,
    isVeg: true,
  },
];
