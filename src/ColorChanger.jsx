import { useState } from "react";

let color = ["red", "blue", "green", "yellow"];
export default function ColorChanger() {
  const [bgColor, setBgColor] = useState("Purple");

  function handleColor() {
    let currentColor = Math.floor(Math.random() % Array.length);
  }

  return (
    <div style={{ backgroundColor: bgColor, height: 200 }}>
      <div>
        <button onClick={() => handleColor}>Change Color</button>
      </div>
    </div>
  );
}
