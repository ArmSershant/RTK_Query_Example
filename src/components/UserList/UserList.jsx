import React from "react";
import UserBox from "../UserBox/UserBox";

const UserList = ({ users, error, isLoading }) => {
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {users && users.map((user) => <UserBox key={user.id} user={user} />)}
      </div>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
    </div>
  );
};

export default UserList;
