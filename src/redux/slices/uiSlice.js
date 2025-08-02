import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null,
  theme: 'light', // 'light' or 'dark'
  isOnline: true,
  showOfflineBanner: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload;
      state.showOfflineBanner = !action.payload;
    },
    hideOfflineBanner: (state) => {
      state.showOfflineBanner = false;
    },
  },
});

export const {
  setLoading,
  setError,
  clearError,
  setTheme,
  toggleTheme,
  setOnlineStatus,
  hideOfflineBanner,
} = uiSlice.actions;

export default uiSlice.reducer; 