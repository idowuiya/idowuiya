import React from 'react';
import { Apple, Milk, Wheat, Drumstick, Egg, Carrot, Leaf, Cookie, Salad, Cherry } from 'lucide-react';

const iconMap = {
  apple: Apple,
  milk: Milk,
  wheat: Wheat,
  drumstick: Drumstick,
  egg: Egg,
  carrot: Carrot,
  leaf: Leaf,
  cheese: Cookie,
  tomato: Cherry,
  salad: Salad,
};

const FoodIcon = ({ name, className = 'w-5 h-5' }) => {
  const Icon = iconMap[name] || Salad;
  return <Icon className={className} />;
};

export default FoodIcon;
