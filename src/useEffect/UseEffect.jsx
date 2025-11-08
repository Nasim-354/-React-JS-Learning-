import React, { useEffect, useState } from "react";

export default function UseEffect() {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    console.log("useEffect");
  }, [count]);
  return (
    <div>
      {console.log("rendering")}
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount((count) => count + 1);
        }}
      >
        +
      </button>
      {console.log(!isLoading)}
      <button
        onClick={() => {
          setIsLoading();
        }}
      >
        +
      </button>
    </div>
  );
}
