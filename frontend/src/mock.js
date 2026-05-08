// Mock data for FreshSave

const today = new Date();
const iso = (offsetDays) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export const initialItems = [
  { id: '1', name: 'Spinach', icon: 'leaf', quantity: '1 bag', addedDate: iso(-3), expirationDate: iso(0), category: 'vegetables', price: 2.49 },
  { id: '2', name: 'Milk', icon: 'milk', quantity: '1 L', addedDate: iso(-5), expirationDate: iso(1), category: 'dairy', price: 1.29 },
  { id: '3', name: 'Bread', icon: 'wheat', quantity: '1 loaf', addedDate: iso(-2), expirationDate: iso(2), category: 'bakery', price: 2.89 },
  { id: '4', name: 'Chicken Breast', icon: 'drumstick', quantity: '500 g', addedDate: iso(-1), expirationDate: iso(3), category: 'meat', price: 6.49 },
  { id: '5', name: 'Apples', icon: 'apple', quantity: '6 pcs', addedDate: iso(-2), expirationDate: iso(9), category: 'fruits', price: 3.49 },
  { id: '6', name: 'Yogurt', icon: 'milk', quantity: '4 pcs', addedDate: iso(-3), expirationDate: iso(11), category: 'dairy', price: 4.99 },
  { id: '7', name: 'Carrots', icon: 'carrot', quantity: '500 g', addedDate: iso(-4), expirationDate: iso(14), category: 'vegetables', price: 1.79 },
  { id: '8', name: 'Eggs', icon: 'egg', quantity: '10 pcs', addedDate: iso(-7), expirationDate: iso(17), category: 'dairy', price: 3.29 },
  { id: '9', name: 'Cheese', icon: 'cheese', quantity: '200 g', addedDate: iso(-9), expirationDate: iso(21), category: 'dairy', price: 5.49 },
  { id: '10', name: 'Tomatoes', icon: 'tomato', quantity: '4 pcs', addedDate: iso(-2), expirationDate: iso(4), category: 'vegetables', price: 2.19 },
];

export const mockRecipes = [
  {
    id: 'r1',
    title: 'Creamy Spinach Pasta',
    time: '20 min',
    difficulty: 'Easy',
    uses: ['Spinach', 'Milk'],
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400',
  },
  {
    id: 'r2',
    title: 'French Toast',
    time: '15 min',
    difficulty: 'Easy',
    uses: ['Bread', 'Milk', 'Eggs'],
    image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400',
  },
  {
    id: 'r3',
    title: 'Chicken Salad',
    time: '25 min',
    difficulty: 'Medium',
    uses: ['Chicken Breast', 'Spinach', 'Tomatoes'],
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
  },
  {
    id: 'r4',
    title: 'Veggie Omelette',
    time: '10 min',
    difficulty: 'Easy',
    uses: ['Eggs', 'Tomatoes', 'Cheese'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400',
  },
];

export const mockShoppingList = [
  { id: 's1', name: 'Olive Oil', quantity: '1 bottle', checked: false },
  { id: 's2', name: 'Onions', quantity: '1 kg', checked: false },
  { id: 's3', name: 'Pasta', quantity: '500 g', checked: true },
  { id: 's4', name: 'Garlic', quantity: '1 head', checked: false },
];

export const mockMealPlan = [
  { day: 'Mon', breakfast: 'Yogurt & Apples', lunch: 'Chicken Salad', dinner: 'Creamy Spinach Pasta' },
  { day: 'Tue', breakfast: 'French Toast', lunch: 'Veggie Omelette', dinner: 'Roasted Carrots' },
  { day: 'Wed', breakfast: 'Eggs & Toast', lunch: 'Tomato Soup', dinner: 'Grilled Chicken' },
  { day: 'Thu', breakfast: 'Smoothie Bowl', lunch: 'Cheese Sandwich', dinner: 'Pasta Primavera' },
  { day: 'Fri', breakfast: 'Yogurt Parfait', lunch: 'Spinach Wrap', dinner: 'Stir Fry' },
  { day: 'Sat', breakfast: 'Pancakes', lunch: 'Salad Bowl', dinner: 'Pizza Night' },
  { day: 'Sun', breakfast: 'Brunch', lunch: 'Sandwich', dinner: 'Sunday Roast' },
];

export const mockAlerts = [
  { id: 'a1', type: 'urgent', title: 'Use Spinach today', desc: 'Spinach expires today. Use it in a recipe!', time: '2h ago' },
  { id: 'a2', type: 'warning', title: 'Milk expires in 2 days', desc: 'Consider using it for breakfast or baking', time: '5h ago' },
  { id: 'a3', type: 'info', title: 'Bread will expire soon', desc: '3 days left — make French toast!', time: '1d ago' },
  { id: 'a4', type: 'success', title: 'Saved €4.50 this week', desc: 'Great job preventing food waste!', time: '2d ago' },
];

export const mockTrackerData = {
  weekSaved: 12.45,
  monthSaved: 47.80,
  yearSaved: 412.30,
  itemsUsed: 28,
  itemsWasted: 3,
  wasteRate: 9.7,
  history: [
    { week: 'W1', saved: 8.20, wasted: 2.10 },
    { week: 'W2', saved: 11.50, wasted: 1.80 },
    { week: 'W3', saved: 9.40, wasted: 3.20 },
    { week: 'W4', saved: 12.45, wasted: 1.50 },
  ],
};
