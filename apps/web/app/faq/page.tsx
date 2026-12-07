import type { Metadata } from 'next';
import { BookingLink, InfoPage } from '../../features/info/info-page';
import { site } from '../../features/venue/site';

export const metadata: Metadata = { title: 'Frequently asked questions | ' + site.name };

const questions = [
  { question: 'How do I book a slot?', answer: <>Open <a href={site.bookingUrl}>The Goal House on Turfly</a>, choose an available time, and follow the checkout instructions.</> },
  { question: 'How long is a session, and what does it cost?', answer: <>A standard slot is 90 minutes. Check Turfly for current prices and availability.</> },
  { question: 'How many people can play?', answer: <>Turfly lists up to 20 players per slot.</> },
  { question: 'When should we arrive?', answer: <>Arrive at least 15 minutes before kickoff. The person who booked should be there to show the confirmation.</> },
  { question: 'Where is the turf?', answer: <>{site.address}. <a href={site.directionsUrl}>Get directions</a>.</> },
  { question: 'Do you have parking and Wi-Fi?', answer: <>Yes, both are listed as available at the venue.</> },
];

export default function FaqPage() {
  return <InfoPage title="Frequently asked questions" description="Booking, session details, and getting to The Goal House.">
    <section className="card faq-list" aria-label="Booking questions">
      {questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
    <BookingLink/>
  </InfoPage>;
}
