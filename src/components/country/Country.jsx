import { useState } from "react";
import "./country.css"
let count = 0;
const Country = ({ country, handleVisitedCountries }) => {
  const [visited, setVisited] = useState(false);

  console.log(visited)
  const handleVisited = () => {
    /*  visited ? setVisited(false) : setVisited(true); */
   
    setVisited(!visited);
   /*  handleVisitedCountries(count); */
  handleVisitedCountries(country,!visited); 
  };
  console.log(count);
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt="" />
      <h3>Name: {country.name.common}</h3>
      <p>Population: {country.population.population}</p>
      <p>
        Area: {country.area.area}
        <span>
          {" "}
          {country.area.area > 30000 ? "Big Country" : "Small Country"}
        </span>
      </p>
      <button onClick={handleVisited}>
        {visited ? "visited" : "not visited"}
      </button>
    </div>
  );
};

export default Country;