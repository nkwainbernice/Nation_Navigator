import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCountries } from './features/countries/countriesSlice';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Component/NavBar';
import Hero from './Component/Home';
import SearchBar from './Component/SearchBar';
import Filter from './Component/Filter';
import CountryList from './Component/CountryList';
import CountryDetails from './pages/CountryDetails';


function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  return (
    <div className='app-container'>
       <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <SearchBar />
              <Filter />
              <CountryList />
            </>
          }
        />

        <Route path="/country/:name" element={<CountryDetails />} />
      </Routes>
    </div>
  );
}

export default App;