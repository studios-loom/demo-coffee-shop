export type CrowdLevel = 'quiet' | 'moderate' | 'lively';

export interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  area: string;
  crowdLevel: CrowdLevel;
  waitTime: number; // minutes
  tags: string[];
  hours: string;
  counterName: string;
  counterNumber: number;
}

export const branches: Branch[] = [
  {
    id: 'hazratganj',
    name: 'Hazratganj Flagship',
    shortName: 'Hazratganj',
    address: 'Mahatma Gandhi Marg, Hazratganj',
    area: 'Hazratganj, Lucknow',
    crowdLevel: 'quiet',
    waitTime: 3,
    tags: ['Fast Wi-Fi', 'Power Outlets', 'Quiet Zone'],
    hours: 'Mon–Sun · 7:30 AM – 10:00 PM',
    counterName: 'Hazratganj Espresso Bar',
    counterNumber: 2,
  },
  {
    id: 'gomtinagar',
    name: 'Gomti Nagar Studio',
    shortName: 'Gomti Nagar',
    address: 'Vibhuti Khand, Gomti Nagar',
    area: 'Gomti Nagar, Lucknow',
    crowdLevel: 'moderate',
    waitTime: 6,
    tags: ['Outdoor Seating', 'Fast Wi-Fi', 'Work Desks'],
    hours: 'Mon–Sun · 8:00 AM – 10:30 PM',
    counterName: 'Gomti Nagar Brew Counter',
    counterNumber: 1,
  },
  {
    id: 'aliganj',
    name: 'Aliganj Roastery',
    shortName: 'Aliganj',
    address: 'Sector H, Aliganj',
    area: 'Aliganj, Lucknow',
    crowdLevel: 'lively',
    waitTime: 9,
    tags: ['Live Roaster View', 'Tasting Bar', 'Outdoor Seating'],
    hours: 'Mon–Sun · 8:00 AM – 11:00 PM',
    counterName: 'Aliganj Roastery Counter',
    counterNumber: 3,
  },
];
