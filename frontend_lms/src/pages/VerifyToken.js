import React, { useEffect } from 'react';
import axios from 'axios';
import {   useNavigate } from 'react-router-dom';
// import {  } from 'src/services/LocalStorageService';
import { getToken, removeToken } from '../services/LocalStorageService';

const VerifyToken = () => {
//   const history = useHistory();
  const navigate = useNavigate();
//   const token = localStorage.getItem('token');
    const { accessToken } = getToken()

  useEffect(() => {
    const verifyToken = async () => {
      try {
        await axios.get('api/token/verify/', {
          headers: {
            'Accept': "application/json"
            //  `Bearer ${accessToken}`
          }, 
          body: accessToken;
        });
      } catch (error) {
        removeToken()
        // localStorage.removeItem('token');
        // localStorage.removeItem('role');
        navigate('/login');
      }
    };

    verifyToken();
  }, [navigate, accessToken]);

  return null;
};

export default VerifyToken;
