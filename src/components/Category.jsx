import React, { useState } from "react";
import Widget from "./Widget";
import AddWidgetModal from "./AddWidgetModal";

const Category = ({ category, searchTerm }) => {
  const [showModal, setShowModal] = useState(false);

  const filteredWidgets = category.widgets.filter(
    (w) =>
      w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="category">
      <h2>{category.name}</h2>
      <button onClick={() => setShowModal(true)}>+ Add Widget</button>
      <div className="widgets">
        {filteredWidgets.map((widget) => (
          <Widget key={widget.id} widget={widget} categoryId={category.id} />
        ))}
      </div>
      {showModal && (
        <AddWidgetModal
          categoryId={category.id}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Category;
