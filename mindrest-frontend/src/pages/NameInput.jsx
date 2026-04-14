import { useState } from "react";
import SparkleBackground from "../components/SparkleBackground";
import Card from "../components/Card";

export default function NameInput({ onSubmit }) {
  const [name, setName] = useState("");

  return (
    <div className="bg-animated" style={styles.container}>
      <SparkleBackground />

      <Card>
        <h2>What should we call you?</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name..."
          style={styles.input}
          onFocus={(e) => e.target.style.border = "1px solid #667eea"}
          onBlur={(e) => e.target.style.border = "1px solid #ddd"}
        />

        <button
          className="btn"
          onClick={() => onSubmit(name)}
          disabled={!name}
        >
          Continue
        </button>
      </Card>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden"
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    margin: "10px 0 4px 0",
    borderRadius: "12px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",   
    background: "#fff",
    transition: "all 0.2s ease"
  }
};