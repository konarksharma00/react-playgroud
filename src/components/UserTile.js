import React from "react";

export default function UserTile({ user }) {
  return (
    <div className="user-tile">
      <div className="user-name">{user.username}</div>
      <div className="user-details">
        Age: {user.age}<br />
        Profession: {user.profession}
      </div>
    </div>
  );
}