import React, { useState } from "react";

const OnClick = () => {
  const [count, setCount] = useState(0); // counter state
  const [name, setName] = useState(""); // name state

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
    setName("");
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div
      style={{
        width: 200,
        height: 200,
        backgroundColor: "pink",
        fontFamily: "Arial",
        padding: "10px",
      }}
    >
      <h1>{count}</h1>

      <button onClick={handleIncrease}>+1</button>
      <button onClick={handleDecrease}>-1</button>
      <button onClick={handleReset}>Reset</button>

      <h2>Your name</h2>

      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Enter name"
      />

      {name && (
        <p>
          Hello, {name}. Your name has {name.length} letters.
        </p>
      )}
    </div>
  );
};

export default OnClick;