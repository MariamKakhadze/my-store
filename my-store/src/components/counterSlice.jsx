import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const trackVisit = createAsyncThunk('counter/trackVisit', async () => {
  if (!sessionStorage.getItem('visitCounted')) {
    const { data } = await axios.post('/api/counter/visit');
    sessionStorage.setItem('visitCounted', '1');
    return data.visits;
  }

  const { data } = await axios.get('/api/counter');
  return data.visits;
});

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    visits: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(trackVisit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(trackVisit.fulfilled, (state, action) => {
        state.loading = false;
        state.visits = action.payload;
      })
      .addCase(trackVisit.rejected, (state) => {
        state.loading = false;
        state.visits = null;
      });
  },
});

export default counterSlice.reducer;
