import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello Sparky! 👋</h1>
      <h2>Counter: {count}</h2>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Click me
      </button>
    </div>
  );
}

export default App;
