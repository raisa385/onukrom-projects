export const site = {
  name: 'The Goal House',
  wordmark: 'THE GOAL HOUSE',
  location: 'Bashundhara R/A, Dhaka',
  address: 'Plot 1063, Block I, Centrum, Dhaka 1229',
  bookingUrl: 'https://turfly.app/t/c4740f19-2a33-4047-bf0f-cb59a62dfa24',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Goal+House%2C+Plot+1063%2C+Block+I%2C+Bashundhara+R%2FA',
};

export const educationalDemo = process.env.NEXT_PUBLIC_EDUCATIONAL_DEMO === 'true';

export interface Facility {
  slug: string;
  name: string;
  sport: string;
  description: string;
  bookable: boolean;
}

export const facilityOrder = ['futsal', 'badminton', 'swimming', 'cricket', 'gym', 'billiards'];

export const sportLabel: Record<string, string> = {
  futsal: 'Football', badminton: 'Racquet sport', swimming: 'Aquatics', cricket: 'Cricket', gym: 'Fitness', billiards: 'Cue sport', other: 'Facility',
};

export function facilityImage(sport: string) {
  return facilityOrder.includes(sport) ? '/facilities/' + sport + '.webp' : '/facilities/futsal.webp';
}
