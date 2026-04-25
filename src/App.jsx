import React, { useState } from "react";
import CountryList from "./Components/CountryList/CountryList";
import StateList from "./Components/StateList/StateList";
import CityList from "./Components/CityList/CityList";

import './App.css'

function App() {
  const [countries, setCountries] = useState([]);

  // Add Country
  const addCountry = () => {
    const name = prompt("Enter country name:");
    if (name) {
      setCountries([...countries, { id: Date.now(), name, states: [] }]);
    }
  };

  // Edit Country
  const editCountry = (id) => {
    if (confirm("Do you want to edit this country?")) {
      const newName = prompt("Enter new country name:");
      if (newName) {
        setCountries(
          countries.map(c =>
            c.id === id ? { ...c, name: newName } : c
          )
        );
      }
    }
  };

  // Delete Country
  const deleteCountry = (id) => {
    if (confirm("Are you sure you want to delete this country?")) {
      setCountries(countries.filter(c => c.id !== id));
    }
  };

  return (
    <div>
      <h1>Country, State & City Management</h1>
      <button onClick={addCountry}>Add Country</button>
      <CountryList
        countries={countries}
        editCountry={editCountry}
        deleteCountry={deleteCountry}
        setCountries={setCountries}
      />
    </div>
  );
}

export default App;
