import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">🚀 React + Bootstrap Counter</h1>
      <h2 className="mb-4">{count}</h2>

      <div>
        <button
          className="btn btn-success me-2"
          onClick={() => setCount(count + 1)}
        >
          ➕ Increase
        </button>

        <button
          className="btn btn-danger me-2"
          onClick={() => setCount(count - 1)}
        >
          ➖ Decrease
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => setCount(0)}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

export default App;
