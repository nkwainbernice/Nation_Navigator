import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch countries from API
export const fetchCountries = createAsyncThunk(
  'countries/fetchCountries',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        'https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags'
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
  },

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // pending
      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // fulfilled
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
      })

      // rejected
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

// export actions
export const { setSearchTerm } = countriesSlice.actions;

// export reducer
export default countriesSlice.reducer;