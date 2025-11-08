import React, { Component, createRef } from "react";

export default class ClassComponent extends Component {
  constructor(props) {
    super(props);
    // Must call createRef() — not just reference it
    this.userNameRef = createRef();
    this.userPasswordRef = createRef();
    this.state = {};

    this.onSubmit = this.onSubmit.bind(this);
  }

  onSubmit(e) {
    e.preventDefault();
    // Access the current input value
    const useName = this.userNameRef.current.value;
    const usePassword = this.userNameRef.current.value;
    console.log(useName, usePassword);
    this.userNameRef.current.style.color = "red";
    this.userPasswordRef.current.style.color = "green";
  }

  render() {
    return (
      <form onSubmit={this.onSubmit}>
        <div>
          <label htmlFor="text">Your text :</label>
          <input
            type="text"
            placeholder="Your text..."
            ref={this.userNameRef}
          />
        </div>
        <div>
          <label htmlFor="password">Your password :</label>
          <input
            type="password"
            placeholder="Your password..."
            ref={this.userPasswordRef}
          />
        </div>
        <button type="submit">Register</button>
      </form>
    );
  }
}
