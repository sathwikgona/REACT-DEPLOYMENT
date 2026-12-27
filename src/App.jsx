
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fastapi-backend-ipm7.onrender.com/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => setMessage(data.message))
      .catch(() => {
        setError("Backend connection failed");
      });
  }, []);

  return (
    <div>
      <h1>My React Application</h1>
      <h2>Welcome to My Website</h2>
      <p>This React application is connected to FastAPI.</p>

      <h3>FastAPI Backend Response:</h3>
      <p>{error || message}</p>
    </div>
  );
}

export default App;
