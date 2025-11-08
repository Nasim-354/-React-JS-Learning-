import React from "react";
import {
  ToastContainer,
  toast,
  Bounce,
  Slide,
  Flip,
  Zoom,
} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Toastify() {
  const handelClick = () => {
    toast("hello toastify");
  };
  return (
    <div>
      <h1>hello Toastify</h1>

      <button onClick={handelClick}>check the toastify</button>
      <ToastContainer
        position="top-center"
        autoClose={5080}
        limit={4}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="light"
        transition={Slide}
      />
    </div>
  );
}
