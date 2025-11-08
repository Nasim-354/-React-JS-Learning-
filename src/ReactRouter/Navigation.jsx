import React from "react";
import "./Navigation.css";
import { NavLink } from "react-router-dom";
const Navigation = () => {
  return (
    <nav>
      <NavLink className="a" to="/">
        Home
      </NavLink>

      <NavLink className="a" to="/about">
        About
      </NavLink>

      <NavLink className="a" to="/service">
        Service
      </NavLink>
      <NavLink to="/blog" className="a">
        Blogs
      </NavLink>
    </nav>
  );
};

export default Navigation;
