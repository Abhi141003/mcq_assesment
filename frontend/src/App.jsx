import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Test from './pages/Test';
import TestResult from './pages/TestResult'; // ✅ Import the result page
import VerifySuccess from './pages/VerifySuccess';
import PremiumPage from './pages/PremiumPage';

function RequireAuth({ children }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-success" element={<VerifySuccess />} />
        <Route path="/premium" element={<PremiumPage />} />

        <Route path="/dashboard" element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        } />

        <Route path="/test" element={
          <RequireAuth>
            <Test />
          </RequireAuth>
        } />

        <Route path="/result" element={
          <RequireAuth>
            <TestResult />
          </RequireAuth>
        } />
      </Routes>
    </Router>
  );
}
