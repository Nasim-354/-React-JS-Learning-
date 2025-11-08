import React, { act, useReducer, useState } from "react";

const ReduceBook = (state, action) => {
  if (action.type === "ADD") {
    const newBook = {
      id: new Date().getTime().toString(),
      Name: action.payload,
    };
    return {
      ...state,
      Books: [...state.Books, newBook],

      Message: true,
      MessageText: " ✅ Added is Successful",
    };
  }
  if (action.type === "REMOVE") {
    const bookFilter = [...state.Books].filter(
      (book) => book.id !== action.payload
    );
    return {
      ...state,
      Books: bookFilter,
      Message: true,
      MessageText: "❌ Removed Successfully",
    };
  }
  return state;
};

const Reducer = () => {
  const [state, dispatch] = useReducer(ReduceBook, {
    Books: [],
    Message: false,
    MessageText: "",
  });

  const [inputText, setInputText] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "ADD", payload: inputText });
    console.log(inputText);
    setInputText("");
  };
  const onRemoved = (id) => {
    dispatch({ type: "REMOVE", payload: id });
  };
  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input
          type="text"
          placeholder='"your item...'
          onChange={(e) => setInputText(e.target.value)}
          value={inputText}
        />
        <button type="submit"> Add</button>
      </form>
      {state.Message && (
        <p style={{ color: "green", fontSize: "10px" }}>{state.MessageText}</p>
      )}

      {state.Books.map((book, id) => {
        return (
          <ul key={id}>
            <li>
              {book.Name}{" "}
              <button
                onClick={() => {
                  onRemoved(book.id);
                }}
              >
                remove
              </button>
            </li>
          </ul>
        );
      })}
    </div>
  );
};

export default Reducer;
