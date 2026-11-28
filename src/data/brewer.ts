export type Mood = 'focused' | 'cozy' | 'kick' | 'crisp';
export type FlavorNote = 'chocolate' | 'floral' | 'caramel' | 'bold';
export type Style = 'black' | 'milky' | 'iced';

export interface BrewRecommendation {
  mood: Mood;
  flavor: FlavorNote;
  style: Style;
  menuItemId: string;
  reason: string;
}

export const recommendations: BrewRecommendation[] = [
  { mood: 'focused', flavor: 'chocolate', style: 'black', menuItemId: 'velvet-cortado', reason: 'The concentrated ristretto keeps you sharp. No milk dilution, pure focus fuel.' },
  { mood: 'focused', flavor: 'floral', style: 'black', menuItemId: 'v60-single-origin', reason: 'The Chikmagalur natural V60 is bright and complex — perfect for creative flow states.' },
  { mood: 'focused', flavor: 'caramel', style: 'milky', menuItemId: 'spiced-jaggery-latte', reason: 'The jaggery gives a slow energy curve, not a spike. Sustains deep work sessions.' },
  { mood: 'focused', flavor: 'bold', style: 'black', menuItemId: 'coorg-washed', reason: 'The Coorg washed Chemex is clean and assertive — excellent for long work stretches.' },
  { mood: 'cozy', flavor: 'chocolate', style: 'milky', menuItemId: 'spiced-jaggery-latte', reason: 'Warm spices, natural sweetness, and oat milk — the ultimate cozy companion.' },
  { mood: 'cozy', flavor: 'caramel', style: 'milky', menuItemId: 'cardamom-affogato', reason: 'Dessert-coffee perfection. Rich, indulgent, made for slow moments.' },
  { mood: 'cozy', flavor: 'floral', style: 'milky', menuItemId: 'velvet-cortado', reason: 'Silky milk and smooth espresso for a quiet, unhurried afternoon.' },
  { mood: 'cozy', flavor: 'bold', style: 'black', menuItemId: 'v60-single-origin', reason: 'Sip it slowly — the floral complexity opens up as it cools. A meditative cup.' },
  { mood: 'kick', flavor: 'bold', style: 'black', menuItemId: '18hr-cold-brew-tonic', reason: 'High-caffeine cold brew concentrate over tonic. The sharpest wake-up we offer.' },
  { mood: 'kick', flavor: 'chocolate', style: 'black', menuItemId: 'nitro-cold-brew', reason: 'Nitrogen-infused, silky, and powerful. No energy drink needed.' },
  { mood: 'kick', flavor: 'caramel', style: 'iced', menuItemId: 'nitro-cold-brew', reason: 'Nitro cold brew has a natural sweetness and serious caffeine punch. Iced perfection.' },
  { mood: 'kick', flavor: 'floral', style: 'iced', menuItemId: '18hr-cold-brew-tonic', reason: 'The Ratnagiri cold brew has floral notes that shine over ice with tonic bubbles.' },
  { mood: 'crisp', flavor: 'floral', style: 'iced', menuItemId: '18hr-cold-brew-tonic', reason: 'Light, effervescent, and floral — the most refreshing thing on our menu.' },
  { mood: 'crisp', flavor: 'caramel', style: 'iced', menuItemId: 'nitro-cold-brew', reason: 'The cascading nitro is crisp and refreshing with a natural caramel sweetness.' },
  { mood: 'crisp', flavor: 'chocolate', style: 'iced', menuItemId: 'nitro-cold-brew', reason: 'Dark chocolate notes, refreshing on ice. The most satisfying iced coffee we make.' },
  { mood: 'crisp', flavor: 'bold', style: 'black', menuItemId: 'coorg-washed', reason: 'The Coorg washed Chemex is bright and crisp — clarity in a cup.' },
];

export const moodLabels: Record<Mood, string> = {
  focused: 'Focused Work',
  cozy: 'Slow & Cozy',
  kick: 'Need a Kick',
  crisp: 'Cool & Crisp',
};

export const flavorLabels: Record<FlavorNote, string> = {
  chocolate: 'Chocolate & Nutty',
  floral: 'Floral & Citrus',
  caramel: 'Caramel & Sweet',
  bold: 'Bold & Earthy',
};

export const styleLabels: Record<Style, string> = {
  black: 'Black / Neat',
  milky: 'Creamy Milk',
  iced: 'Iced & Refreshing',
};
