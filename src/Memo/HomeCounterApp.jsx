import { contentSecurityPolicy } from "helmet";
import React, { useCallback, useState } from "react";
import ChildApp from "./ChildApp";

const HomeCounterApp = () => {
  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(false);

  console.log("Parent rendering");
  const clickHandle = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <div>
      {toggle ? (
        <button type="button" onClick={() => setToggle(!toggle)}>
          oN
        </button>
      ) : (
        <button type="button" onClick={() => setToggle(!toggle)}>
          oFF
        </button>
      )}
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <ChildApp parentData={count} childIncrement={clickHandle} />
    </div>
  );
};

export default HomeCounterApp;
