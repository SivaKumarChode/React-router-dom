import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import Home from "../components/Home";

export const UserContext = React.createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState("");

  const login = (loginValue) => {
    setUser(loginValue);
    
  };
  const logOut = () => {
    setUser(null);
  };


  return (
    <UserContext.Provider value={{ user, login, logOut }}>
      {children}
    </UserContext.Provider>
  );
};
