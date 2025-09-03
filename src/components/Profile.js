import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/usersSlice";
import UserTile from "./UserTile";
import "./Profile.css"; // Import the CSS file

export default function Profile() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.users);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  let displayedUsers = [...list];
  if (filter !== "all") {
    displayedUsers = displayedUsers.filter(u => u.profession === filter);
  }
  if (sortBy === "age") {
    displayedUsers.sort((a, b) => a.age - b.age);
  }

  return (
    <div className="profile-container">
      <div className="profile-controls">
        <select onChange={(e) => setFilter(e.target.value)} className="profile-select">
          <option value="all">All</option>
          <option value="guitarist">Guitarist</option>
          <option value="drummer">Drummer</option>
          <option value="vocalist">Vocalist</option>
          <option value="pianist">Pianist</option>
        </select>
        <button onClick={() => setSortBy("age")} className="profile-sort-btn">Sort by Age</button>
      </div>

      {loading ? <p>Loading users...</p> : (
        <div className="profile-grid">
          {displayedUsers.map(user => (
            <UserTile key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}