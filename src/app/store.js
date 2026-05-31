import { configureStore } from '@reduxjs/toolkit';
import countriesReducer from '../features/countries/countriesSlice';
import settingsReducer from '../features/countries/settingsSlice';

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
    settings: settingsReducer,
  },
});