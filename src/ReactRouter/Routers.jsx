import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./Navigation";

// pages
import Blog from "./DynamicRouting/Blog";
import Blogs from "./DynamicRouting/Blogs";
import Home from "./Home";
import About from "./About";
import Service from "./Service";
import User from "./User";
import Error from "./Error";

const Routers = () => {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/service" element={<Service />}></Route>
        <Route path="/blog" element={<Blog />}></Route>
        <Route path="/blog/:title" element={<Blogs />}></Route>
        <Route path="/user" element={<User />}></Route>
        <Route path="*" element={<Error />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Routers;
