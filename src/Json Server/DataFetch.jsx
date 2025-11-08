import axios from "axios";
import React, { useEffect, useState } from "react";

const DataFetch = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/blogs")
      .then((res) => {
        setPosts(res.data);
      })
      .catch((error) => {
        setPosts("data problems", error);
      });
  });
  return (
    <div>
      <h1>hello</h1>

      {posts.map((data) => {
        const { id, name, des } = data;
        return (
          <article key={id}>
            <h3>{name}</h3>
            <p>{des}</p>
          </article>
        );
      })}
    </div>
  );
};

export default DataFetch;
