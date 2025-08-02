import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  const { token } = useAuth();

  return (
    <div className="App">
      <Routes>
        {/* PrivateRoute will protect all routes within its element */}
        <Route path="/" element={<PrivateRoute />}>
          <Route path="/" element={<HomePage />} />
          {/* Add other private routes here, e.g., /patients */}
        </Route>

        {/* Public routes */}
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <RegisterPage />}
        />

        {/* Add a 404 Not Found route later if needed */}
      </Routes>
    </div>
  );
}

export default App;
