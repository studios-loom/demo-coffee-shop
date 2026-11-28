export type BrewMethod = 'espresso' | 'v60' | 'frenchpress' | 'coldbrew';

export interface BrewSpec {
  id: BrewMethod;
  label: string;
  grindSize: number; // 1-10 scale (1=finest, 10=coarsest)
  grindLabel: string;
  waterTemp: number; // Celsius
  extractionTime: string;
  brewRatio: string;
  flavorProfile: string;
  description: string;
}

export const brewSpecs: BrewSpec[] = [
  {
    id: 'espresso',
    label: 'Espresso',
    grindSize: 2,
    grindLabel: 'Extra Fine',
    waterTemp: 93,
    extractionTime: '25–30 seconds',
    brewRatio: '1:2 (Coffee:Water)',
    flavorProfile: 'Concentrated · Bold · Complex',
    description: 'High pressure forces hot water through a compact puck of finely-ground coffee. Produces a small, intense shot with crema.',
  },
  {
    id: 'v60',
    label: 'Pour-Over V60',
    grindSize: 5,
    grindLabel: 'Medium',
    waterTemp: 94,
    extractionTime: '3:00–3:30 minutes',
    brewRatio: '1:15 (Coffee:Water)',
    flavorProfile: 'Bright · Floral · Clean',
    description: 'Spiral ribs and a large single hole guide water through coffee grounds in a steady spiral, producing a clean, complex cup.',
  },
  {
    id: 'frenchpress',
    label: 'French Press',
    grindSize: 8,
    grindLabel: 'Coarse',
    waterTemp: 96,
    extractionTime: '4:00 minutes',
    brewRatio: '1:12 (Coffee:Water)',
    flavorProfile: 'Full-Body · Rich · Earthy',
    description: 'Full immersion brewing. Coffee steeps directly in hot water and is separated by pressing a metal mesh plunger.',
  },
  {
    id: 'coldbrew',
    label: 'Cold Brew',
    grindSize: 9,
    grindLabel: 'Extra Coarse',
    waterTemp: 4, // fridge temp
    extractionTime: '18–24 hours',
    brewRatio: '1:8 (Coffee:Water)',
    flavorProfile: 'Smooth · Sweet · Low Acid',
    description: 'Coarsely ground coffee steeps in cold water for 18–24 hours. The result is a smooth, naturally sweet concentrate with almost no bitterness.',
  },
];
