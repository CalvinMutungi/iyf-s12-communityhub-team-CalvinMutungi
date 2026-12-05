export default function MembersList() {
  const members = ["Magdalene Wanyeki", "Mary", "John", "Grace", "David"];

  return (
    <div>
      <h2>Community Members</h2>
      <ul>
        {members.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>
    </div>
  );
}
