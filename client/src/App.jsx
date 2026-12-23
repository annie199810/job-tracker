import { useState } from 'react';
import AuthForm from './AuthForm';
import Dashboard from './Dashboard';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
  };

  return (
    <>
      <h1>Job Application Tracker</h1>
         {loggedIn
        ? <><p>Welcome, {localStorage.getItem('name')}</p><button onClick={logout}>Logout</button><Dashboard /></>
        : <AuthForm onLogin={() => setLoggedIn(true)} />}
    </>
  );
}