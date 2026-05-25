import React from 'react';
import { useDispatch } from 'react-redux';
import { setRegion } from '../features/countries/countriesSlice';
import '../assets/styles/Filter.css';

const Filter = () => {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(setRegion(e.target.value));
  };

  return (
    <div className="filter-container">
      <select onChange={handleChange}>
        <option value="All">All Continents</option>
        <option value="Africa">Africa</option>
        <option value="Europe">Europe</option>
        <option value="Asia">Asia</option>
        <option value="Americas">Americas</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
};

export default Filter;