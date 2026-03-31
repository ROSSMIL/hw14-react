import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserInfo } from "../redux/actions";

const UserForm = () => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && status.trim()) {
      dispatch(setUserInfo({ name, status }));
      setName("");
      setStatus("");
    }
  };

  return (
    <div>
      <h3>Edit User Information</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default UserForm;
