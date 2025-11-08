import React from "react";
import { newData } from "./Data";
import "./Blog.css";
import { Link } from "react-router-dom";

const shortParagraph = (star, num) => {
  return star.length > num ? star.slice(0, num) + "..." : star;
};
const Blog = () => {
  return (
    <section>
      {newData.map((data, id) => {
        const { title, description } = data;
        return (
          <article key={id}>
            <h1>{title}</h1>
            <p>{shortParagraph(description, 30)}</p>
            <br />
            <Link to={`/blog/${title}`}>more</Link>
          </article>
        );
      })}
    </section>
  );
};

export default Blog;
