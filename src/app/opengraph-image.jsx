import { OG_SIZE, ogCard } from '../lib/ogImage';

export const alt = 'Casa Dev: design, marketing and development for businesses that sell online';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ eyebrow: 'Casa Dev · Los Angeles', title: 'Your developer, designer and marketer, without three full-time hires.' });
}
