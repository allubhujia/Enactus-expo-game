// Level 1: Campus Reality Warm-Up Questions
export const level1Questions = [
  {
    id: 1,
    scenario: "It's 2 AM. You're printing your assignment that's due at 9 AM.",
    question: "What's the greenest move?",
    options: [
      { text: "Print double-sided, proofread first", correct: true },
      { text: "Print 3 copies just in case", correct: false },
      { text: "Print single-sided for easier reading", correct: false },
      { text: "Email the prof asking for extension", correct: false },
    ],
  },
  {
    id: 2,
    scenario: "Canteen lunch break. You finished your meal.",
    question: "What do you do with the plate?",
    options: [
      { text: "Leave it on the table for staff", correct: false },
      { text: "Dump everything in one bin", correct: false },
      { text: "Separate waste: food, plastic, paper", correct: true },
      { text: "Take the plastic spoon home as souvenir", correct: false },
    ],
  },
  {
    id: 3,
    scenario: "Your phone just hit 100% charge in the library.",
    question: "What's your move?",
    options: [
      { text: "Unplug it immediately", correct: true },
      { text: "Leave it plugged, you might need it", correct: false },
      { text: "Unplug and plug in your laptop instead", correct: false },
      { text: "Let it charge till you leave", correct: false },
    ],
  },
];

// Level 2: Blink & Decide Images
export const level2Images = [
  { id: 1, name: "Reusable Water Bottle", sustainable: true, emoji: "🚰" },
  { id: 2, name: "Plastic Bags", sustainable: false, emoji: "🛍️" },
  { id: 3, name: "Solar Panel", sustainable: true, emoji: "☀️" },
  { id: 4, name: "LED Bulb", sustainable: true, emoji: "💡" },
  { id: 5, name: "Disposable Cup", sustainable: false, emoji: "🥤" },
];

// Level 3: Spot the Green Objects
export const level3Objects = [
  { id: 1, name: "Cloth Bag", sustainable: true, emoji: "👜", x: 15, y: 20 },
  { id: 2, name: "Plastic Bottle", sustainable: false, emoji: "🍾", x: 45, y: 35 },
  { id: 3, name: "Bicycle", sustainable: true, emoji: "🚲", x: 70, y: 15 },
  { id: 4, name: "Plant", sustainable: true, emoji: "🌱", x: 25, y: 65 },
  { id: 5, name: "Styrofoam Box", sustainable: false, emoji: "📦", x: 80, y: 70 },
  { id: 6, name: "Steel Straw", sustainable: true, emoji: "🥢", x: 55, y: 50 },
  { id: 7, name: "Compost Bin", sustainable: true, emoji: "♻️", x: 35, y: 80 },
];

export const getSustainableCount = (items) => {
  return items.filter(item => item.sustainable).length;
};