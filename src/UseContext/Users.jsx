import React, { useContext } from "react";
import User from "./user";
import "./Users.css";
import { UsersCreate } from "./CreateContext/UsersCreate";

const Users = () => {
  const { users } = useContext(UsersCreate);
  return (
    <div className="Parent">
      {users.map((user, id) => {
        return <User users={user} key={id} />;
      })}
    </div>
  );
};

export default Users;
