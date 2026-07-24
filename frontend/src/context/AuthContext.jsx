import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const API_URL = "http://localhost:5000/api/v1";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};


export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(
    localStorage.getItem('token')
  );


  useEffect(() => {

    if(token){

      axios.defaults.headers.common['Authorization'] =
        `Bearer ${token}`;

      fetchUser();

    }else{

      setLoading(false);

    }

  }, [token]);



  const fetchUser = async () => {

    try {

      const response = await axios.get(
        `${API_URL}/auth/me`
      );

      setUser(response.data);

    } catch(error){

      console.error(
        "Failed to fetch user:",
        error
      );

      logout();

    } finally {

      setLoading(false);

    }

  };




  const login = async (email,password)=>{

    try{

      const response = await axios.post(
        `${API_URL}/auth/login`,
        {
          email,
          password
        }
      );


      const {
        access_token,
        user
      } = response.data;



      localStorage.setItem(
        "token",
        access_token
      );


      setToken(access_token);


      axios.defaults.headers.common['Authorization'] =
        `Bearer ${access_token}`;


      setUser(user);


      toast.success(
        "Login successful!"
      );


      return {
        success:true
      };


    }catch(error){

      toast.error(
        error.response?.data?.message ||
        "Login failed"
      );


      return {
        success:false,
        error:error.response?.data?.message
      };

    }

  };





  const register = async(userData)=>{

    try{


      await axios.post(
        `${API_URL}/auth/register`,
        userData
      );


      toast.success(
        "Registration successful! Please login."
      );


      return {
        success:true
      };


    }catch(error){


      console.error(
        "Registration error:",
        error
      );


      toast.error(
        error.response?.data?.message ||
        "Registration failed"
      );


      return {
        success:false,
        error:error.response?.data?.message
      };

    }

  };





  const logout = ()=>{


    localStorage.removeItem(
      "token"
    );


    setToken(null);

    setUser(null);


    delete axios.defaults.headers.common['Authorization'];


    toast.success(
      "Logged out successfully"
    );

  };





  const value={

    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated:!!user

  };



  return(

    <AuthContext.Provider value={value}>

      {children}

    </AuthContext.Provider>

  );

};