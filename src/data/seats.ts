export type SeatZone = 'window' | 'desk' | 'quiet' | 'outdoor';
export type SeatStatus = 'available' | 'reserved' | 'selected';

export interface Seat {
  id: string;
  code: string;
  zone: SeatZone;
  label: string;
  perks: string[];
  x: number; // SVG coordinates
  y: number;
  width: number;
  height: number;
}

export const cafeSeats: Seat[] = [
  // Window Bar (W1-W4, x=40)
  { id: 'w1', code: 'W1', zone: 'window', label: 'Window Bar', perks: ['Natural Light', 'Street View', 'Power Outlet'], x: 40, y: 80, width: 28, height: 22 },
  { id: 'w2', code: 'W2', zone: 'window', label: 'Window Bar', perks: ['Natural Light', 'Power Outlet', 'Corner Spot'], x: 40, y: 112, width: 28, height: 22 },
  { id: 'w3', code: 'W3', zone: 'window', label: 'Window Bar', perks: ['Natural Light', 'Street View'], x: 40, y: 144, width: 28, height: 22 },
  { id: 'w4', code: 'W4', zone: 'window', label: 'Window Bar', perks: ['Natural Light', 'Best Morning Light'], x: 40, y: 176, width: 28, height: 22 },
  // Work Desks (D1-D4, x=138)
  { id: 'd1', code: 'D1', zone: 'desk', label: 'Work Desk', perks: ['Power Socket', 'High-Speed Wi-Fi', 'Monitor Riser'], x: 138, y: 80, width: 38, height: 26 },
  { id: 'd2', code: 'D2', zone: 'desk', label: 'Work Desk', perks: ['Power Socket', 'High-Speed Wi-Fi'], x: 138, y: 114, width: 38, height: 26 },
  { id: 'd3', code: 'D3', zone: 'desk', label: 'Work Desk', perks: ['Power Socket', 'High-Speed Wi-Fi', 'Quiet Corner'], x: 138, y: 148, width: 38, height: 26 },
  { id: 'd4', code: 'D4', zone: 'desk', label: 'Work Desk', perks: ['Power Socket', 'High-Speed Wi-Fi'], x: 138, y: 182, width: 38, height: 26 },
  // Quiet Booths (Q1-Q2, x=240)
  { id: 'q1', code: 'Q1', zone: 'quiet', label: 'Quiet Corner Booth', perks: ['Semi-Private', 'Soft Lighting', 'Plush Seating'], x: 240, y: 80, width: 50, height: 52 },
  { id: 'q2', code: 'Q2', zone: 'quiet', label: 'Quiet Corner Booth', perks: ['Semi-Private', 'Soft Lighting', 'Corner Location'], x: 240, y: 144, width: 50, height: 52 },
  // Outdoor (P1-P3, x=340)
  { id: 'p1', code: 'P1', zone: 'outdoor', label: 'Outdoor Courtyard', perks: ['Open Air', 'Garden View', 'Pet Friendly'], x: 340, y: 80, width: 36, height: 32 },
  { id: 'p2', code: 'P2', zone: 'outdoor', label: 'Outdoor Courtyard', perks: ['Open Air', 'Umbrella Shade'], x: 340, y: 122, width: 36, height: 32 },
  { id: 'p3', code: 'P3', zone: 'outdoor', label: 'Outdoor Courtyard', perks: ['Open Air', 'Best Sunset Spot'], x: 340, y: 164, width: 36, height: 32 },
];

// Pre-seeded reserved seats for realism
export const defaultReservedSeats: Record<string, string[]> = {
  hazratganj: ['w1', 'w3', 'd2', 'd4', 'q1', 'p2'],
  gomtinagar: ['w2', 'w4', 'd1', 'd3', 'q2', 'p1', 'p3'],
  aliganj: ['w1', 'w2', 'd1', 'd2', 'd3', 'q1', 'q2', 'p1'],
};

export const timeSlots = ['10:00 AM', '12:30 PM', '2:00 PM', '4:00 PM', '6:30 PM', '8:00 PM'];
