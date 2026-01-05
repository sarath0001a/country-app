import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function CountryDetails() {
  const { name } = useParams(); 
  const [country, setCountry] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}`, {
        params: {
          fields:
            "name,capital,flags,region,subregion,population,languages,currencies,timezones,area"
        }
      })
      .then((res) => {
        if (Array.isArray(res.data)) {
          setCountry(res.data[0]);
        }
      })
      .catch(() => {
        setError("Country data not found");
      });
  }, [name]);

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
    );

  if (!country)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full">

        
        <Link
          to="/"
          className="text-indigo-600 font-semibold hover:underline mb-4 inline-block"
        >
          ← Back
        </Link>

      
        <div className="flex justify-center mb-6">
          <img
            src={country.flags?.svg || country.flags?.png}
            alt="flag"
            className="h-40 object-contain"
          />
        </div>

    
        <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
          {country.name?.common}
        </h1>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <p><b>Official Name:</b> {country.name?.official}</p>
          <p><b>Region:</b> {country.region}</p>
          <p><b>Sub Region:</b> {country.subregion}</p>
          <p><b>Capital:</b> {country.capital?.[0]}</p>
          <p><b>Population:</b> {country.population.toLocaleString()}</p>
          <p><b>Area:</b> {country.area.toLocaleString()} km²</p>
          <p><b>Timezones:</b> {country.timezones?.join(", ")}</p>
          <p>
            <b>Languages:</b>{" "}
            {country.languages &&
              Object.values(country.languages).join(", ")}
          </p>
          <p>
            <b>Currencies:</b>{" "}
            {country.currencies &&
              Object.values(country.currencies)
                .map((c) => c.name)
                .join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountryDetails;
