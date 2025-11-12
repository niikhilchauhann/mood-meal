export interface Meal {
  id: string
  name: string
  mood: string
  description: string
  image: string
  servings: number
  cookTime: number
}

export interface Recipe {
  id: string
  mealId: string
  ingredients: { item: string; quantity: string }[]
  instructions: string[]
  nutrition: {
    calories: number
    protein: string
    carbs: string
    fat: string
  }
}

export const mealsData: Meal[] = [
  // Happy Mood
  {
    id: "1",
    name: "Sunshine Bowl",
    mood: "happy",
    description: "A vibrant, colorful bowl filled with golden turmeric rice, roasted veggies, and sunny-side-up egg",
    image: "/colorful-happy-sunshine-bowl-with-turmeric-rice-eg.jpg",
    servings: 1,
    cookTime: 25,
  },
  {
    id: "2",
    name: "Mango Cheesecake",
    mood: "happy",
    description: "Creamy, dreamy cheesecake with fresh mango topping and graham cracker crust",
    image: "/mango-cheesecake-dessert-happy.jpg",
    servings: 4,
    cookTime: 35,
  },
  {
    id: "3",
    name: "Celebration Pasta",
    mood: "happy",
    description: "Festive fettuccine with rich Alfredo sauce, crispy bacon, and fresh parmesan",
    image: "/celebration-pasta-alfredo-with-bacon.jpg",
    servings: 2,
    cookTime: 20,
  },
  // Sad Mood
  {
    id: "4",
    name: "Comfort Mac & Cheese",
    mood: "sad",
    description: "Creamy, indulgent mac and cheese with three types of cheese for ultimate comfort",
    image: "/comfort-mac-and-cheese-creamy.jpg",
    servings: 2,
    cookTime: 30,
  },
  {
    id: "5",
    name: "Chicken Soup",
    mood: "sad",
    description: "Warm, soothing chicken soup with vegetables and noodles - a classic comfort food",
    image: "/warm-chicken-soup-comfort.jpg",
    servings: 3,
    cookTime: 40,
  },
  {
    id: "6",
    name: "Chocolate Lava Cake",
    mood: "sad",
    description: "Rich, decadent chocolate cake with a melting center - pure comfort in a plate",
    image: "/chocolate-lava-cake-molten-center.jpg",
    servings: 2,
    cookTime: 20,
  },
  // Angry Mood
  {
    id: "7",
    name: "Spicy Thai Curry",
    mood: "angry",
    description: "Fiery red curry with chicken, peppers, and basil - burn off that anger!",
    image: "/spicy-red-thai-curry-hot-peppers.jpg",
    servings: 2,
    cookTime: 30,
  },
  {
    id: "8",
    name: "Ghost Pepper Wings",
    mood: "angry",
    description: "Intensely spicy chicken wings that will make you feel alive and energized",
    image: "/spicy-hot-chicken-wings-ghost-pepper.jpg",
    servings: 2,
    cookTime: 45,
  },
  {
    id: "9",
    name: "Jalapeño Popper Burger",
    mood: "angry",
    description: "Juicy burger loaded with spicy jalapeños, pepper jack cheese, and hot sauce",
    image: "/spicy-jalapeno-burger-pepper-jack.jpg",
    servings: 1,
    cookTime: 25,
  },
  // Energetic Mood
  {
    id: "10",
    name: "Power Smoothie Bowl",
    mood: "energetic",
    description: "Packed with granola, berries, nuts, and protein for maximum energy boost",
    image: "/energetic-power-smoothie-bowl-with-granola-berries.jpg",
    servings: 1,
    cookTime: 10,
  },
  {
    id: "11",
    name: "Grilled Salmon & Veggies",
    mood: "energetic",
    description: "Protein-rich salmon with roasted vegetables to fuel your day",
    image: "/grilled-salmon-vegetables-healthy-protein.jpg",
    servings: 1,
    cookTime: 35,
  },
  {
    id: "12",
    name: "Espresso Tiramisu",
    mood: "energetic",
    description: "Coffee-infused Italian dessert with mascarpone and cocoa - perfect pick-me-up",
    image: "/espresso-tiramisu-coffee-dessert.jpg",
    servings: 4,
    cookTime: 30,
  },
  // Romantic Mood
  {
    id: "13",
    name: "Chocolate Fondue",
    mood: "romantic",
    description: "Melted chocolate for dipping with strawberries, marshmallows, and cake",
    image: "/chocolate-fondue-strawberries-romantic.jpg",
    servings: 2,
    cookTime: 15,
  },
  {
    id: "14",
    name: "Lobster Tail",
    mood: "romantic",
    description: "Elegant lobster tail with butter sauce and champagne - pure luxury",
    image: "/luxury-lobster-tail-butter-elegant.jpg",
    servings: 2,
    cookTime: 50,
  },
  {
    id: "15",
    name: "Red Wine Risotto",
    mood: "romantic",
    description: "Creamy risotto infused with red wine and topped with shaved parmesan",
    image: "/red-wine-risotto-romantic-elegant.jpg",
    servings: 2,
    cookTime: 40,
  },
]

export const recipesData: Recipe[] = [
  {
    id: "1",
    mealId: "1",
    ingredients: [
      { item: "Turmeric Rice", quantity: "1 cup cooked" },
      { item: "Chicken Breast", quantity: "150g grilled" },
      { item: "Sweet Potato", quantity: "100g roasted" },
      { item: "Broccoli", quantity: "100g steamed" },
      { item: "Egg", quantity: "1 sunny-side-up" },
      { item: "Tahini", quantity: "2 tbsp" },
      { item: "Lemon Juice", quantity: "1 tbsp" },
    ],
    instructions: [
      "Cook turmeric rice with 1 tsp turmeric and salt",
      "Roast sweet potato chunks at 200°C for 20 minutes",
      "Grill chicken breast until fully cooked",
      "Fry egg sunny-side-up in a non-stick pan",
      "Steam broccoli for 5 minutes",
      "Mix tahini with lemon juice to make dressing",
      "Assemble bowl with rice as base, arrange all toppings, drizzle with tahini sauce",
    ],
    nutrition: {
      calories: 520,
      protein: "35g",
      carbs: "55g",
      fat: "12g",
    },
  },
  {
    id: "2",
    mealId: "4",
    ingredients: [
      { item: "Elbow Macaroni", quantity: "400g" },
      { item: "Cheddar Cheese", quantity: "200g" },
      { item: "Mozzarella", quantity: "100g" },
      { item: "Parmesan", quantity: "50g" },
      { item: "Butter", quantity: "3 tbsp" },
      { item: "Flour", quantity: "3 tbsp" },
      { item: "Milk", quantity: "500ml" },
      { item: "Salt & Pepper", quantity: "to taste" },
    ],
    instructions: [
      "Cook pasta according to package instructions, drain and set aside",
      "Melt butter and whisk in flour to make a roux",
      "Gradually add warm milk, whisking constantly to avoid lumps",
      "Add shredded cheddar and mozzarella cheese, stir until melted",
      "Season with salt and pepper",
      "Combine cooked pasta with cheese sauce",
      "Transfer to baking dish, top with parmesan",
      "Bake at 180°C for 15 minutes until golden",
    ],
    nutrition: {
      calories: 680,
      protein: "28g",
      carbs: "72g",
      fat: "28g",
    },
  },
  {
    id: "3",
    mealId: "7",
    ingredients: [
      { item: "Red Curry Paste", quantity: "3 tbsp" },
      { item: "Chicken Breast", quantity: "400g cubed" },
      { item: "Coconut Milk", quantity: "400ml" },
      { item: "Red Bell Pepper", quantity: "1 large" },
      { item: "Thai Basil", quantity: "15g" },
      { item: "Fish Sauce", quantity: "1 tbsp" },
      { item: "Lime Juice", quantity: "2 tbsp" },
      { item: "Green Chili", quantity: "2" },
    ],
    instructions: [
      "Heat oil in a pan and add curry paste, cook for 1-2 minutes",
      "Add chicken pieces and stir-fry until partially cooked",
      "Pour in coconut milk and bring to simmer",
      "Add sliced peppers and green chilies",
      "Simmer for 12-15 minutes until chicken is cooked through",
      "Add fish sauce and lime juice for depth",
      "Stir in fresh Thai basil",
      "Serve over jasmine rice",
    ],
    nutrition: {
      calories: 420,
      protein: "38g",
      carbs: "12g",
      fat: "22g",
    },
  },
]
