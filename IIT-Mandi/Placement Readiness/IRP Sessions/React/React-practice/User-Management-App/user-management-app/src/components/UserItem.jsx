import React from "react";
import "./User.css";

function UserItem({ user, deleteUser }){
  return (
    <div className="user-card">
      <p><strong>{user.name}</strong></p>
      <p>{user.email}</p>
      <button onClick={() => deleteUser(user.id)}>Delete</button>
    </div>
  );
};
export default UserItem;