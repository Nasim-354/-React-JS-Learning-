import React, { useEffect, useState } from "react";

export default function DataFetch() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => {
          if (!response.ok) {
            throw Error("Fetch is not successful");
          } else {
            return response.json();
          }
        })
        .then((Data) => {
          setData(Data);
          setLoading(false);
          // console.log(data);
        })
        .catch((error) => {
          setError(error.message);
        });
    }, 2000);
  }, []);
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
