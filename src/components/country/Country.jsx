import "./country.css"

const Country = ({country}) => {
    console.log(country.population.population);
    return (
      <div className="country">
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
      </div>
    );
};

export default Country;