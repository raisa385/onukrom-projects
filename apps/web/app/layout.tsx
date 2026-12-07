import type { Metadata } from 'next';
import { Navigation } from '../features/ui/navigation';
import { educationalDemo, site } from '../features/venue/site';
import './styles.css';

export const metadata: Metadata = {
  title: site.name + (educationalDemo ? ' | Educational demo' : ' | Football turf in Dhaka'),
  description: educationalDemo ? 'An educational multi-facility booking demo using sample data.' : 'Book football at The Goal House in Bashundhara R/A, Dhaka, through Turfly.',
  ...(educationalDemo ? { robots: { index: false, follow: false } } : {}),
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <Navigation/>
    {children}
    <footer className="footer shell"><div><strong>{site.name}</strong><p>{site.address}</p></div><a href={site.directionsUrl} className="font-semibold text-moss hover:underline">Get directions</a></footer>
  </body></html>;
}
