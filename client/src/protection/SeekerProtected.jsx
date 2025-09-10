import React from 'react';
import { useEffect } from 'react';
import { Navigate,useNavigate } from 'react-router-dom';

const SeekerProtected = ({ children }) => {
    const navigate = useNavigate();

  const seekerToken = localStorage.getItem('seekerToken');

   useEffect(() => {
    if (!seekerToken) {
      navigate('/seeker/login', { replace: true });
    }
  }, [seekerToken, navigate]); // dependencies

  // While redirecting, you can return null or a loader
  if (!seekerToken) return null;


  return children;
};

export default SeekerProtected;
