import { use } from "react";
import Country from "../country/Country";
import "./countries.css"

const Countries = ({ countriesPromised }) => {
    const countriesData = use(countriesPromised);
    const countries=countriesData.countries
  
  return (
    <div>
      <h1>In the countries : {countries.length}</h1>
      <div className="contries">
        {countries.map((country) => (
          <Country country={country} />
        ))}
      </div>
    </div>
  );
};

export default Countries;