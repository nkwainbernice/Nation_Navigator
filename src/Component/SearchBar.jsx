import React from 'react';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import { setSearchTerm } from '../features/countries/countriesSlice';


import '../assets/styles/SearchBar.css';

const SearchBar = () => {
  const dispatch = useDispatch();

  const searchTerm = useSelector(
    (state) => state.countries.searchTerm
  );

  const handleChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search for a country..."
        value={searchTerm}
        onChange={handleChange}
      />



    </div>
  );
};

export default SearchBar;