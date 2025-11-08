import React, { useState } from "react";
import User from "./User";
export default function Users() {
  const [user, setUser] = useState("");
  const [userId, setUserId] = useState("");
  return (
    <div>
      <h1>Welcome to propsType</h1>
      <User user={user} userId={userId} />
    </div>
  );
}
