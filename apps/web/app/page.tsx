import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { FacilityBooking } from '../features/venue/facility-booking';
import { educationalDemo, site } from '../features/venue/site';

export default function Home() {
  return <main className="shell">
    <section className="pitch-hero">
      <div className="pitch-hero-copy">
        <a href={site.directionsUrl} className="pitch-location"><MapPin size={15}/>{site.location}</a>
        <h1>The Goal<br/><em>House</em></h1>
        <p>Book a 90-minute football session in Bashundhara R/A. Check live availability and prices on Turfly.</p>
        <div className="pitch-actions">
          <a href={site.bookingUrl} className="button pitch-primary">Book on Turfly <ArrowUpRight size={18}/></a>
          <a href="#photos" className="pitch-text-link">See the pitch <ArrowDownRight size={17}/></a>
        </div>
      </div>
      <div className="pitch-hero-picture" role="img" aria-label="The Goal House football turf"/>
    </section>
    <section id="photos" className="facility-section">
      <div className="section-heading pitch-heading"><div><h2>The pitch</h2><p>Football turf with parking and Wi-Fi. Up to 20 players per slot.</p></div></div>
      <div className="pitch-gallery">
        {[3, 4, 5, 6, 7].map(number => <img key={number} src={'/facilities/goal-house-' + number + '.webp'}
          alt="Photo of The Goal House football venue" loading="lazy"/>)}
      </div>
    </section>
    {educationalDemo && <FacilityBooking/>}
  </main>;
}
