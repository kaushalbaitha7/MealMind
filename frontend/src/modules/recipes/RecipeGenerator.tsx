
import { useState } from "react";
import {
  Search,
  Clock,
  Flame,
  ChefHat,
  Sparkles,
  X,
  Utensils,
  Heart,
  BookOpen,
} from "lucide-react";

type Recipe = {
  name: string;
  ingredients: string[];
  detailedIngredients: string[];
  cuisine: string;
  category: string;
  time: number;
  calories: number;
  protein: number;
  image: string;
  description: string;
  instructions: string[];
};

const recipes: Recipe[] = [
  {
    name: "Paneer Butter Masala",
    ingredients: ["paneer", "tomato", "onion", "butter", "cream"],
    detailedIngredients: [
      "Paneer 250 g, cubed",
      "Tomatoes 3 medium, chopped",
      "Onion 1 medium, chopped",
      "Cashews 10",
      "Butter 2 tbsp",
      "Oil 1 tbsp",
      "Ginger-garlic paste 1 tbsp",
      "Kashmiri chilli powder 1 tsp",
      "Turmeric 1/4 tsp",
      "Coriander powder 1 tsp",
      "Garam masala 1/2 tsp",
      "Kasuri methi 1 tsp, crushed",
      "Fresh cream 3 tbsp",
      "Water 1/2 to 3/4 cup",
      "Salt 3/4 tsp or to taste",
      "Sugar 1/2 tsp (optional)",
      "Fresh coriander 2 tbsp",
    ],
    cuisine: "Indian",
    category: "Dinner",
    time: 30,
    calories: 420,
    protein: 18,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    description: "Creamy and rich North Indian paneer curry.",
    instructions: [
      "Heat 1 tsp oil in a pan. Add onion and sauté on medium heat for 3–4 minutes until soft.",
      "Add tomatoes and cashews; cook for 5–6 minutes until tomatoes soften. Add a splash of water if the pan becomes dry.",
      "Cool slightly, blend to a completely smooth paste, and keep aside.",
      "In the same pan heat butter and remaining oil on low-medium heat. Add ginger-garlic paste and cook for 30 seconds.",
      "Add chilli powder, turmeric and coriander powder. Stir for 10 seconds; add 2 tbsp water so the spices do not burn.",
      "Add the blended gravy, salt and 1/2 cup water. Simmer gently for 5–7 minutes, stirring occasionally.",
      "Add paneer cubes and cook for 3–4 minutes. Stir in cream, garam masala, crushed kasuri methi and optional sugar. Do not boil hard after adding cream.",
      "Taste and adjust salt or water. Garnish with coriander and serve with roti, naan or rice.",
    ],
  },
  {
    name: "Vegetable Rice Bowl",
    ingredients: ["rice", "carrot", "peas", "onion"],
    detailedIngredients: [
      "Cooked rice 2 cups (about 1 cup raw rice)",
      "Carrot 1 small, diced",
      "Green peas 1/2 cup",
      "Onion 1 small, sliced",
      "Capsicum 1/2, diced",
      "Oil 1 tbsp",
      "Garlic 2 cloves, chopped",
      "Soy sauce 1 tbsp",
      "Black pepper 1/4 tsp",
      "Salt 1/4 tsp, adjust to taste",
      "Water for cooking rice, as required",
      "Spring onion 1 tbsp (optional)",
    ],
    cuisine: "Asian",
    category: "Lunch",
    time: 20,
    calories: 350,
    protein: 9,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    description: "A colourful and balanced vegetable rice bowl.",
    instructions: [
      "Rinse rice 2–3 times. Cook with water according to the rice packet or usual method until just tender. Spread on a plate to cool so the grains stay separate.",
      "Heat oil in a wide pan or wok on medium-high heat. Add garlic and onion; stir-fry for 1 minute.",
      "Add carrot and peas with 2 tbsp water. Cover for 2–3 minutes until nearly tender.",
      "Add capsicum and stir-fry uncovered for another 2 minutes. Keep vegetables slightly crisp.",
      "Add cooked rice, soy sauce, pepper and a little salt. Toss gently on high heat for 2 minutes.",
      "Taste before adding more salt because soy sauce is salty. Garnish with spring onion and serve warm.",
    ],
  },
  {
    name: "Fresh Avocado Toast",
    ingredients: ["bread", "avocado", "tomato", "lemon"],
    detailedIngredients: [
      "Bread 2 slices",
      "Ripe avocado 1 medium",
      "Tomato 1 small, sliced",
      "Lemon juice 1 tsp",
      "Black pepper 1/8 tsp",
      "Salt 1/8 tsp or to taste",
      "Olive oil 1 tsp (optional)",
      "Chilli flakes 1/4 tsp (optional)",
    ],
    cuisine: "Continental",
    category: "Breakfast",
    time: 15,
    calories: 310,
    protein: 8,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
    description: "Quick and fresh avocado toast.",
    instructions: [
      "Wash the tomato and cut it into thin slices. Cut the avocado, remove the stone and scoop the flesh into a bowl.",
      "Mash avocado with lemon juice, salt and black pepper. Leave a few small chunks for texture.",
      "Toast bread in a toaster or on a dry pan over medium heat until golden on both sides.",
      "Spread the avocado mixture evenly over the warm toast.",
      "Arrange tomato slices on top. Finish with olive oil or chilli flakes if desired and eat immediately.",
    ],
  },
  {
    name: "Vegetable Pasta",
    ingredients: ["pasta", "tomato", "onion", "capsicum", "cheese"],
    detailedIngredients: [
      "Pasta 200 g",
      "Tomatoes 2 large, finely chopped or 1 cup passata",
      "Onion 1 small, chopped",
      "Capsicum 1/2, diced",
      "Garlic 3 cloves, minced",
      "Olive oil 1 tbsp",
      "Butter 1 tbsp",
      "Chilli flakes 1/2 tsp",
      "Dried oregano 1 tsp",
      "Black pepper 1/4 tsp",
      "Salt 1 tsp for pasta water plus to taste",
      "Water 2 litres for boiling pasta",
      "Grated cheese 1/3 cup",
      "Pasta water 1/2 cup, reserved",
    ],
    cuisine: "Italian",
    category: "Dinner",
    time: 25,
    calories: 390,
    protein: 13,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
    description: "Italian-style pasta with fresh vegetables.",
    instructions: [
      "Bring 2 litres water to a boil in a large pot. Add 1 tsp salt and pasta. Cook until just tender according to packet instructions; reserve 1/2 cup pasta water, then drain.",
      "Heat olive oil and butter in a pan on medium heat. Add garlic and onion; sauté for 2 minutes without browning the garlic.",
      "Add capsicum and cook for 2 minutes. Add tomatoes, chilli flakes, oregano, pepper and 1/4 tsp salt.",
      "Cook the sauce for 6–8 minutes until thick. Add a little reserved pasta water if it becomes too dry.",
      "Add drained pasta and toss for 1–2 minutes so the sauce coats every piece. Taste and adjust salt.",
      "Turn off the heat, mix in cheese and serve hot.",
    ],
  },
  {
    name: "Masala Dosa",
    ingredients: ["rice", "potato", "onion", "chilli"],
    detailedIngredients: [
      "Dosa batter 2 cups",
      "Potatoes 3 medium",
      "Onion 1 medium, thinly sliced",
      "Green chilli 1, chopped",
      "Mustard seeds 1/2 tsp",
      "Urad dal 1 tsp",
      "Curry leaves 8",
      "Turmeric 1/4 tsp",
      "Oil 2 tbsp",
      "Salt 3/4 tsp or to taste",
      "Water 1/4 cup for masala",
      "Coriander leaves 2 tbsp",
    ],
    cuisine: "Indian",
    category: "Breakfast",
    time: 30,
    calories: 320,
    protein: 7,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
    description: "Crispy dosa filled with spiced potato.",
    instructions: [
      "Boil potatoes until completely tender. Cool, peel and roughly mash them.",
      "Heat 1 tbsp oil in a pan. Add mustard seeds; when they crackle add urad dal and curry leaves.",
      "Add onion and green chilli; sauté for 3 minutes until onion softens. Add turmeric and salt.",
      "Add mashed potato and 1/4 cup water. Mix and cook for 3 minutes until the filling is moist but not runny. Finish with coriander.",
      "Heat a flat dosa tawa on medium-high. Wipe lightly with oil and pour a ladle of batter in the centre. Spread in widening circles into a thin dosa.",
      "Drizzle a little oil around the edge. Cook until the underside is golden and crisp. Place potato filling in the centre, fold and serve with chutney or sambar.",
    ],
  },
  {
    name: "Chickpea Salad",
    ingredients: ["chickpeas", "tomato", "cucumber", "onion", "lemon"],
    detailedIngredients: [
      "Cooked chickpeas 1 1/2 cups",
      "Cucumber 1/2 medium, diced",
      "Tomato 1 medium, deseeded and diced",
      "Onion 1/4 small, finely chopped",
      "Lemon juice 1 tbsp",
      "Olive oil 1 tsp",
      "Roasted cumin powder 1/4 tsp",
      "Black pepper 1/8 tsp",
      "Salt 1/3 tsp or to taste",
      "Fresh coriander 2 tbsp",
    ],
    cuisine: "Continental",
    category: "Lunch",
    time: 15,
    calories: 280,
    protein: 14,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    description: "Refreshing protein-rich chickpea salad.",
    instructions: [
      "If using dried chickpeas, soak 1/2 cup overnight and pressure-cook until soft; drain and cool. Canned chickpeas should be rinsed and drained.",
      "Wash and dice cucumber and tomato. Finely chop onion and coriander.",
      "In a small bowl whisk lemon juice, olive oil, cumin powder, pepper and salt.",
      "Place chickpeas and vegetables in a mixing bowl. Pour over the dressing.",
      "Toss gently and taste; adjust lemon or salt. Rest for 5 minutes and serve chilled or at room temperature.",
    ],
  },
  {
    name: "Vegetable Fried Rice",
    ingredients: ["rice", "carrot", "beans", "capsicum", "soy sauce"],
    detailedIngredients: [
      "Cold cooked rice 3 cups (about 1 cup raw rice)",
      "Carrot 1 small, finely diced",
      "French beans 8, finely chopped",
      "Capsicum 1/2, diced",
      "Spring onion 2 tbsp",
      "Garlic 3 cloves, minced",
      "Oil 1 1/2 tbsp",
      "Soy sauce 1 tbsp",
      "Vinegar 1 tsp (optional)",
      "Black pepper 1/4 tsp",
      "Salt 1/4 tsp or to taste",
      "Water 2 tbsp if vegetables need steaming",
    ],
    cuisine: "Asian",
    category: "Lunch",
    time: 20,
    calories: 330,
    protein: 8,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
    description: "Classic stir-fried rice with vegetables.",
    instructions: [
      "Cook rice ahead and cool completely; refrigerated day-old rice works best. Break up any lumps with a fork.",
      "Heat oil in a wok on high heat. Add garlic and the white part of spring onion; stir for 20 seconds.",
      "Add carrot and beans. Stir-fry for 2 minutes. If they are too firm, add 2 tbsp water and cover for 1 minute.",
      "Add capsicum and stir-fry for another minute. Keep the vegetables slightly crunchy.",
      "Add cold rice, soy sauce, vinegar, pepper and a small amount of salt. Toss on high heat for 2–3 minutes.",
      "Taste before adding more salt. Add spring onion greens and serve immediately.",
    ],
  },
  {
    name: "Banana Pancakes",
    ingredients: ["banana", "flour", "milk", "egg", "honey"],
    detailedIngredients: [
      "Ripe banana 1 large",
      "All-purpose flour 3/4 cup",
      "Milk 1/2 cup",
      "Egg 1",
      "Baking powder 1 tsp",
      "Sugar 1 tsp (optional)",
      "Salt 1 small pinch",
      "Butter or oil 1 tbsp for pan",
      "Honey 1 tbsp for serving",
      "Water 1–2 tbsp only if batter is too thick",
    ],
    cuisine: "Continental",
    category: "Breakfast",
    time: 20,
    calories: 340,
    protein: 10,
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
    description: "Soft pancakes with natural banana sweetness.",
    instructions: [
      "Mash the banana smoothly in a bowl. Whisk in egg and milk.",
      "In another bowl combine flour, baking powder, sugar and a pinch of salt.",
      "Fold dry ingredients into the banana mixture until just combined. Add 1 tbsp water only if the batter is too thick; do not overmix.",
      "Heat a non-stick pan on low-medium heat and lightly grease with butter or oil.",
      "Pour about 1/4 cup batter for each pancake. Cook until bubbles appear and the edges look set, about 2 minutes.",
      "Flip and cook the other side for 1–2 minutes until golden and cooked through. Serve with honey and sliced banana.",
    ],
  },
  {
    name: "Aloo Paratha",
    ingredients: ["potato", "flour", "onion", "chilli", "curd"],
    detailedIngredients: [
      "Whole-wheat flour 1 1/2 cups",
      "Water about 1/2 cup, added gradually",
      "Salt 1/2 tsp for dough",
      "Potatoes 3 medium, boiled and mashed",
      "Onion 1 small, finely chopped",
      "Green chilli 1, chopped",
      "Cumin powder 1/2 tsp",
      "Coriander powder 1/2 tsp",
      "Garam masala 1/4 tsp",
      "Red chilli powder 1/4 tsp",
      "Amchur 1/2 tsp",
      "Fresh coriander 2 tbsp",
      "Salt 1/2 tsp for filling, or to taste",
      "Ghee or oil 2 tbsp for cooking",
    ],
    cuisine: "Indian",
    category: "Breakfast",
    time: 30,
    calories: 360,
    protein: 9,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700",
    description: "Indian stuffed flatbread with potato filling.",
    instructions: [
      "Mix flour and 1/2 tsp salt. Add water little by little and knead into a soft, smooth dough. Cover and rest for 15 minutes.",
      "Combine mashed potato, onion, chilli, cumin, coriander powder, garam masala, chilli powder, amchur, coriander and filling salt. Mix without leaving large lumps.",
      "Divide dough and filling into 6 equal portions. Roll one dough ball into a small circle.",
      "Place one portion of filling in the centre. Bring edges together, seal and dust lightly with flour.",
      "Gently roll into a 6–7 inch circle. Use light pressure so the filling does not tear through.",
      "Cook on a hot tawa over medium heat. Flip when small bubbles appear; spread 1/2 tsp ghee or oil on each side and cook until golden spots form.",
      "Serve hot with curd, pickle or butter.",
    ],
  },
  {
    name: "Tomato Soup",
    ingredients: ["tomato", "onion", "garlic", "butter"],
    detailedIngredients: [
      "Tomatoes 5 medium, chopped",
      "Onion 1/2 medium, chopped",
      "Garlic 2 cloves",
      "Butter 1 tbsp",
      "Oil 1 tsp",
      "Water or vegetable stock 1 1/2 cups",
      "Black pepper 1/4 tsp",
      "Salt 1/2 tsp or to taste",
      "Sugar 1/2 tsp (optional, balances acidity)",
      "Cornflour 1 tsp mixed with 1 tbsp cold water (optional)",
      "Fresh cream 1 tbsp (optional)",
    ],
    cuisine: "Continental",
    category: "Snacks",
    time: 20,
    calories: 150,
    protein: 4,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=700",
    description: "Warm and comforting tomato soup.",
    instructions: [
      "Heat oil and half the butter in a saucepan on medium heat. Add onion and garlic; sauté for 2 minutes.",
      "Add chopped tomatoes, salt and 1/2 cup water. Cover and simmer for 10–12 minutes until tomatoes are very soft.",
      "Cool slightly and blend until smooth. For a silky soup, pass the puree through a sieve.",
      "Return puree to the pan. Add remaining water or stock and simmer for 4–5 minutes.",
      "Add pepper and optional sugar. If thicker soup is preferred, stir in the cornflour slurry and simmer for 2 minutes.",
      "Turn off heat and stir in remaining butter and optional cream. Taste and adjust salt. Serve warm.",
    ],
  },
  {
    name: "Palak Paneer",
    ingredients: ["spinach", "paneer", "onion", "tomato", "cream"],
    detailedIngredients: [
      "Spinach 250 g, washed",
      "Paneer 200 g, cubed",
      "Onion 1 medium, chopped",
      "Tomato 1 medium, chopped",
      "Ginger-garlic paste 1 tsp",
      "Green chilli 1",
      "Oil 1 tbsp",
      "Butter 1 tbsp",
      "Cumin seeds 1/2 tsp",
      "Turmeric 1/4 tsp",
      "Coriander powder 1 tsp",
      "Garam masala 1/2 tsp",
      "Cream 2 tbsp (optional)",
      "Water 1/2 cup, as needed",
      "Salt 3/4 tsp or to taste",
    ],
    cuisine: "Indian",
    category: "Dinner",
    time: 35,
    calories: 370,
    protein: 19,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    description: "Paneer cooked in a smooth spinach gravy.",
    instructions: [
      "Bring a pot of water to a boil. Add spinach for 1–2 minutes, then transfer immediately to cold water. Drain well.",
      "Blend spinach with green chilli into a smooth puree. Do not add much water.",
      "Heat oil and butter. Add cumin seeds, then onion; sauté for 4 minutes until soft.",
      "Add ginger-garlic paste and cook for 30 seconds. Add tomato, turmeric, coriander powder and salt; cook until tomato turns pulpy.",
      "Add spinach puree and 1/4–1/2 cup water. Simmer gently for 5–6 minutes, stirring so it does not splatter.",
      "Add paneer and garam masala. Simmer for 3 minutes. Stir in cream if using; taste and adjust salt. Serve with roti or rice.",
    ],
  },
  {
    name: "Mushroom Pasta",
    ingredients: ["pasta", "mushroom", "garlic", "cream", "cheese"],
    detailedIngredients: [
      "Pasta 200 g",
      "Mushrooms 200 g, sliced",
      "Garlic 3 cloves, minced",
      "Onion 1/2 small, chopped",
      "Olive oil 1 tbsp",
      "Butter 1 tbsp",
      "Fresh cream 1/2 cup",
      "Milk 1/4 cup",
      "Grated cheese 1/3 cup",
      "Dried oregano 1/2 tsp",
      "Black pepper 1/4 tsp",
      "Salt 1 tsp for pasta water plus to taste",
      "Water 2 litres for pasta",
      "Pasta water 1/3 cup, reserved",
    ],
    cuisine: "Italian",
    category: "Dinner",
    time: 25,
    calories: 410,
    protein: 15,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
    description: "Creamy pasta with sauteed mushrooms.",
    instructions: [
      "Boil 2 litres water, add 1 tsp salt and cook pasta until al dente. Reserve 1/3 cup pasta water and drain.",
      "Wipe mushrooms clean and slice. Heat oil and butter in a wide pan on medium-high heat.",
      "Add mushrooms in one layer and cook 4–5 minutes until their moisture evaporates and edges brown.",
      "Add onion and garlic; cook for 1 minute. Lower heat and add cream, milk, oregano and pepper.",
      "Simmer gently for 2 minutes. Add cheese and a splash of pasta water to make a smooth sauce.",
      "Add pasta and toss for 1–2 minutes. Taste and adjust salt. Serve immediately.",
    ],
  },
  {
    name: "Greek Cucumber Salad",
    ingredients: ["cucumber", "tomato", "onion", "cheese", "lemon"],
    detailedIngredients: [
      "Cucumber 1 large, diced",
      "Tomato 1 medium, diced",
      "Red onion 1/4 small, thinly sliced",
      "Feta cheese 50 g, crumbled (or available salad cheese)",
      "Olive oil 1 tbsp",
      "Lemon juice 1 tbsp",
      "Dried oregano 1/2 tsp",
      "Black pepper 1/8 tsp",
      "Salt 1 small pinch, adjust after cheese",
      "Olives 6, optional",
    ],
    cuisine: "Continental",
    category: "Lunch",
    time: 10,
    calories: 210,
    protein: 7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    description: "Fresh cucumber salad with cheese.",
    instructions: [
      "Wash cucumber and tomato. Dice cucumber and tomato into bite-sized pieces; thinly slice onion.",
      "Whisk olive oil, lemon juice, oregano and pepper in a small bowl.",
      "Combine cucumber, tomato, onion and optional olives in a serving bowl.",
      "Pour dressing over vegetables and toss gently.",
      "Scatter crumbled feta on top. Taste before adding salt because feta is already salty. Serve fresh and chilled.",
    ],
  },
  {
    name: "Veggie Sandwich",
    ingredients: ["bread", "cucumber", "tomato", "onion", "cheese"],
    detailedIngredients: [
      "Bread 4 slices",
      "Cucumber 1/2, thinly sliced",
      "Tomato 1 small, thinly sliced",
      "Onion 1/4 small, thinly sliced",
      "Cheese 2 slices",
      "Butter 1 tbsp",
      "Green chutney or mayonnaise 2 tbsp",
      "Black pepper 1/8 tsp",
      "Salt 1 small pinch",
      "Chaat masala 1/4 tsp (optional)",
    ],
    cuisine: "Continental",
    category: "Snacks",
    time: 10,
    calories: 290,
    protein: 11,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
    description: "Easy sandwich packed with fresh vegetables.",
    instructions: [
      "Wash and dry all vegetables. Slice cucumber, tomato and onion thinly. Remove excess tomato seeds if very watery.",
      "Spread a thin layer of butter on the outside of the bread slices. Spread chutney or mayonnaise on the inside.",
      "Layer cucumber, tomato, onion and cheese. Sprinkle pepper, a tiny pinch of salt and optional chaat masala.",
      "Close the sandwich. Toast in a sandwich press or on a pan over medium-low heat until golden and cheese softens.",
      "Cut diagonally and serve immediately.",
    ],
  },
  {
    name: "Chana Masala",
    ingredients: ["chickpeas", "tomato", "onion", "ginger", "garlic"],
    detailedIngredients: [
      "Cooked chickpeas 2 cups (or 1 cup dried, soaked overnight)",
      "Onion 1 large, finely chopped",
      "Tomatoes 2 medium, pureed or chopped",
      "Ginger-garlic paste 1 tbsp",
      "Oil 2 tbsp",
      "Cumin seeds 1/2 tsp",
      "Turmeric 1/4 tsp",
      "Red chilli powder 1/2 tsp",
      "Coriander powder 1 1/2 tsp",
      "Chana masala powder 1 tsp",
      "Garam masala 1/2 tsp",
      "Amchur 1/2 tsp or lemon juice 1 tsp",
      "Water 1 to 1 1/2 cups",
      "Salt 3/4 tsp or to taste",
      "Fresh coriander 2 tbsp",
    ],
    cuisine: "Indian",
    category: "Dinner",
    time: 35,
    calories: 320,
    protein: 15,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
    description: "Spiced chickpea curry.",
    instructions: [
      "If using dried chickpeas, soak overnight and pressure-cook with fresh water until soft. Keep 1/2 cup cooking liquid.",
      "Heat oil in a pan. Add cumin seeds; when fragrant add onion and cook 6–8 minutes until golden.",
      "Add ginger-garlic paste and cook for 1 minute. Add tomato, turmeric, chilli powder, coriander powder and salt.",
      "Cook the masala 7–8 minutes until oil begins to separate. Add a splash of water if it sticks.",
      "Add chickpeas, chana masala powder and 1 cup water or cooking liquid. Mash a few chickpeas to thicken the gravy.",
      "Cover and simmer 10 minutes. Add garam masala and amchur or lemon juice. Adjust salt and water to desired thickness.",
      "Garnish with coriander and serve with rice, roti or bhatura.",
    ],
  },
  {
    name: "Mango Smoothie",
    ingredients: ["mango", "milk", "yogurt", "honey"],
    detailedIngredients: [
      "Ripe mango flesh 1 cup (about 1 large mango)",
      "Chilled milk 3/4 cup",
      "Plain yogurt 1/2 cup",
      "Honey 1–2 tsp, optional",
      "Cardamom powder 1 pinch, optional",
      "Ice cubes 3–4, optional",
      "Cold water 2–3 tbsp only if needed",
    ],
    cuisine: "Continental",
    category: "Breakfast",
    time: 5,
    calories: 220,
    protein: 7,
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700",
    description: "A refreshing mango and yogurt smoothie.",
    instructions: [
      "Wash, peel and cut mango. Remove the stone and measure about 1 cup flesh.",
      "Add mango, chilled milk and yogurt to a blender. Add honey and cardamom if desired.",
      "Blend for 30–45 seconds until creamy. Add 2–3 tbsp cold water only if it is too thick.",
      "Taste and adjust sweetness. Add ice and pulse briefly if a colder drink is preferred.",
      "Pour into glasses and serve immediately.",
    ],
  },
  {
    name: "Vegetable Noodles",
    ingredients: ["noodles", "carrot", "capsicum", "cabbage", "soy sauce"],
    detailedIngredients: [
      "Noodles 200 g",
      "Carrot 1 small, julienned",
      "Capsicum 1/2, thinly sliced",
      "Cabbage 1 cup, shredded",
      "Garlic 3 cloves, chopped",
      "Spring onion 2 tbsp",
      "Oil 1 1/2 tbsp",
      "Soy sauce 1 tbsp",
      "Vinegar 1 tsp",
      "Black pepper 1/4 tsp",
      "Chilli sauce 1 tsp, optional",
      "Salt 1/4 tsp or to taste",
      "Water 2 litres for boiling noodles",
    ],
    cuisine: "Asian",
    category: "Dinner",
    time: 20,
    calories: 340,
    protein: 9,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700",
    description: "Stir-fried noodles with crunchy vegetables.",
    instructions: [
      "Boil 2 litres water. Add noodles and cook according to packet instructions until just tender. Drain, rinse briefly with cool water and toss with a few drops of oil.",
      "Mix soy sauce, vinegar, optional chilli sauce and pepper in a small bowl.",
      "Heat oil in a wok on high heat. Add garlic and white spring onion; stir for 20 seconds.",
      "Add carrot and cabbage; stir-fry for 2 minutes. Add capsicum and cook 1 minute more.",
      "Add noodles and sauce mixture. Toss on high heat for 1–2 minutes until evenly coated.",
      "Taste before adding salt. Garnish with spring onion greens and serve hot.",
    ],
  },
  {
    name: "Moong Dal Khichdi",
    ingredients: ["rice", "moong dal", "turmeric", "ghee", "peas"],
    detailedIngredients: [
      "Rice 1/2 cup",
      "Split yellow moong dal 1/2 cup",
      "Water 4 cups for soft khichdi (use 3 cups for firmer)",
      "Ghee 1 tbsp",
      "Cumin seeds 1/2 tsp",
      "Ginger 1 tsp, grated",
      "Turmeric 1/2 tsp",
      "Hing 1 pinch, optional",
      "Peas 1/2 cup",
      "Carrot 1 small, diced",
      "Salt 3/4 tsp or to taste",
      "Black pepper 1/4 tsp",
      "Water extra, as needed after cooking",
    ],
    cuisine: "Indian",
    category: "Lunch",
    time: 30,
    calories: 300,
    protein: 12,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    description: "Comforting rice and lentil one-pot meal.",
    instructions: [
      "Rinse rice and moong dal together 3–4 times until water is mostly clear. Drain.",
      "Heat ghee in a pressure cooker. Add cumin seeds and hing; let them sizzle. Add ginger and cook for 20 seconds.",
      "Add turmeric, peas and carrot. Stir for 1 minute. Add washed rice and dal; stir gently.",
      "Pour in 4 cups water and add salt. Mix and close the cooker.",
      "Cook for 3–4 whistles on medium heat, then switch off and allow pressure to release naturally. Timing varies by cooker.",
      "Open and stir. Add hot water if too thick; simmer uncovered for 2 minutes to adjust consistency. Taste and adjust salt. Serve with curd or pickle.",
    ],
  },
  {
    name: "Fruit Yogurt Bowl",
    ingredients: ["yogurt", "banana", "apple", "berries", "honey"],
    detailedIngredients: [
      "Plain or Greek yogurt 1 cup",
      "Banana 1/2, sliced",
      "Apple 1/2, diced",
      "Mixed berries 1/3 cup",
      "Honey 1 tsp, optional",
      "Chia seeds 1 tsp, optional",
      "Rolled oats or granola 2 tbsp, optional",
    ],
    cuisine: "Continental",
    category: "Breakfast",
    time: 5,
    calories: 240,
    protein: 10,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700",
    description: "A quick bowl of yogurt and fresh fruits.",
    instructions: [
      "Wash berries and apple. Dice apple and slice banana just before serving.",
      "Spoon chilled yogurt into a bowl and smooth the surface.",
      "Arrange banana, apple and berries over the yogurt.",
      "Drizzle honey lightly. Add chia seeds and oats or granola if desired.",
      "Serve immediately so the fruit and toppings stay fresh and crunchy.",
    ],
  },
  {
    name: "Veggie Pizza",
    ingredients: ["flour", "tomato", "capsicum", "onion", "cheese"],
    detailedIngredients: [
      "Ready-made pizza base 1 medium (8–9 inch)",
      "Pizza sauce 1/3 cup",
      "Mozzarella cheese 1 cup, grated",
      "Onion 1/4, sliced",
      "Capsicum 1/4, sliced",
      "Tomato 1/2, deseeded and sliced",
      "Sweet corn 1/4 cup, optional",
      "Dried oregano 1/2 tsp",
      "Chilli flakes 1/4 tsp",
      "Black pepper 1 pinch",
      "Salt 1 small pinch for vegetables",
      "Olive oil 1 tsp",
    ],
    cuisine: "Italian",
    category: "Dinner",
    time: 40,
    calories: 450,
    protein: 16,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
    description: "Cheesy pizza with colourful vegetables.",
    instructions: [
      "Preheat oven to 220°C for at least 10 minutes. If using a pan, keep a heavy pan with lid ready on low heat.",
      "Pat tomato and other vegetables dry so the pizza does not become watery. Slice them thinly.",
      "Place pizza base on a tray. Spread pizza sauce evenly, leaving a small border.",
      "Sprinkle half the cheese. Arrange onion, capsicum, tomato and corn. Add remaining cheese, oregano, chilli flakes and pepper.",
      "Bake at 220°C for 8–12 minutes, until cheese melts and the base edges are crisp. For pan method, cook covered on very low heat 10–12 minutes.",
      "Rest for 2 minutes, drizzle a little olive oil and slice. Add salt sparingly because cheese and sauce contain salt.",
    ],
  },
  {
    name: "Corn Chaat",
    ingredients: ["corn", "onion", "tomato", "lemon", "chilli"],
    detailedIngredients: [
      "Sweet corn kernels 1 1/2 cups",
      "Onion 1/4 small, finely chopped",
      "Tomato 1/2 medium, deseeded and chopped",
      "Green chilli 1/2, finely chopped, optional",
      "Lemon juice 1 tbsp",
      "Butter 1 tsp, optional",
      "Chaat masala 1/2 tsp",
      "Roasted cumin powder 1/4 tsp",
      "Red chilli powder 1 pinch",
      "Salt 1/4 tsp or to taste",
      "Fresh coriander 1 tbsp",
      "Water 2 cups for boiling corn",
    ],
    cuisine: "Indian",
    category: "Snacks",
    time: 10,
    calories: 180,
    protein: 6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    description: "Tangy Indian-style sweet corn snack.",
    instructions: [
      "Bring 2 cups water to a boil. Add corn and cook 4–5 minutes if fresh or until tender; drain thoroughly. Frozen corn can be boiled according to packet directions.",
      "While corn is warm, mix in butter if using. Add onion, tomato and optional green chilli.",
      "Sprinkle chaat masala, cumin powder, chilli powder and salt.",
      "Add lemon juice and coriander. Mix well.",
      "Taste and adjust lemon, salt or chilli. Serve warm.",
    ],
  },
  {
    name: "Garlic Fried Noodles",
    ingredients: ["noodles", "garlic", "cabbage", "carrot", "soy sauce"],
    detailedIngredients: [
      "Noodles 200 g",
      "Garlic 5 cloves, finely chopped",
      "Cabbage 1 cup, shredded",
      "Carrot 1 small, julienned",
      "Spring onion 2 tbsp",
      "Oil 1 1/2 tbsp",
      "Soy sauce 1 tbsp",
      "Vinegar 1 tsp",
      "Black pepper 1/4 tsp",
      "Chilli flakes 1/4 tsp, optional",
      "Salt 1/4 tsp or to taste",
      "Water 2 litres for boiling noodles",
    ],
    cuisine: "Asian",
    category: "Dinner",
    time: 20,
    calories: 360,
    protein: 10,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700",
    description: "Garlic-flavoured noodles with vegetables.",
    instructions: [
      "Boil noodles in 2 litres water according to packet instructions until just tender. Drain, rinse briefly and toss with a few drops of oil.",
      "Combine soy sauce, vinegar, pepper and optional chilli flakes in a small bowl.",
      "Heat oil in a wok on medium-high heat. Add chopped garlic and stir for 20–30 seconds until fragrant; do not let it burn.",
      "Add carrot and cabbage. Stir-fry for 2–3 minutes until slightly tender but still crisp.",
      "Add noodles and sauce. Toss on high heat for 2 minutes until evenly coated.",
      "Taste and add salt only if needed. Garnish with spring onion and serve hot.",
    ],
  },
  {
    name: "Rajma Rice",
    ingredients: ["rajma", "rice", "tomato", "onion", "ginger"],
    detailedIngredients: [
      "Dried rajma 1 cup (about 2 1/2 cups cooked)",
      "Basmati rice 1 cup",
      "Onion 1 large, finely chopped",
      "Tomatoes 2 medium, pureed",
      "Ginger-garlic paste 1 tbsp",
      "Oil or ghee 2 tbsp",
      "Cumin seeds 1/2 tsp",
      "Turmeric 1/4 tsp",
      "Red chilli powder 1/2 tsp",
      "Coriander powder 1 tsp",
      "Garam masala 1/2 tsp",
      "Salt 1 tsp or to taste",
      "Water for soaking and pressure cooking rajma",
      "Water 1 3/4 cups for rice, adjust to rice type",
      "Fresh coriander 2 tbsp",
    ],
    cuisine: "Indian",
    category: "Lunch",
    time: 45,
    calories: 410,
    protein: 16,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
    description: "Classic kidney bean curry with rice.",
    instructions: [
      "Rinse rajma and soak in plenty of water for 8–12 hours. Discard soaking water and rinse again.",
      "Pressure-cook rajma in fresh water with a little salt until completely soft. This may take 20–30 minutes or more depending on beans and cooker. Never use undercooked kidney beans.",
      "Rinse rice until water runs mostly clear. Cook separately with water and a pinch of salt until fluffy; keep covered.",
      "For curry, heat oil in a pan. Add cumin, then onion; cook 6–8 minutes until golden. Add ginger-garlic paste and cook 1 minute.",
      "Add tomato puree, turmeric, chilli powder, coriander powder and salt. Cook 8–10 minutes until thick and oil begins to separate.",
      "Add cooked rajma and 1–1 1/2 cups rajma cooking liquid. Mash a few beans to thicken. Simmer covered for 12–15 minutes.",
      "Add garam masala and coriander. Adjust salt and gravy thickness. Serve with steamed rice.",
    ],
  },
  {
    name: "Lemon Rice",
    ingredients: ["rice", "lemon", "peanuts", "chilli", "curry leaves"],
    detailedIngredients: [
      "Cooked cooled rice 3 cups (about 1 cup raw rice)",
      "Lemon juice 2 tbsp",
      "Peanuts 3 tbsp",
      "Oil 1 1/2 tbsp",
      "Mustard seeds 1/2 tsp",
      "Urad dal 1 tsp",
      "Chana dal 1 tsp",
      "Dried red chilli 1",
      "Green chilli 1, slit",
      "Curry leaves 10",
      "Turmeric 1/2 tsp",
      "Hing 1 pinch, optional",
      "Salt 3/4 tsp or to taste",
      "Water as needed to cook rice",
      "Fresh coriander 1 tbsp, optional",
    ],
    cuisine: "Indian",
    category: "Lunch",
    time: 15,
    calories: 330,
    protein: 7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    description: "South Indian rice flavoured with lemon.",
    instructions: [
      "Cook rice until grains are separate, then spread on a plate and cool completely. Do not add lemon while rice is hot.",
      "Heat oil in a pan on medium heat. Add peanuts and fry until crisp; remove and keep aside if needed.",
      "In the same oil add mustard seeds. When they crackle add urad dal, chana dal and dried red chilli.",
      "Add green chilli, curry leaves and hing. Stir carefully for a few seconds, then add turmeric.",
      "Turn heat low. Add cooled rice, peanuts and salt. Mix gently until the yellow tempering coats the rice.",
      "Switch off heat and allow rice to cool for 1 minute. Add lemon juice and mix. Taste and adjust salt or lemon. Garnish with coriander.",
    ],
  },
  {
    name: "Chocolate Banana Oats",
    ingredients: ["oats", "banana", "milk", "cocoa", "honey"],
    detailedIngredients: [
      "Rolled oats 1/2 cup",
      "Milk 1 cup",
      "Water 1/4 cup, optional for thinner texture",
      "Banana 1 medium",
      "Unsweetened cocoa powder 1 tbsp",
      "Honey or maple syrup 1 tsp, optional",
      "Salt 1 tiny pinch",
      "Peanut butter 1 tsp, optional",
      "Chopped nuts 1 tbsp, optional",
    ],
    cuisine: "Continental",
    category: "Breakfast",
    time: 10,
    calories: 290,
    protein: 10,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700",
    description: "A simple chocolate and banana breakfast bowl.",
    instructions: [
      "Add oats, milk, optional water and a tiny pinch of salt to a small saucepan.",
      "Cook on low-medium heat for 4–6 minutes, stirring often, until oats soften and the mixture thickens. Add a splash of milk if too thick.",
      "Stir in cocoa powder until no dry lumps remain. Turn off heat and add honey if desired.",
      "Transfer to a bowl. Slice banana and arrange on top.",
      "Finish with peanut butter or nuts if desired. Serve warm.",
    ],
  },
];

const RecipeGenerator = () => {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [category, setCategory] = useState("All");
  const [maxTime, setMaxTime] = useState("60");
  const [results, setResults] = useState<Recipe[] | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("mealmind_favorites") || "[]");
    } catch {
      return [];
    }
  });

  const findRecipes = () => {
    const input = ingredients
      .toLowerCase()
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const matches = recipes.filter((recipe) => {
      const ingredientMatch =
        input.length === 0 ||
        input.some((item) =>
          recipe.ingredients.some((available) =>
            available.includes(item) || item.includes(available)
          )
        );

      return (
        ingredientMatch &&
        (cuisine === "All" || recipe.cuisine === cuisine) &&
        (category === "All" || recipe.category === category) &&
        recipe.time <= Number(maxTime)
      );
    });

    setResults(matches);
  };

  const toggleFavorite = (name: string) => {
    const updated = favorites.includes(name)
      ? favorites.filter((item) => item !== name)
      : [...favorites, name];

    setFavorites(updated);
    localStorage.setItem("mealmind_favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <span className="flex items-center gap-2 text-sm font-bold text-[#91A47F]">
            <Sparkles size={17} /> SMART COOKING
          </span>
          <h1 className="mt-3 text-4xl font-black text-[#34483B]">
            Recipe Generator
          </h1>
          <p className="mt-3 text-[#819080]">
            Explore 25 recipes and discover what you can cook with your ingredients.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] bg-[#E6EBDD] p-7">
            <h2 className="text-2xl font-black text-[#34483B]">
              What's in your kitchen?
            </h2>
            <p className="mt-2 text-sm text-[#718071]">
              Enter ingredients separated by commas. Leave empty to explore all recipes.
            </p>

            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Paneer, tomato, onion, rice..."
              rows={4}
              className="mt-6 w-full rounded-2xl bg-white p-5 outline-none focus:ring-2 focus:ring-[#A8B89A]"
            />

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-[#34483B]">Cuisine</label>
                <select
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  className="mt-2 w-full rounded-xl bg-white p-4 outline-none"
                >
                  <option>All</option>
                  <option>Indian</option>
                  <option>Asian</option>
                  <option>Continental</option>
                  <option>Italian</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-bold text-[#34483B]">Meal category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-xl bg-white p-4 outline-none"
                >
                  <option>All</option>
                  <option>Breakfast</option>
                  <option>Lunch</option>
                  <option>Dinner</option>
                  <option>Snacks</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-bold text-[#34483B]">
                  Maximum cooking time
                </label>
                <select
                  value={maxTime}
                  onChange={(e) => setMaxTime(e.target.value)}
                  className="mt-2 w-full rounded-xl bg-white p-4 outline-none"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                </select>
              </div>
            </div>

            <button
              onClick={findRecipes}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#34483B] py-4 font-bold text-white hover:bg-[#506A55]"
            >
              <Search size={19} /> Find recipes
            </button>
          </div>

          <div className="flex flex-col justify-center rounded-[2rem] bg-[#F2D9C9] p-8">
            <ChefHat size={42} className="text-[#34483B]" />
            <h2 className="mt-6 text-3xl font-black text-[#34483B]">
              Your kitchen, your creativity.
            </h2>
            <p className="mt-4 leading-8 text-[#806F64]">
              Discover meals from everyday ingredients, reduce food waste and make cooking more interesting.
            </p>
            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#34483B]">
              <Flame size={19} /> 25 recipes ready to explore.
            </div>
          </div>
        </div>

        {results !== null && (
          <section className="mt-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-black text-[#34483B]">
                {results.length ? "Recipes for you" : "No matching recipes found"}
              </h2>
              <span className="rounded-full bg-[#E6EBDD] px-4 py-2 text-sm font-bold text-[#34483B]">
                {results.length} recipes found
              </span>
            </div>

            {results.length === 0 && (
              <div className="rounded-2xl bg-white p-8 text-center text-[#819080]">
                Try different ingredients or change your filters.
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((recipe) => (
                <article key={recipe.name} className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="h-52 w-full object-cover"
                    />
                    <button
                      onClick={() => toggleFavorite(recipe.name)}
                      aria-label="Toggle favourite"
                      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white"
                    >
                      <Heart
                        size={20}
                        fill={favorites.includes(recipe.name) ? "#E76F6F" : "none"}
                        color={favorites.includes(recipe.name) ? "#E76F6F" : "#34483B"}
                      />
                    </button>
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#34483B]">
                      {recipe.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#91A47F]">
                      {recipe.cuisine}
                    </div>
                    <h3 className="mt-2 text-xl font-black text-[#34483B]">
                      {recipe.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#819080]">{recipe.description}</p>

                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#819080]">
                      <span className="flex items-center gap-1">
                        <Clock size={16} /> {recipe.time} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame size={16} /> {recipe.calories} kcal
                      </span>
                      <span className="flex items-center gap-1">
                        <Utensils size={16} /> {recipe.protein}g protein
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedRecipe(recipe)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#E6EBDD] py-3 font-bold text-[#34483B] hover:bg-[#D9E2D1]"
                    >
                      <BookOpen size={17} /> View full recipe
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#91A47F]">
                    {selectedRecipe.cuisine} · {selectedRecipe.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-[#34483B]">
                    {selectedRecipe.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="rounded-full bg-[#E6EBDD] p-2"
                  aria-label="Close recipe"
                >
                  <X size={20} />
                </button>
              </div>

              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.name}
                className="mt-5 h-52 w-full rounded-2xl object-cover"
              />

              <p className="mt-4 text-[#718071]">{selectedRecipe.description}</p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#E6EBDD] p-3 text-center">
                  <Clock size={18} className="mx-auto" />
                  <p className="mt-1 text-sm font-bold">{selectedRecipe.time} min</p>
                </div>
                <div className="rounded-xl bg-[#F4E5D9] p-3 text-center">
                  <Flame size={18} className="mx-auto" />
                  <p className="mt-1 text-sm font-bold">{selectedRecipe.calories} kcal</p>
                </div>
                <div className="rounded-xl bg-[#E6EBDD] p-3 text-center">
                  <Utensils size={18} className="mx-auto" />
                  <p className="mt-1 text-sm font-bold">{selectedRecipe.protein}g protein</p>
                </div>
              </div>

              <h3 className="mt-7 text-lg font-black text-[#34483B]">Ingredients & exact quantities</h3>
              <p className="mt-1 text-xs text-[#819080]">Approximate quantities for 2 servings. Adjust salt and chilli to your taste.</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {selectedRecipe.detailedIngredients.map((item) => (
                  <li key={item} className="rounded-lg bg-[#F7F5ED] px-4 py-3 text-sm capitalize text-[#718071]">
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 text-lg font-black text-[#34483B]">Detailed cooking method</h3>
              <ol className="mt-3 space-y-3">
                {selectedRecipe.instructions.map((step, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-6 text-[#718071]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6EBDD] font-bold text-[#34483B]">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <button
                onClick={() => setSelectedRecipe(null)}
                className="mt-8 w-full rounded-full bg-[#34483B] py-4 font-bold text-white hover:bg-[#506A55]"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default RecipeGenerator;
