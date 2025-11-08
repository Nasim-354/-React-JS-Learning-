import React, { useMemo } from "react";
import { memo } from "react";
const ChildApp = ({ parentData, childIncrement }) => {
  console.log("child rendering");

  const calculate = useMemo(() => {
    let number = 0;
    for (let index = 0; index < 5000000000; index++) {
      number++;
    }
    return number;
  }, []);

  return (
    <div>
      <p>useMemo counting {calculate}</p>
      <h1>child {parentData} numbering</h1>
      <button type="button" onClick={childIncrement}>
        +
      </button>
    </div>
  );
};
export default memo(ChildApp);
