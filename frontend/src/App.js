import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import MainLayout from './components/MainLayout';
import PrivateRoute from './components/PrivateRoute';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PatientListPage from './pages/PatientListPage';
import AddPatientPage from './pages/AddPatientPage';
import PatientDetailPage from './pages/PatientDetailPage';

import './App.css';

function App() {
  const { token } = useAuth();

  return (
    <div className="App">
      <Routes>
        {/* Private Routes */}
        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<PatientListPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/patients/new" element={<AddPatientPage />} />
            <Route path="/patients/:id" element={<PatientDetailPage />} />
          </Route>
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
      </Routes>
    </div>
  );
}

export default App;
