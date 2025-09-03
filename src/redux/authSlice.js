import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const login = createAsyncThunk("auth/login", async ({ username, password }) => {
  const response = await axios.post("http://localhost:4545/api/login", { username, password });
  return response.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { token: null, loading: false, error: null },
  reducers: {
    logout: (state) => { state.token = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state) => { state.loading = false; state.error = "Login failed"; });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;