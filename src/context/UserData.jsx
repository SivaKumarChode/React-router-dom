import React, { useEffect, useState } from "react";

const URL = "https://jsonplaceholder.typicode.com/users"
export const UserDataContext = React.createContext();

export const UserDataContextProvider = ({ children }) => {
  const [userData, setUserData] = useState([]);
  const fetchData = async (url) => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData(URL);
  }, []);
  return (
    <UserDataContext.Provider value={{ userData }}>
      {children}
    </UserDataContext.Provider>
  );
};
