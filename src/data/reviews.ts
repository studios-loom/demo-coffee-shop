export type ReviewCategory = 'all' | 'coffee' | 'ambiance' | 'work-friendly';

export interface Review {
  id: string;
  name: string;
  rating: number;
  category: Exclude<ReviewCategory, 'all'>;
  comment: string;
  date: string;
  verified?: boolean;
}

export const demoReviews: Review[] = [
  {
    id: 'r1',
    name: 'Arjun Mehra',
    rating: 5,
    category: 'coffee',
    comment: "The Single-Origin V60 is unlike anything I've had in Lucknow. Blueberry forward, clean finish. These folks actually know what they're doing.",
    date: '2026-11-10',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Priya Kapoor',
    rating: 5,
    category: 'ambiance',
    comment: 'The minimalist interiors feel genuinely calm — not trying-too-hard-to-be-aesthetic calm, but actually quiet and thoughtful. My new weekend ritual.',
    date: '2026-11-14',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Siddharth Joshi',
    rating: 5,
    category: 'work-friendly',
    comment: 'Spent 4 hours at Gomti Nagar Studio. Fast Wi-Fi, power at every desk, and nobody rushing you. The Nitro Cold Brew kept me going. Ideal co-working spot.',
    date: '2026-11-16',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Ananya Singh',
    rating: 4,
    category: 'coffee',
    comment: "Spiced Jaggery Latte is a genuinely clever drink — the jaggery and cardamom balance the espresso's bitterness beautifully. Will be back for this every week.",
    date: '2026-11-18',
    verified: false,
  },
  {
    id: 'r5',
    name: 'Rahul Verma',
    rating: 5,
    category: 'ambiance',
    comment: 'The Aliganj Roastery smells incredible. Watching the roasting process live while sipping a cortado is a full sensory experience. Must-visit in Lucknow.',
    date: '2026-11-20',
    verified: true,
  },
  {
    id: 'r6',
    name: 'Meera Nair',
    rating: 5,
    category: 'work-friendly',
    comment: 'Window Bar seats at Hazratganj are perfect for solo work. Natural light, quiet corner, power outlet within reach. The pre-order system means zero wait time.',
    date: '2026-11-22',
    verified: true,
  },
];
