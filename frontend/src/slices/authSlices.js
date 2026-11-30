import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null, // Stored in Redux RAM only (never localStorage)
  user: null,
  isAuthenticated: false,
  loading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action) {
      const { token, user } = action.payload || {};
      if (token) {
        state.token = token;
      }
      if (user) {

        state.userData = user;
        state.user = {
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || "",
          role: user.role || "",
          avatar: user.avatar?.url ? { url: user.avatar.url } : null,
        };
      }
      state.isAuthenticated = Boolean(state.token || state.user);
      state.loading = false;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
  },
});

export const { setCredentials, setLoading, logout } = authSlice.actions;
export default authSlice.reducer;