import React from "react";
import { useEditUserMutation } from "../../services/users";

const EditUser = ({ user, setIsEditing }) => {
  const [editUser] = useEditUserMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await editUser({
        id: user.id,
        name: e.target[0].value,
        email: e.target[1].value,
        phone: e.target[2].value,
        website: e.target[3].value,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };
  return (
    <form
      action=""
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
        <h3>Edit User</h3>
        <label>
          Name:
          <input type="text" defaultValue={user.name} />
        </label>
        <label>
          Email:
          <input type="email" defaultValue={user.email} />
        </label>
        <label>
          Phone:
          <input type="tel" defaultValue={user.phone} />
        </label>
        <label>
          Website:
          <input type="text" defaultValue={user.website} />
        </label>
        <button type="submit">Save</button>
        <button type="button" onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditUser;
