import React from 'react';
import { useEffect } from 'react';
import { Navigate,useNavigate } from 'react-router-dom';

const DonorProtected = ({ children }) => {

    const navigate = useNavigate();
  const donorToken = localStorage.getItem('donorToken');

useEffect(() => {
    if (!donorToken) {
      navigate('/donor/login', { replace: true });
    }
  }, [donorToken, navigate]); // dependencies

  // While redirecting, you can return null or a loader
  if (!donorToken) return null;

  return children;
};

export default DonorProtected;
