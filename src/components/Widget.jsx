import React from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../features/dashboardSlice";

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();

  return (
    <div className="widget">
      <h4>{widget.title}</h4>
      <p>{widget.text}</p>
      <button
        className="remove-btn"
        onClick={() =>
          dispatch(removeWidget({ categoryId, widgetId: widget.id }))
        }
      >
        ✖
      </button>
    </div>
  );
};

export default Widget;
