import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const CountryList = () => {
    const [countrydata, setCountrydata] = useState([]);

    useEffect(() => {
        axios
            .get("https://restcountries.com/v3.1/all", {
                params: {
                    fields: "name,capital,flags,region,population"
                }
            })
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setCountrydata(res.data);
                }
            })
            .catch((err) => {
            });
    }, []);




    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 p-6">


            <h1 className="text-4xl font-extrabold text-center mb-10 text-indigo-700">
                🌐 Countries of the World
            </h1>


            <div className="w-full flex justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {countrydata.map((country, index) => {
                        return (

                            <div

                                key={index}
                                className="bg-white rounded-2xl shadow-lg p-5
                         transform transition duration-300
                         hover:-translate-y-2 hover:shadow-2xl">


                               <Link to={`/country/${encodeURIComponent(country.name.common)}`}>
                                    <div className="flex justify-center mb-4">
                                        <img
                                            src={country.flags?.svg || country.flags?.png}
                                            alt="flag"
                                            className="h-32 object-contain"
                                        />
                                    </div>

                                    <h3 className="text-lg font-bold text-center mb-3 text-gray-800">
                                        {country.name?.common}
                                    </h3>
                                </Link>

                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default CountryList;
