import { useState } from "react";
import "./App.css";
import AddUser from "./components/AddUser/AddUser";
import UserList from "./components/UserList/UserList";
import { useGetUsersQuery } from "./services/users";

function App() {
  const [isAddingNewUser, setIsAddingNewUser] = useState(false);
  const { data, error, isLoading } = useGetUsersQuery();

  return (
    <>
      <div
        style={{
          display: "flex",
          padding: "1rem",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <UserList users={data} error={error} isLoading={isLoading} />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {!isAddingNewUser && (
          <button onClick={() => setIsAddingNewUser(true)}>Add User</button>
        )}
        {isAddingNewUser && <AddUser setIsAddingNewUser={setIsAddingNewUser} />}
      </div>
    </>
  );
}

export default App;
