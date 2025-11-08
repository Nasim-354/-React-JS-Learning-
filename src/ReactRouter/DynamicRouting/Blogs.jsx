import React from "react";
import { useParams } from "react-router-dom";
import { newData } from "./Data";

const Blogs = () => {
  const { title } = useParams();

  // Find the matching blog by title
  const blog = newData.find((item) => item.title === title);

  const { description } = blog;

  return (
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
};

export default Blogs;
