import CityList from "../CityList/CityList";



function StateList({ country, setCountries }) {
  const addState = () => {
    const name = prompt("Enter state name:");
    if (name) {
      setCountries(prev =>
        prev.map(c =>
          c.id === country.id
            ? { ...c, states: [...c.states, { id: Date.now(), name, cities: [] }] }
            : c
        )
      );
    }
  };

  const editState = (stateId) => {
    if (confirm("Do you want to edit this state?")) {
      const newName = prompt("Enter new state name:");
      if (newName) {
        setCountries(prev =>
          prev.map(c =>
            c.id === country.id
              ? {
                  ...c,
                  states: c.states.map(s =>
                    s.id === stateId ? { ...s, name: newName } : s
                  )
                }
              : c
          )
        );
      }
    }
  };

  const deleteState = (stateId) => {
    if (confirm("Delete this state and its cities?")) {
      setCountries(prev =>
        prev.map(c =>
          c.id === country.id
            ? { ...c, states: c.states.filter(s => s.id !== stateId) }
            : c
        )
      );
    }
  };

  return (
    <div>
      <button onClick={addState}>Add State</button>
      {country.states.map(state => (
        <div key={state.id}>
          <h3>{state.name}</h3>
          <button onClick={() => editState(state.id)}>Edit</button>
          <button onClick={() => deleteState(state.id)}>Delete</button>
          <CityList country={country} state={state} setCountries={setCountries} />
        </div>
      ))}
    </div>
  );
}

export default StateList