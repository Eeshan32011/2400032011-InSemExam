import React, { useState } from "react";

const GreetingApp = () => {
  const [name, setName] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  const handleClick = () => {
    if (name.trim()) setShowGreeting(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "linear-gradient(90deg,#7c3aed,#2563eb)",
        color: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.45)",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          textAlign: "center",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>
          Student Dashboard \u0014 Greeting
        </h1>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
          <input
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              flex: 1,
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              border: "1px solid rgba(0,0,0,0.1)",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={handleClick}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              padding: "0.7rem 1rem",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Show Welcome
          </button>
        </div>

        {showGreeting && (
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            Welcome, {name}!
          </h2>
        )}
      </div>
    </div>
  );
};

export default GreetingApp;
