import React, { useState } from "react";
import Users from "./Users";
import NewFrom from "./NewFrom";
import { UsersCreate } from "./CreateContext/UsersCreate";
const Home = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "nasim",
    },
    {
      id: 2,
      name: "ahmed",
    },
    {
      id: 3,
      name: "ahmed",
    },
  ]);
  const inputAdd = (receive) => {
    const newUser = {
      id: new Date().getTime().toString(),
      name: receive.name,
    };
    setUsers((pre) => {
      return [...pre, newUser];
    });
  };

  return (
    <UsersCreate.Provider value={{ users, setUsers }}>
      <div>
        <h1>welcome to app context</h1>
        <NewFrom inputAdd={inputAdd} />
        <Users />
      </div>
    </UsersCreate.Provider>
  );
};

export default Home;
