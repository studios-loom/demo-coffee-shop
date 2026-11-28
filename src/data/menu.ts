export type MenuCategory = 'espresso' | 'pourover' | 'coldbrew' | 'bakes';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  prepTime: number; // base minutes
  tastingNotes: string[];
  imageQuery: string; // for fallback SVG
}

export const menuItems: MenuItem[] = [
  {
    id: 'velvet-cortado',
    name: 'Velvet Cortado',
    description: 'Equal parts ristretto and silky steamed milk. Smooth, balanced, deeply satisfying.',
    price: 220,
    category: 'espresso',
    prepTime: 4,
    tastingNotes: ['Dark Chocolate', 'Hazelnut', 'Creamy'],
    imageQuery: 'cortado coffee',
  },
  {
    id: 'spiced-jaggery-latte',
    name: 'Spiced Jaggery Latte',
    description: 'Single-origin espresso with hand-crushed jaggery, cinnamon, cardamom, and oat milk.',
    price: 260,
    category: 'espresso',
    prepTime: 5,
    tastingNotes: ['Jaggery', 'Cardamom', 'Warm Spice'],
    imageQuery: 'spiced latte',
  },
  {
    id: 'cardamom-affogato',
    name: 'Cardamom Espresso Affogato',
    description: 'Double ristretto poured over house-made cardamom vanilla kulfi. Pure indulgence.',
    price: 280,
    category: 'espresso',
    prepTime: 3,
    tastingNotes: ['Cardamom', 'Vanilla', 'Bittersweet'],
    imageQuery: 'affogato coffee',
  },
  {
    id: 'v60-single-origin',
    name: 'Single-Origin V60',
    description: 'Chikmagalur natural process, pour-over brewed to order. Floral, winey, alive.',
    price: 240,
    category: 'pourover',
    prepTime: 7,
    tastingNotes: ['Blueberry', 'Jasmine', 'Honey'],
    imageQuery: 'v60 pour over coffee',
  },
  {
    id: 'coorg-washed',
    name: 'Coorg Washed Chemex',
    description: 'Bright, clean Coorg washed lot brewed in a 6-cup Chemex. Crisp and citrus-forward.',
    price: 260,
    category: 'pourover',
    prepTime: 8,
    tastingNotes: ['Lemon Zest', 'Green Apple', 'Clean'],
    imageQuery: 'chemex coffee',
  },
  {
    id: '18hr-cold-brew-tonic',
    name: '18-Hour Cold Brew Tonic',
    description: '18-hour Ratnagiri cold steep over ice with premium Indian tonic. Crisp and refreshing.',
    price: 250,
    category: 'coldbrew',
    prepTime: 2,
    tastingNotes: ['Dark Cherry', 'Fizzy', 'Bitter-Sweet'],
    imageQuery: 'cold brew tonic coffee',
  },
  {
    id: 'nitro-cold-brew',
    name: 'Nitro Cold Brew',
    description: 'Nitrogen-infused 24-hour cold brew on tap. Cascading, creamy, no milk needed.',
    price: 270,
    category: 'coldbrew',
    prepTime: 2,
    tastingNotes: ['Chocolate', 'Silky', 'Natural Sweet'],
    imageQuery: 'nitro cold brew',
  },
  {
    id: 'burnt-basque',
    name: 'Burnt Basque Cheesecake',
    description: 'Our signature caramelized-top basque. Rich, wobbly, slightly smoky. Pairs beautifully with any espresso.',
    price: 310,
    category: 'bakes',
    prepTime: 1,
    tastingNotes: ['Caramel', 'Cream Cheese', 'Smoky'],
    imageQuery: 'burnt basque cheesecake',
  },
  {
    id: 'tahini-cardamom-cookie',
    name: 'Tahini & Cardamom Cookie',
    description: 'Sesame-rich, lightly spiced, crispy edges and a soft center. House-baked daily.',
    price: 180,
    category: 'bakes',
    prepTime: 1,
    tastingNotes: ['Sesame', 'Cardamom', 'Butterscotch'],
    imageQuery: 'tahini cookie',
  },
];

export const categoryLabels: Record<MenuCategory, string> = {
  espresso: 'Signature Espresso',
  pourover: 'Pour-Over',
  coldbrew: 'Cold Brew',
  bakes: 'Artisanal Bakes',
};
