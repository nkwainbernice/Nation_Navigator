import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../assets/styles/CountryDetails.css';

const CountryDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const { countries } = useSelector((state) => state.countries);

  const country = countries.find(
    (c) => c.name.common === name
  );

  if (!country) {
    return <p className="status">Country not found...</p>;
  }

  const currency = country.currencies
    ? Object.values(country.currencies)[0]?.name
    : 'N/A';

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A';

  return (
    <div className="details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">
        <img
          src={country.flags?.png}
          alt={country.name.common}
        />

        <div className="details-info">
          <h1>{country.name.common}</h1>

          <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Subregion:</strong> {country.subregion || 'N/A'}</p>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Currency:</strong> {currency}</p>
          <p><strong>Languages:</strong> {languages}</p>
          <p><strong>Timezones:</strong> {country.timezones?.join(', ')}</p>

          <a
            href={country.maps?.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="map-link"
          >
            View on Map 🌍
          </a>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;