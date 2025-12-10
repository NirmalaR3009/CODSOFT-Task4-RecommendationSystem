import React from 'react';
import '../styles/UserSelector.css';

const UserSelector = ({ currentUser, onUserChange, availableUsers }) => {
  return (
    <div className="user-selector">
      <label htmlFor="user-select">Select User:</label>
      <select
        id="user-select"
        value={currentUser}
        onChange={(e) => onUserChange(e.target.value)}
      >
        {availableUsers.map(user => (
          <option key={user} value={user}>
            {user}
          </option>
        ))}
      </select>
      <span className="user-info">Current user: <strong>{currentUser}</strong></span>
    </div>
  );
};

export default UserSelector;
