import React, { useState, useEffect } from "react";
import UseFetch from "./UseFetch";

export default function UesEffectHook() {
  const { data, error, loading } = UseFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return (
    <div>
      {loading && <h1>Page is Loading...</h1>}
      {<p>{error}</p>}
      {data.map((todo) => {
        return (
          <p key={todo.id}>
            {todo.id}. {todo.title}
          </p>
        );
      })}
    </div>
  );
}
