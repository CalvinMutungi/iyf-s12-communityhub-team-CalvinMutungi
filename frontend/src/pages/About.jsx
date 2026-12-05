import { Card } from '../components/shared';
import Greeting from '../exercises/Greeting';
import MembersList from '../exercises/MembersList';

export default function About() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card title="About CommunityHub">
        <p style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
          CommunityHub is a collaborative project built by Calvin Mutungi (Frontend) and
          Magdalene Wanyeki (Backend).
        </p>
        <p style={{ lineHeight: 1.6 }}>
          Configure <code>VITE_API_URL</code> (for example in <code>frontend/.env</code>) to
          point directly to the Express API server, with automatic fallback to JSONPlaceholder
          when running standalone.
        </p>
      </Card>

      <Card title="Team Spotlight">
        <Greeting name="Calvin Mutungi" role="Frontend Lead" />
      </Card>

      <Card title="Community Roster">
        <MembersList />
      </Card>
    </div>
  );
}
