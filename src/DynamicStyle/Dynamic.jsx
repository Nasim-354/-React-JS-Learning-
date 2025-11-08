import React, { useEffect, useState } from "react";

export default function Dynamic() {
  const [Name, setName] = useState("");
  const [changeColor, setChangeColor] = useState(false);

  const changeHandel = (e) => {
    setName(e.target.value);
  };

  useEffect(() => {
    if (Name.length < 3) {
      setChangeColor(false);
    } else {
      setChangeColor(true);
    }
  });
  const error = false;
  return (
    <div>
      <h1>welcome to Dynamic color</h1>

      <h3
        style={{
          color: error ? "red" : "green",
          background: error ? "black" : "greenyellow",
        }}
      >
        Changing colors
      </h3>

      <input
        type="text"
        onChange={changeHandel}
        value={Name}
        style={{ background: changeColor ? "green" : "red" }}
      />
    </div>
  );
}
