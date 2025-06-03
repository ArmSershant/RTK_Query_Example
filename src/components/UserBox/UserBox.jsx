import { useState } from "react";
import EditUser from "../EditUser/EditUser";

const UserBox = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      {isEditing ? (
        <EditUser user={user} setIsEditing={setIsEditing} />
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            gap: "0.5rem",
            alignItems: "center",
            border: "0.5px solid black",
            padding: "1rem",
            width: "300px",
            height: "150px",
          }}
        >
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
          <button
            style={{ paddingInline: "0.5rem" }}
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        </div>
      )}
    </>
  );
};

export default UserBox;
