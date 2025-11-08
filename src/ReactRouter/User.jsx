import React, { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

const User = () => {
  //   const { userId } = useParams();
  const [searchParams, setSearParams] = useSearchParams();
  const [user, setUser] = useState("");
  const [age, setAge] = useState("");
  //   console.log();
  const handelChange = (e) => {
    e.preventDefault();
    setSearParams({
      name: user,
      age,
    });
    setAge("");
    setUser("");
  };
  return (
    <div>
      <h1>i'm user</h1>
      <form onSubmit={handelChange}>
        <input
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          type="tel"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">find</button>
      </form>

      {/* <h2>{searchParams.get("id")}</h2>
      <h2>{searchParams.get("name")}</h2>
      <h2>{searchParams.get("age")}</h2> */}
    </div>
  );
};

export default User;
