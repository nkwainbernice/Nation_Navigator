import React from 'react';
import { useSelector } from 'react-redux';


const CountryList = () => {
  const { countries, loading, error, searchTerm } = useSelector((state) => state.countries);

  if (loading) {
    return <div className="country-state">Loading countries...</div>;
  }

  if (error) {
    return <div className="country-state error">{error}</div>;
  }

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleCountries = normalizedSearch
    ? countries.filter((country) => country.name.common.toLowerCase().includes(normalizedSearch))
    : countries;

  return (
    <section className="country-list">
      {visibleCountries.map((country) => (
        <article key={country.cca3} className="country-card">
          <img className="country-flag" src={country.flags.svg} alt={country.name.common} />
          <h3>{country.name.common}</h3>
          <p><strong>Capital:</strong> {country.capital?.[0] ?? 'N/A'}</p>
          <p><strong>Currency:</strong> {country.currencies ? Object.keys(country.currencies).join(', ') : 'N/A'}</p>
        </article>
      ))}
    </section>
  );
};

export default CountryList;