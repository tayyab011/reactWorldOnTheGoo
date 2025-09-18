import { use, useState } from "react";
import Country from "../country/Country";
import "./countries.css"

const Countries = ({ countriesPromised }) => {
    const [visitedCountries,setVisitedCountries]=useState([])

    const countriesData = use(countriesPromised);
    const countries=countriesData.countries
  const handleVisitedCountries = (country,isVisited) => {
    if (isVisited) {
         const newVisitedCountry = [...visitedCountries, country];
         setVisitedCountries(newVisitedCountry);
    }else{
         setVisitedCountries((e) =>
           e.filter((c) => c.cca3 !== country.cca3)
         );
    }
  
  };
  return (
    <div>
      <h1>In the countries : {countries.length}</h1>
      <h2>total country visited {visitedCountries.length}</h2>

      {visitedCountries.map((e) => (
      
        <h2>{e.name.common}</h2>
      ))}
      <div className="contries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
          />
        ))}
      </div>
    </div>
  );
};

export default Countries;