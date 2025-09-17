import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../features/dashboardSlice";

const AddWidgetModal = ({ categoryId, onClose }) => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && text) {
      dispatch(addWidget({ categoryId, title, text }));
      onClose();
    }
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <h3>Add Widget</h3>
        <input
          type="text"
          placeholder="Widget Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Widget Text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="actions">
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddWidgetModal;
