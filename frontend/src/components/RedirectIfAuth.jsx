import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RedirectIfAuth({ children }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      navigate('/dashboard');
    }
  }, [token, navigate]);

  return children;
}
