import React, { useState } from "react";
import Component2 from "./Component2";
import DrillingComponent from "./DrillingComponent";
import { UserContext } from "./UseContext";
const Component1 = () => {
  const [Value, setValue] = useState({ id: 1, name: "ahmed" });
  const [text, setText] = useState("Hello i'm text");

  return (
    <UserContext.Provider value={{ Value, text }}>
      <h1>Welcome to props</h1>
      <Component2 user={Value} />
      <DrillingComponent />
    </UserContext.Provider>
  );
};

export default Component1;
