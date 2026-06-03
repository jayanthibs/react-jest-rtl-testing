import { useState } from "react";
function Counter({ initialCount }) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  const reverseSign = () => {
    setCount((prev) => prev * -1);
  };

  return (
    <>
      <h3>Count:<h4 data-testid = "count"> {count}</h4> </h3>
      <div className="count-buttons">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={reverseSign}>Reverse Sign</button>
      </div>
    </>
  );
}

export default Counter;
