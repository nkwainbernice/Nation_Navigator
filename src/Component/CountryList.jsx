import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../assets/styles/CountryList.css";

const CountryList = () => {
  const navigate = useNavigate();

  const { countries, loading, error, searchTerm, region } =
    useSelector((state) => state.countries);

  // Normalize values to avoid crashes
  const safeSearch = searchTerm?.toLowerCase() || "";
  const safeRegion = region || "All";

  const filteredCountries = countries.filter((country) => {
    const name = country.name?.common?.toLowerCase() || "";

    const matchesSearch =
      safeSearch === "" || name.includes(safeSearch);

    const matchesRegion =
      safeRegion === "All" ||
      country.region === safeRegion;

    return matchesSearch && matchesRegion;
  });

  if (loading)
    return <p className="status">Loading countries...</p>;

  if (error)
    return <p className="status error">{error}</p>;

  return (
    <div className="country-list">
      {filteredCountries.map((country) => {
        const currency = country.currencies
          ? Object.values(country.currencies)[0]?.name
          : "N/A";

        return (
          <div
            className="country-card"
            key={country.name.common}
            onClick={() =>
              navigate(`/country/${country.name.common}`)
            }
          >
            <img
              src={country.flags?.png}
              alt={country.name?.common}
            />

            <h3>{country.name?.common}</h3>

            <p>
              <strong>Capital:</strong>{" "}
              {country.capital?.[0] || "N/A"}
            </p>

            <p>
              <strong>Currency:</strong> {currency}
            </p>

            <p>
              <strong>Region:</strong> {country.region}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default CountryList;