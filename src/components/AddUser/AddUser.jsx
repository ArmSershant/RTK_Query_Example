import React from "react";
import { useAddUserMutation } from "../../services/users";

const AddUser = ({ setIsAddingNewUser }) => {
  const [addUser] = useAddUserMutation();
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await addUser({
        name: e.target[0].value,
        email: e.target[1].value,
        phone: e.target[2].value,
        website: e.target[3].value,
      });
      setIsAddingNewUser(false);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "0.5px solid black",
        padding: "1rem",
        width: "300px",
      }}
      onSubmit={onSubmit}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <h3>Add User</h3>
        <label>
          Name:
          <input type="text" />
        </label>
        <label>
          Email:
          <input type="email" />
        </label>
        <label>
          Phone:
          <input type="tel" />
        </label>
        <label>
          Website:
          <input type="text" />
        </label>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default AddUser;
