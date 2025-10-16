import React, { useState } from "react";
import Welcome from "./components/welcome";

function App() {
  const [input, setInput] = useState("");
  const [name, setName] = useState("");

  const handleShow = () => {
    setName(input.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleShow();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px", fontFamily: "Arial, sans-serif" }}>
      <h2>Student Dashboard — Greeting</h2>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your name..."
          style={{
            padding: "10px 12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "260px",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={handleShow}
          style={{
            marginLeft: "10px",
            padding: "10px 16px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#2563eb",
            color: "white"
          }}
        >
          Show Welcome
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        {name ? <Welcome name={name} /> : <p>Please enter your name and click "Show Welcome".</p>}
      </div>
    </div>
  );
}

export default App;
