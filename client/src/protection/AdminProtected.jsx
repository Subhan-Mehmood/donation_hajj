import React from 'react';
import { useEffect } from 'react';
import { Navigate,useNavigate } from 'react-router-dom';

const AdminProtected = ({ children }) => {

    const navigate = useNavigate();
  const adminToken = localStorage.getItem('adminToken');

 useEffect(() => {
     if (!adminToken) {
       navigate('/admin/login', { replace: true });
     }
   }, [adminToken, navigate]); // dependencies
 
   // While redirecting, you can return null or a loader
   if (!adminToken) return null;
  return children;
};

export default AdminProtected;
