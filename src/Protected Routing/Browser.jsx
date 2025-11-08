import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import AddBlog from "./pages/AddBlog";
import Error from "./pages/Error";
import Navigation from "./Navigation";
import Protected from "./Protected";
const Browser = () => {
  const [isLogin, setIsLogIn] = useState(false);
  return (
    <BrowserRouter>
      <Navigation />
      {isLogin ? (
        <button onClick={() => setIsLogIn(!isLogin)}>Log Out</button>
      ) : (
        <button onClick={() => setIsLogIn(!isLogin)}>Log In</button>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/add-blog"
          element={
            <Protected isLogin={isLogin}>
              <AddBlog />
            </Protected>
          }
        />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Browser;
