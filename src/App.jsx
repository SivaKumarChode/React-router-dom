import React from "react";
import Nav from "./components/Nav";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import User from "./components/User";
import About from "./components/About";
import Login from "./auth/Login";
import ProtectedRouted from "./Protected/ProtectedRouted.jsx";
import UserDetailsPage from "./components/UserDetailsPage.jsx";

const App = () => {
  return (
    <div>
      <Nav />
      <Routes>
        <Route
          path="/home"
          element={
            <ProtectedRouted>
              <Home />
            </ProtectedRouted>
          }
        />

        <Route path="users" element={<User />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users/:userId" element={<UserDetailsPage />} />
      </Routes>
    </div>
  );
};

export default App;
