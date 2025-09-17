import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm } from "../features/dashboardSlice";
import Category from "./Category";

const Dashboard = () => {
  const { categories, searchTerm } = useSelector((state) => state.dashboard);
  const dispatch = useDispatch();

  return (
    <div className="dashboard">
      <h1>Dynamic Dashboard</h1>
      <input
        type="text"
        placeholder="Search Widgets..."
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />
      <div className="categories">
        {categories.map((category) => (
          <Category
            key={category.id}
            category={category}
            searchTerm={searchTerm}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
