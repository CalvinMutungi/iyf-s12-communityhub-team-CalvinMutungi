import { useState } from "react";

export default function JoinForm() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    setSubmitted(true);
  }

  return (
    <div>
      <h2>Join CommunityHub</h2>
      {submitted ? (
        <p>Welcome, {name}! Thanks for joining.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Join</button>
        </form>
      )}
    </div>
  );
}
