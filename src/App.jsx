import './App.css';
import Header from './Header';

import { useState, useEffect } from "react";

function App() {
  const [appLoading, setAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {appLoading ? (
        <h1>Loading...</h1>
      ) : (
        <Header />
      )}
    </div>
  );
}

export default App;