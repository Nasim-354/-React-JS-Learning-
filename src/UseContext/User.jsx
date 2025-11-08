import React, { useContext } from "react";
import { UsersCreate } from "./CreateContext/UsersCreate";
const User = ({ users }) => {
  const { users: allUsers, setUsers } = useContext(UsersCreate);
  const { id, name } = users;

  const onRemove = (id) => {
    const dataFiltering = allUsers.filter((data) => data.id !== id);
    setUsers(dataFiltering);
  };
  return (
    <div>
      <h1>{id}</h1>
      <h1>{name}</h1>
      <button
        onClick={() => {
          onRemove(users.id);
        }}
        type="submit"
      >
        remove
      </button>
    </div>
  );
};

export default User;
