import './App.css';
import Api from "./api";
import Effect from './Effect';
import { useState, useEffect } from 'react';

// Example components (make sure these exist in your project)
const StudentCard = ({ name, age, hasPaid }) => (
  <div>
    <h3>{name}</h3>
    <p>Age: {age}</p>
    <p>{hasPaid ? "Paid" : "Not Paid"}</p>
  </div>
);

const OnClick = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

function App() {
  const [appLoading, setAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const styles = {
    appLoader: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh'
    },
    spinner: {
      border: '6px solid #f3f3f3',
      borderTop: '6px solid blue',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      animation: 'spin 1s linear infinite',
      marginBottom: '16px'
    },
    text: {
      fontSize: '18px'
    }
  };

  if (appLoading) {
    return (
      <div style={styles.appLoader}>
        <div style={styles.spinner}></div>
        <p style={styles.text}>Starting application...</p>
      </div>
    );
  }

  const user = { isAdmin: true };
  const loading = false;
  const error = null;

  console.log(user);

  return (
    <>
      {error && <p style={{ color: "red" }}>Error</p>}
      {loading && <p>Loading...</p>}

      <StudentCard name="Ada" age={24} hasPaid={true} />
      <OnClick />

      <Api />
      <Effect />
    </>
  );
}

export default App;