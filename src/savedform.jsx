import { useState, useEffect } from 'react';

const SavedForm = () => {
  const [name, setName] = useState("");

  // Load saved name on mount
  useEffect(() => {
    // FIX: Check if 'window' is undefined (for SSR environments like Next.js)
    // or simply remove the check if this is a pure client-side app.
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("userName");
      if (savedName) {
        setName(savedName);
      }
    }
  }, []);

  // Save name whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (name) {
        localStorage.setItem("userName", name);
      } else {
        localStorage.removeItem("userName");
      }
    }
  }, [name]);

  return (
    <div>
      <p>Hi, {name || "stranger"}</p>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <button onClick={() => setName("")}>
        Clear
      </button>
    </div>
  );
};

export default SavedForm;