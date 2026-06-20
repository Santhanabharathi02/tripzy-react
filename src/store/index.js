import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import bookingReducer from './slices/bookingSlice';

const store = configureStore({
  reducer: {
    ui: uiReducer,
    booking: bookingReducer,
  },
});

export default store;
