import React, { useContext } from "react";
import { UserDataContext } from "../context/UserData";
import { Link } from "react-router-dom";

const User = () => {
  const { userData } = useContext(UserDataContext);
  console.log(userData);

  return (
    <div>
      {userData.map((u) => {
        return (
          <Link
            key={u.id}
            to={`/users/${u.id}`}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "16px",
              padding: "16px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              textDecoration: "none",
              color: "#111827",
              backgroundColor: "#f9fafb",
            }}
          >
            <div>
              <li> name:{u.username}</li>
              <li> name:{u.email}</li>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default User;
