import React, { useContext } from "react";
import { UserContext } from "./UseContext";

const DrillingComponent = () => {
  const { Value, text } = useContext(UserContext);
  console.log(Value);
  return (
    <div>
      <h4>{Value.id}</h4>
      <h4>{Value.name}</h4>
      <h4>{text}</h4>
    </div>
  );
};

export default DrillingComponent;
