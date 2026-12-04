import { useState } from "react";

export default function Toggle() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Toggle Exercise</h2>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Message" : "Show Message"}
      </button>
      {show && <p>Hello! Toggle is working. I'm Magdalene Wanyeki.</p>}
    </div>
  );
}
