import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./calc.css";

export function App() {
  const [input, setInput] = useState("");
  const handleClear = () => setInput("");
  const handleClick = (value) => setInput(input + value);
  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
  ];

  return (
    <div className="container mt-3 d-flex justify-content-center">
      <div
        className="card p-3 "
        style={{ maxWidth: "300px", backgroundColor: "#1e1e1e" }}
      >
        <div
          className="card-header text-center text-white"
          style={{ backgroundColor: "#ff9800" }}
        >
          <h4>Calculator</h4>
        </div>
        <div className="card-body">
          <input
            type="text"
            className="form-control mb-3 text-end"
            value={input}
            readOnly
          />
          <div className="row g-2">
            {buttons.map((item) => (
              <div className="col-3" key={item}>
                <button
                  className={`calc-btn btn w-100 ${
                    item === "=" ? "equals-btn" : ""
                  } ${
                    ["/", "*", "-", "+", "."].includes(item) ? "op-btn" : ""
                  }`}
                  onClick={() =>
                    item === "=" ? handleCalculate() : handleClick(item)
                  }
                >
                  {item}
                </button>
              </div>
            ))}
            <div className="col-12 mt-2">
              <button className="calc-btn btn clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const root = createRoot(document.getElementById("root"));
root.render(<App />);
