import React, { useRef } from "react";

export default function FunctionUseRef() {
  const userName = useRef();
  const userPassword = useRef();
  const handelSubmit = (e) => {
    e.preventDefault();
    console.log(userName.current.value, userPassword.current.value);
    userName.current.style.background = "red";
    userPassword.current.style.background = "green";
  };
  return (
    <form onSubmit={handelSubmit}>
      <div>
        <label htmlFor="text">Your text :</label>
        <input type="text" placeholder="Your text..." ref={userName} />
      </div>
      <div>
        <label htmlFor="password">Your password :</label>
        <input
          type="password"
          placeholder="Your password..."
          ref={userPassword}
        />
      </div>
      <button type="submit">Register</button>
    </form>
  );
}
