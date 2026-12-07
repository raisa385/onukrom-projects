import type { Metadata } from 'next';
import { MapPin } from 'lucide-react';
import { BookingLink, InfoPage } from '../../features/info/info-page';
import { site } from '../../features/venue/site';

export const metadata: Metadata = { title: 'About | ' + site.name };

export default function AboutPage() {
  return <InfoPage title={'About ' + site.name} description="A football turf in Bashundhara R/A, Dhaka.">
    <div className="about-pitch" role="img" aria-label="The Goal House football turf"/>
    <section className="card info-card">
      <h2>Plan your visit</h2>
      <p>Sessions run for 90 minutes and accommodate up to 20 players. Parking and Wi-Fi are available.</p>
      <p>{site.address}</p>
      <div className="flex flex-wrap gap-3">
        <BookingLink/>
        <a href={site.directionsUrl} className="button secondary"><MapPin size={17}/> Get directions</a>
      </div>
    </section>
  </InfoPage>;
}
