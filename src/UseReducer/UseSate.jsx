import React, { use, useState } from "react";

const Modal = ({ textModal }) => {
  return <p style={{ color: "green" }}>{textModal}</p>;
};

const UseSate = () => {
  const [inputText, setInputText] = useState("");
  const [addBook, setAddBook] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [textModal, setTextModal] = useState("");
  const handelChange = (e) => {
    setInputText(e.target.value);
  };

  const handelSubmit = (e) => {
    e.preventDefault();

    setAddBook((previous) => {
      return [...previous, inputText];
    });
    setModalOpen(true);
    setTextModal("added book");
    setInputText("");
  };
  return (
    <div>
      <h1>Book list</h1>
      <form onSubmit={handelSubmit}>
        <input
          type="text"
          placeholder="Added items"
          onChange={handelChange}
          value={inputText}
        />
        <button type="submit">Add</button>
      </form>
      {modalOpen && <Modal textModal={textModal} />}

      {addBook.map((val, id) => {
        return (
          <ul key={id}>
            <li>{val}</li>
          </ul>
        );
      })}
    </div>
  );
};

export default UseSate;
