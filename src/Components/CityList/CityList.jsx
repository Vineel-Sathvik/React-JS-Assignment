function CityList({ country, state, setCountries }) {
  const addCity = () => {
    const name = prompt("Enter city name:");
    if (name) {
      setCountries(prev =>
        prev.map(c =>
          c.id === country.id
            ? {
                ...c,
                states: c.states.map(s =>
                  s.id === state.id
                    ? { ...s, cities: [...s.cities, name] }
                    : s
                )
              }
            : c
        )
      );
    }
  };

  const deleteCity = (cityName) => {
    if (confirm("Delete this city?")) {
      setCountries(prev =>
        prev.map(c =>
          c.id === country.id
            ? {
                ...c,
                states: c.states.map(s =>
                  s.id === state.id
                    ? { ...s, cities: s.cities.filter(city => city !== cityName) }
                    : s
                )
              }
            : c
        )
      );
    }
  };

  return (
    <div>
      <button onClick={addCity}>Add City</button>
      <ul>
        {state.cities.map(city => (
          <li key={city}>
            {city}
            <button onClick={() => deleteCity(city)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CityList