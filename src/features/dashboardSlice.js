import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  categories: [
    {
      id: "c1",
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: "w1", title: "Widget 1", text: "Some text here" },
        { id: "w2", title: "Widget 2", text: "Another text here" },
      ],
    },
  ],
  searchTerm: "",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, title, text } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets.push({
          id: nanoid(),
          title,
          text,
        });
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId);
      }
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
});

export const { addWidget, removeWidget, setSearchTerm } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
