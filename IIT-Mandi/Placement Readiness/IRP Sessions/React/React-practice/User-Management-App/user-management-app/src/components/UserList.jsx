import React from "react";
import UserItem from "./UserItem";

function UserList({ users, deleteUser }){
  if (users.length === 0) {
    return <p>No users added</p>;
  }

  return (
    <div>
      {users.map((user) => (
        <UserItem key={user.id} user={user} deleteUser={deleteUser} />
      ))}
    </div>
  );
};

export default UserList;