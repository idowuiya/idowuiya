// Mock data for FreshSave v4

export const EMOJIS = {
  Spinach: '🥬', Milk: '🥛', Eggs: '🥚', Chicken: '🍗', Tomatoes: '🍅',
  Yogurt: '🫙', Cheese: '🧀', Carrots: '🥕', Bread: '🍞', Apples: '🍎',
  Broccoli: '🥦', Rice: '🍚', Pasta: '🍝', Salmon: '🐟', Butter: '🧈',
  Onions: '🧅', Garlic: '🧄', Potatoes: '🥔', Cucumber: '🥒', Lentils: '🫘',
};

// Barcode database (mocked)
export const BARCODE_DB = {
  '5000112546415': { name: 'Organic Spinach 250g', emoji: '🥬', qtyNum: 250, qtyUnit: 'g', cat: 'Produce', days: 4 },
  '4056489641926': { name: 'Free-range Eggs ×6', emoji: '🥚', qtyNum: 6, qtyUnit: 'pcs', cat: 'Dairy', days: 14 },
  '7613035766808': { name: 'Greek Yogurt 500g', emoji: '🫙', qtyNum: 500, qtyUnit: 'g', cat: 'Dairy', days: 10 },
  '8410188100429': { name: 'Whole Milk 1L', emoji: '🥛', qtyNum: 1, qtyUnit: 'L', cat: 'Dairy', days: 5 },
  '4008400201337': { name: 'Broccoli 400g', emoji: '🥦', qtyNum: 400, qtyUnit: 'g', cat: 'Produce', days: 6 },
  '5000232070054': { name: 'Cheddar Cheese 200g', emoji: '🧀', qtyNum: 200, qtyUnit: 'g', cat: 'Dairy', days: 18 },
  '3017620425035': { name: 'Sourdough Bread', emoji: '🍞', qtyNum: 1, qtyUnit: 'loaf', cat: 'Bakery', days: 3 },
  '4009233005715': { name: 'Salmon Fillet 300g', emoji: '🐟', qtyNum: 300, qtyUnit: 'g', cat: 'Meat', days: 2 },
};

// Generate fresh seed data with relative dates
export const seedFridge = () => {
  const today = new Date();
  const dA = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() + n);
    return d.toISOString().split('T')[0];
  };
  return [
    { id: 1, name: 'Spinach',  qtyNum: 1,   qtyUnit: 'bag',  cat: 'Produce', expiry: dA(1),  emoji: '🥬', maxDays: 7 },
    { id: 2, name: 'Milk',     qtyNum: 1,   qtyUnit: 'L',    cat: 'Dairy',   expiry: dA(2),  emoji: '🥛', maxDays: 7 },
    { id: 3, name: 'Eggs',     qtyNum: 6,   qtyUnit: 'pcs',  cat: 'Dairy',   expiry: dA(8),  emoji: '🥚', maxDays: 21 },
    { id: 4, name: 'Chicken',  qtyNum: 400, qtyUnit: 'g',    cat: 'Meat',    expiry: dA(3),  emoji: '🍗', maxDays: 5 },
    { id: 5, name: 'Tomatoes', qtyNum: 4,   qtyUnit: 'pcs',  cat: 'Produce', expiry: dA(5),  emoji: '🍅', maxDays: 10 },
    { id: 6, name: 'Yogurt',   qtyNum: 500, qtyUnit: 'g',    cat: 'Dairy',   expiry: dA(12), emoji: '🫙', maxDays: 14 },
    { id: 7, name: 'Cheese',   qtyNum: 200, qtyUnit: 'g',    cat: 'Dairy',   expiry: dA(15), emoji: '🧀', maxDays: 30 },
    { id: 8, name: 'Carrots',  qtyNum: 500, qtyUnit: 'g',    cat: 'Produce', expiry: dA(20), emoji: '🥕', maxDays: 30 },
    { id: 9, name: 'Bread',    qtyNum: 1,   qtyUnit: 'loaf', cat: 'Bakery',  expiry: dA(2),  emoji: '🍞', maxDays: 7 },
    { id: 10, name: 'Apples',  qtyNum: 4,   qtyUnit: 'pcs',  cat: 'Produce', expiry: dA(10), emoji: '🍎', maxDays: 21 },
    { id: 11, name: 'Broccoli',qtyNum: 1,   qtyUnit: 'head', cat: 'Produce', expiry: dA(4),  emoji: '🥦', maxDays: 7 },
    { id: 12, name: 'Rice',    qtyNum: 1,   qtyUnit: 'kg',   cat: 'Pantry',  expiry: dA(300),emoji: '🍚', maxDays: 365 },
  ];
};

export const initialShopping = [
  { id: 1, name: 'Olive oil', cat: 'Pantry', emoji: '🫒', checked: false },
  { id: 2, name: 'Lemons', cat: 'Produce', emoji: '🍋', checked: false },
  { id: 3, name: 'Greek yogurt', cat: 'Dairy', emoji: '🫙', checked: true },
  { id: 4, name: 'Whole grain pasta', cat: 'Pantry', emoji: '🍝', checked: false },
];

export const initialNotifications = [
  { id: 'n1', type: 'danger', icon: '🚨', titleKey: 'notifSpinachTitle', bodyKey: 'notifSpinachBody', time: '2h', unread: true },
  { id: 'n2', type: 'warning', icon: '⚠️', titleKey: 'notifBreadMilkTitle', bodyKey: 'notifBreadMilkBody', time: '5h', unread: true },
  { id: 'n3', type: 'success', icon: '🎉', titleKey: 'notifWeeklyTitle', bodyKey: 'notifWeeklyBody', time: '1d', unread: true },
  { id: 'n4', type: 'info', icon: '📋', titleKey: 'notifDigestTitle', bodyKey: 'notifDigestBody', time: '1d', unread: false },
];

export const TRACKER_HISTORY = {
  weeks: ['Wk1', 'Wk2', 'Wk3', 'Wk4', 'Wk5', 'Wk6', 'Wk7', 'Wk8'],
  wasted: [8, 7, 6, 5, 4, 3, 3, 2],
  used:   [4, 5, 7, 8, 9, 10, 11, 12],
  saved:  [1.5, 2, 2.5, 3, 3.5, 4.5, 5, 6],
};
