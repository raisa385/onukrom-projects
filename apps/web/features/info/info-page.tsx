import { ArrowUpRight } from 'lucide-react';
import { site } from '../venue/site';
import type { ReactNode } from 'react';

export function InfoPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <main className="shell inner info-page">
    <header className="info-heading">
      <h1>{title}</h1><p>{description}</p>
    </header>
    <div className="info-content">{children}</div>
  </main>;
}

export function BookingLink() {
  return <a href={site.bookingUrl} className="button primary">Book on Turfly <ArrowUpRight size={17}/></a>;
}
