import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Nav = () => {
    const {user}=useContext(UserContext)
  const navStyle = {
    backgroundColor: "#1f2937",
    padding: "12px 24px",
  };

  const ulStyle = {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  };

  return (
    <div style={navStyle}>
      <ul style={ulStyle}>
        <li>
          <Link to="/home" style={linkStyle}>HOME</Link>
        </li>
        <li>
          <Link to="/users" style={linkStyle}>USERS</Link>
        </li>
        <li>
          <Link to="/about" style={linkStyle}>ABOUT</Link>
        </li>
        <span style={linkStyle}>
        {user}
      </span>
      </ul>

    </div>
  );
};

export default Nav;
