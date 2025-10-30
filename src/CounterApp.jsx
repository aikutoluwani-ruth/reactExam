import { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    if (count >= 100) {
      setCount(100);
    } else {
      setCount(count + 1);
    }
  }

  function handleDecrement() {
    if (count < 0) {
        setCount( count + 1)
    } else {
       setCount(0) 
    }
  }

  return (
    <div>
      <button onClick={() => handleIncrement()}>+</button>
      <span> {count} </span>
      <button onClick={() => handleDecrement()}>-</button>
    </div>
  );
}
