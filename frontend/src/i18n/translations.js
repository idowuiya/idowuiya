// EN / DE translations for FreshSave

export const translations = {
  en: {
    // Header
    appTitle: 'FreshSave',
    appSubtitle: 'Smart food waste prevention',
    proLabel: 'Pro',
    thisWeek: 'This week',
    saved: 'saved',

    // Stats
    statFresh: 'Fresh',
    statExpiring: 'Expiring',
    statUseToday: 'Use today',
    statWasted: 'Wasted',

    // Use first alert
    useFirstTitle: 'Use first',
    useFirstDesc: 'use these soon to prevent waste',
    dismiss: 'Dismiss',

    // Navigation
    navFridge: 'Fridge',
    navScan: 'Scan',
    navTracker: 'Tracker',
    navRecipes: 'AI Recipes',
    navMeals: 'Meal Plan',
    navShopping: 'Shopping',
    navAlerts: 'Alerts',

    // Fridge
    searchItems: 'Search items...',
    noItemsFound: 'No items found',

    // Add item
    addItem: 'Add item',
    itemName: 'Item name',
    itemNamePlaceholder: 'e.g. Yogurt',
    qty: 'Qty',
    qtyPlaceholder: '1 pc',
    expiration: 'Expiration',
    addToFridge: 'Add to fridge',
    tipDateFormat: 'Tip: also accepts ISO format (yyyy-mm-dd)',

    // Item row
    today: 'Today',
    tomorrow: 'Tomorrow',
    daysLeft: (n) => `${n} days left`,
    expiredAgo: (n) => `Expired ${n}d ago`,
    markUsed: 'Mark as used',
    discardWasted: 'Discard (wasted)',
    delete: 'Delete',

    // Scan
    scanTitle: 'Scan a barcode or receipt',
    scanDesc: 'Point your camera at a barcode, or upload a receipt to auto-add items to your fridge.',
    openScanner: 'Open scanner',
    uploadReceipt: 'Upload receipt',

    // Tracker
    savedThisWeek: 'Saved this week',
    savedThisMonth: 'Saved this month',
    wasteRate: 'Waste rate',
    weeklyTrend: 'Weekly trend',
    legendSaved: 'Saved',
    legendWasted: 'Wasted',

    // Recipes
    recipesTitle: 'AI-suggested recipes from your fridge',

    // Meal plan
    mealPlanTitle: "This week's meal plan",
    colDay: 'Day',
    colBreakfast: 'Breakfast',
    colLunch: 'Lunch',
    colDinner: 'Dinner',
    days: { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun' },

    // Shopping
    shoppingTitle: 'Shopping list',
    addToShopping: 'Add to shopping list...',
    add: 'Add',

    // Alerts
    alertsTitle: 'Alerts',
    alertSpinachToday: { title: 'Use Spinach today', desc: 'Spinach expires today. Use it in a recipe!' },
    alertMilkSoon: { title: 'Milk expires in 2 days', desc: 'Consider using it for breakfast or baking' },
    alertBreadSoon: { title: 'Bread will expire soon', desc: '3 days left — make French toast!' },
    alertSavedWeek: { title: 'Saved €4.50 this week', desc: 'Great job preventing food waste!' },
    timeAgo2h: '2h ago',
    timeAgo5h: '5h ago',
    timeAgo1d: '1d ago',
    timeAgo2d: '2d ago',
  },

  de: {
    // Header
    appTitle: 'FreshSave',
    appSubtitle: 'Intelligente Vermeidung von Lebensmittelverschwendung',
    proLabel: 'Pro',
    thisWeek: 'Diese Woche',
    saved: 'gespart',

    // Stats
    statFresh: 'Frisch',
    statExpiring: 'Läuft ab',
    statUseToday: 'Heute nutzen',
    statWasted: 'Verschwendet',

    // Use first alert
    useFirstTitle: 'Zuerst verwenden',
    useFirstDesc: 'bald verbrauchen, um Verschwendung zu vermeiden',
    dismiss: 'Schließen',

    // Navigation
    navFridge: 'Kühlschrank',
    navScan: 'Scannen',
    navTracker: 'Tracker',
    navRecipes: 'KI-Rezepte',
    navMeals: 'Essensplan',
    navShopping: 'Einkauf',
    navAlerts: 'Hinweise',

    // Fridge
    searchItems: 'Artikel suchen...',
    noItemsFound: 'Keine Artikel gefunden',

    // Add item
    addItem: 'Artikel hinzufügen',
    itemName: 'Artikelname',
    itemNamePlaceholder: 'z. B. Joghurt',
    qty: 'Menge',
    qtyPlaceholder: '1 St.',
    expiration: 'Ablaufdatum',
    addToFridge: 'In den Kühlschrank',
    tipDateFormat: 'Tipp: ISO-Format (jjjj-mm-tt) wird auch akzeptiert',

    // Item row
    today: 'Heute',
    tomorrow: 'Morgen',
    daysLeft: (n) => `noch ${n} Tage`,
    expiredAgo: (n) => `Vor ${n} T. abgelaufen`,
    markUsed: 'Als verbraucht markieren',
    discardWasted: 'Verworfen (verschwendet)',
    delete: 'Löschen',

    // Scan
    scanTitle: 'Barcode oder Kassenbon scannen',
    scanDesc: 'Kamera auf einen Barcode richten oder Kassenbon hochladen, um Artikel automatisch hinzuzufügen.',
    openScanner: 'Scanner öffnen',
    uploadReceipt: 'Kassenbon hochladen',

    // Tracker
    savedThisWeek: 'Diese Woche gespart',
    savedThisMonth: 'Diesen Monat gespart',
    wasteRate: 'Verschwendungsrate',
    weeklyTrend: 'Wöchentlicher Trend',
    legendSaved: 'Gespart',
    legendWasted: 'Verschwendet',

    // Recipes
    recipesTitle: 'KI-Rezeptvorschläge aus deinem Kühlschrank',

    // Meal plan
    mealPlanTitle: 'Essensplan dieser Woche',
    colDay: 'Tag',
    colBreakfast: 'Frühstück',
    colLunch: 'Mittagessen',
    colDinner: 'Abendessen',
    days: { Mon: 'Mo', Tue: 'Di', Wed: 'Mi', Thu: 'Do', Fri: 'Fr', Sat: 'Sa', Sun: 'So' },

    // Shopping
    shoppingTitle: 'Einkaufsliste',
    addToShopping: 'Zur Einkaufsliste hinzufügen...',
    add: 'Hinzufügen',

    // Alerts
    alertsTitle: 'Hinweise',
    alertSpinachToday: { title: 'Spinat heute verbrauchen', desc: 'Spinat läuft heute ab. Verwende ihn in einem Rezept!' },
    alertMilkSoon: { title: 'Milch läuft in 2 Tagen ab', desc: 'Verwende sie zum Frühstück oder Backen' },
    alertBreadSoon: { title: 'Brot läuft bald ab', desc: 'Noch 3 Tage — mach Arme Ritter!' },
    alertSavedWeek: { title: '€4,50 diese Woche gespart', desc: 'Gut gemacht beim Vermeiden von Verschwendung!' },
    timeAgo2h: 'vor 2 Std.',
    timeAgo5h: 'vor 5 Std.',
    timeAgo1d: 'vor 1 T.',
    timeAgo2d: 'vor 2 T.',
  },
};

export const SUPPORTED_LANGS = ['en', 'de'];
export const DEFAULT_LANG = 'de';
