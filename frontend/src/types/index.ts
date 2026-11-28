
export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "kitchen" | "admin";
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: number;
  calories: number;
  image: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface MealPlan {
  id: string;
  userId: string;
  weekStarting: string;
  meals: {
    day: string;
    breakfast: string;
    lunch: string;
    dinner: string;
  }[];
}

export interface CustomizedMeal {
  menuItemId: string;
  name: string;
  base: string;
  protein: string;
  spiceLevel: string;
  portion: string;
  extras: string[];
  quantity: number;
  price: number;
}

export type PaymentStatus =
  | "PENDING"
  | "PENDING_VERIFICATION"
  | "PAID"
  | "REJECTED"
  | "EXPIRED";

export interface Order {
  id: string;
  userId: string;
  items: CustomizedMeal[];
  totalAmount: number;
  orderStatus: string;
  paymentStatus: PaymentStatus;
}