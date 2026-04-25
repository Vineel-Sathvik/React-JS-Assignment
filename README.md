# 🌍 Country, State & City Management Application

A ReactJS application to manage hierarchical data (Country → State → City) with full CRUD functionality, built **without external libraries or npm packages**.  

This project demonstrates:
- React functional components
- State management with hooks (`useState`)
- Component hierarchy & data flow
- CRUD operations
- UI interaction handling with native dialogs (`prompt`, `confirm`)

---

## 🚀 Features

### Country Management
- Add, edit, and delete countries
- Cascade delete: removing a country deletes all its states and cities
- Confirmation dialogs before edit/delete

### State Management
- Add, edit, and delete states under a country
- Cascade delete: removing a state deletes all its cities
- Confirmation dialogs before edit/delete

### City Management
- Add and delete cities under a state
- Confirmation dialogs before deletion

---

## 🖼 UI Structure

- **Main Screen**
  - Add Country button
  - List of countries with edit/delete options
  - Nested states and cities

- **State Section**
  - Add State button
  - List of states with edit/delete options
  - Nested cities

- **City Section**
  - Add City button
  - List of cities with delete option

---

## 📂 Project Structure

src/
├── App.js
├── components/
│    ├── CountryList.js
│    ├── StateList.js
│    └── CityList.js
├── styles/
│    ├── App.css
│    ├── CountryList.css
│    ├── StateList.css
│    └── CityList.css
└── index.js


---

## 🎨 Styling

- Countries displayed as **cards** with shadows
- States styled with **border accents** for hierarchy
- Cities displayed as **list items** with hover highlights
- Buttons styled consistently with primary, secondary, and danger variants
- Responsive layout with clean spacing

---

## 🛠 Tech Constraints

- ✅ ReactJS (functional components only)
- ✅ React Hooks (`useState`)
- ✅ Plain JavaScript (ES6)
- ❌ No external libraries
- ❌ No npm packages
- ❌ No backend/API

---

## ⚙️ Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/country-state-city-app.git
