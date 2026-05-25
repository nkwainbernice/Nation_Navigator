import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch countries
export const fetchCountries = createAsyncThunk(
  'countries/fetchCountries',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        'https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,region,subregion,population,languages,timezones,maps'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch countries');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const countriesSlice = createSlice({
  name: 'countries',

  initialState: {
    countries: [],
    loading: false,
    error: null,
    searchTerm: '',
    region: 'All',
  },

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setRegion: (state, action) => {
      state.region = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // loading
      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // success
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
      })

      // error
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

// exports
export const { setSearchTerm, setRegion } = countriesSlice.actions;
export default countriesSlice.reducer;