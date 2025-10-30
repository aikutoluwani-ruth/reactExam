import { useState } from "react";

export default function ToggleText() {
  const [showText, setShowtext] = useState(false)

  return (
    <div>
      {showText && <h1>Hello World</h1>}
      <button onClick={() => setShowtext((prev) => !prev)}>
        Toggle {showText ? "Hide" : "Show"}
      </button>
    </div>
  );
}
