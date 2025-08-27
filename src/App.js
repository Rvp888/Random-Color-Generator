import { useState } from "react";

import "./App.css";

function App() {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#5689");

  function getRandomString(length) {
    let result = "";
    while (result.length < length) {
      result += Math.random().toString(16).slice(2);
      console.log("result", result);
    }
    return result.slice(0, length);
  }

  function generateRandomColor() {
    let randomColor = getRandomString(6);
    setColor(`#${randomColor}`);
  }

  return (
    <div className="container" style={{ background: color }}>
      <button onClick={() => setTypeOfColor("hex")}>Create HEX Color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Create RGB Color</button>
      <button onClick={() => generateRandomColor()}>
        Generate Random Color
      </button>
    </div>
  );
}

export default App;
