import { createSlice } from '@reduxjs/toolkit';

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    modalOpen: false,
    selectedPackage: '',
    bookingSuccess: false,
  },
  reducers: {
    openBookingModal(state, action) {
      state.modalOpen = true;
      state.selectedPackage = action.payload;
      state.bookingSuccess = false;
    },
    closeBookingModal(state) {
      state.modalOpen = false;
      state.selectedPackage = '';
      state.bookingSuccess = false;
    },
    submitBookingSuccess(state) {
      state.bookingSuccess = true;
    },
  },
});

export const { openBookingModal, closeBookingModal, submitBookingSuccess } = bookingSlice.actions;
export default bookingSlice.reducer;
