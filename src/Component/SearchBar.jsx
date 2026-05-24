import React from 'react';
import { useDispatch } from 'react-redux';
import { setSearchTerm } from '../features/countries/countriesSlice';
import '../assets/styles/SearchBar.css';

const SearchBar = () => {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for a country..."
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;