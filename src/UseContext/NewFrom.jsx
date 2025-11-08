import React, { useState } from "react";

const NewFrom = ({ inputAdd }) => {
  const [userText, setUserText] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();
    inputAdd({ name: userText });
    setUserText("");
  };
  return (
    <>
      <form onSubmit={handelSubmit}>
        <input
          type="text"
          name=""
          id=""
          placeholder="your text...."
          onChange={(e) => setUserText(e.target.value)}
          value={userText}
        />
        <button type="submit">Add</button>
      </form>
    </>
  );
};

export default NewFrom;
