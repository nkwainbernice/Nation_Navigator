import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCountries } from './features/countries/countriesSlice';

import Navbar from './Component/NavBar';
import Hero from './Component/Home';
import SearchBar from './Component/SearchBar';
import CountryList from './Component/CountryList';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  return (
    <div>
      <Navbar />
      <Hero />
      <SearchBar />
      <CountryList />
    </div>
  );
}

export default App;