import { Card } from '../components/shared';

export default function About() {
  return (
    <Card title="About CommunityHub">
      <p style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
        CommunityHub is a team full-stack project built by Calvin Mutungi and Magdalene Wanyeki.
      </p>
      <p style={{ lineHeight: 1.6 }}>
        The React frontend uses client-side routing, custom hooks, shared UI components,
        and API integration with loading and error handling.
      </p>
    </Card>
  );
}
