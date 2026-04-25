import StateList from '../StateList/StateList';


import './CountryList.css'



function CountryList({ countries, editCountry, deleteCountry, setCountries }) {
  return (
    <div>
      {countries.map(country => (
        <div key={country.id}>
          <h2>{country.name}</h2>
          <button onClick={() => editCountry(country.id)}>Edit</button>
          <button onClick={() => deleteCountry(country.id)}>Delete</button>
          <StateList country={country} setCountries={setCountries} />
        </div>
      ))}
    </div>
  );
}

export default CountryList
