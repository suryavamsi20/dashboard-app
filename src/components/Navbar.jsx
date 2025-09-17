import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <div className="breadcrumb">Home &gt; <b>Dashboard V2</b></div>
      <input type="text" placeholder="Search anything..." />
      <div className="nav-actions">
        <button className="add-widget">+ Add Widget</button>
        <select>
          <option>Last 2 days</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>
    </div>
  );
}

export default Navbar;
