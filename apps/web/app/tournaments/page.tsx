import type { Metadata } from 'next';
import { InfoPage } from '../../features/info/info-page';
import { TournamentRequestForm } from '../../features/tournaments/request-form';
import { site } from '../../features/venue/site';

export const metadata: Metadata = { title: 'Host a tournament | ' + site.name };

export default function TournamentsPage() {
  return <InfoPage title="Host a tournament" description="Send a request for tournament time at The Goal House.">
    <TournamentRequestForm/>
  </InfoPage>;
}
