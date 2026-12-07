import type { Metadata } from 'next';
import { InfoPage } from '../../features/info/info-page';
import { site } from '../../features/venue/site';

export const metadata: Metadata = { title: 'House rules | ' + site.name };

export default function RulesPage() {
  return <InfoPage title="House rules" description="Booking and pitch rules for The Goal House.">
    <section className="card info-card"><h2>Bookings and arrival</h2><ul>
      <li>Pay the required non-refundable advance to confirm your booking.</li>
      <li>Arrive at least 15 minutes early. The person who booked must be present and show the confirmation before entry.</li>
      <li>Warm-up and cool-down count toward your slot. Leave the pitch promptly when your time ends.</li>
    </ul></section>
    <section className="card info-card"><h2>On the pitch</h2><ul>
      <li>Wear flat turf shoes or non-marking sports shoes. Studs and bare feet are prohibited.</li>
      <li>Keep food, gum, sugary drinks, and glass off the pitch.</li>
      <li>Players, referees, and authorized staff may enter the enclosure. Spectators should stay in designated areas.</li>
    </ul><p><a href={site.bookingUrl}>Read the full house rules on Turfly</a>.</p></section>
  </InfoPage>;
}
