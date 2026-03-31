import React from "react";
import { useSelector } from "react-redux";

const User = () => {
  const { name, status } = useSelector((state) => state);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>User Information</h2>
      <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Status:</strong> {status}
      </p>
    </div>
  );
};

export default User;
