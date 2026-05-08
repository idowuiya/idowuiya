// Lookup-based icon guesser (replaces long if/else chain)

const ICON_KEYWORDS = [
  { match: ['milk', 'yog'], icon: 'milk' },
  { match: ['bread', 'toast'], icon: 'wheat' },
  { match: ['apple'], icon: 'apple' },
  { match: ['chick', 'meat', 'beef', 'pork'], icon: 'drumstick' },
  { match: ['egg'], icon: 'egg' },
  { match: ['carrot'], icon: 'carrot' },
  { match: ['spin', 'lett', 'kale'], icon: 'leaf' },
  { match: ['cheese'], icon: 'cheese' },
  { match: ['tom'], icon: 'tomato' },
];

export const guessIcon = (name = '') => {
  const n = name.toLowerCase();
  const found = ICON_KEYWORDS.find((entry) => entry.match.some((kw) => n.includes(kw)));
  return found ? found.icon : 'salad';
};
