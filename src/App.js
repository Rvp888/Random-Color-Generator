import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#5689");

  function getRandomHexString(length) {
    let hexString = "";
    while (hexString.length < length) {
      hexString += Math.random().toString(16).slice(2);
    }
    return hexString.slice(0, length);
  }

  function getRandomNum(max) {
    console.log(Math.floor(Math.random() * max));
    return Math.floor(Math.random() * max);
  }

  function handleGenerateRandomHexColor() {
    console.log("handleGenerateRandomHexColor running");
    let hexColor = `#${getRandomHexString(6)}`;
    setColor(hexColor);
  }

  function handleGenerateRandomRgbColor() {
    console.log("handleGenerateRandomRgbColor running");
    let g = getRandomNum(256);
    let b = getRandomNum(256);
    let r = getRandomNum(256);

    setColor(`rgb(${r},${g},${b})`);
  }

  useEffect(() => {
    if (typeOfColor === "rgb") handleGenerateRandomRgbColor();
    else handleGenerateRandomHexColor();
  }, [typeOfColor]);

  return (
    <div className="container" style={{ background: color }}>
      <button onClick={() => setTypeOfColor("hex")}>Create HEX Color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Create RGB Color</button>
      <button
        onClick={() =>
          typeOfColor === "hex"
            ? handleGenerateRandomHexColor()
            : handleGenerateRandomRgbColor()
        }
      >
        Generate Random Color
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          textShadow: "5px 5px 5px #312626",
          fontSize: "60px",
          marginTop: "50px",
        }}
      >
        <h3>{typeOfColor === "rgb" ? "RGB Color" : "HEX Color"}</h3>
        <h1>{color}</h1>
      </div>
    </div>
  );
}

export default App;
