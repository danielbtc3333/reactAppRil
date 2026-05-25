import React, { useEffect, useState } from 'react';

const Api = () => {
  const [data, setData] = useState([]); // store API data
  const [loading, setLoading] = useState(false); // loading state
  const [error, setError] = useState(null); // error state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  // Fetch API data
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Add new user
  const addUsers = async (e) => {
    e.preventDefault();

    const newUser = {
      name: newName,
      email: newEmail,
    };

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(newUser) // Fixed: was newUsers
      });

      if (!res.ok) {
        throw new Error('Failed to add user');
      }

      console.log('New User:', newUser);

      // Optional: add user to UI (adapted for posts structure)
      setData((prevData) => [
        {
          id: Date.now(), // Use timestamp for unique ID
          title: newUser.name,
          body: newUser.email,
          userId: 1
        },
        ...prevData,
      ]);

      // Clear inputs
      setNewName('');
      setNewEmail('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Users from an API</h1>

      <form onSubmit={addUsers}>
        <input
          type="text"
          placeholder="Enter name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
        />

        <button type="submit">Add User</button>
      </form>

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <ul>
          {data.slice(0, 10).map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Api;