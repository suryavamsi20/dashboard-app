📊 Dynamic Dashboard (React + Vite + Redux Toolkit)

This project is a dynamic dashboard application built with ReactJS (Vite) and Redux Toolkit.
Users can:
View multiple categories with widgets
Add and remove widgets dynamically
Search across widgets
Everything is managed using a centralized Redux store for clean and scalable state management.

🚀 Features

📂 Dynamic Categories with widgets loaded from JSON
➕ Add Widgets with title and description
❌ Remove Widgets with a single click
🔍 Search Widgets across all categories
🗄️ Redux Toolkit for state management

src/
│── app/
│   └── store.js
│
│── components/
│   ├── AddWidgetModal.js
│   ├── Category.js
│   ├── Dashboard.js
│   └── Widget.js
│
│── features/
│   └── dashboardSlice.js
│
│── App.js
│── App.css
│── main.jsx
