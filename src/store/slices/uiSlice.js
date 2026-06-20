import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    navbarOpen: false,
    headerSticky: false,
    goTopVisible: false,
    destinationsExpanded: false,
  },
  reducers: {
    toggleNavbar(state) {
      state.navbarOpen = !state.navbarOpen;
    },
    closeNavbar(state) {
      state.navbarOpen = false;
    },
    setHeaderSticky(state, action) {
      state.headerSticky = action.payload;
      state.goTopVisible = action.payload;
    },
    toggleDestinations(state) {
      state.destinationsExpanded = !state.destinationsExpanded;
    },
  },
});

export const { toggleNavbar, closeNavbar, setHeaderSticky, toggleDestinations } = uiSlice.actions;
export default uiSlice.reducer;
