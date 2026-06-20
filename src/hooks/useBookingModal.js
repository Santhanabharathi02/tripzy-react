import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeBookingModal } from '../store/slices/bookingSlice';

const useBookingModal = () => {
  const dispatch = useDispatch();
  const { modalOpen } = useSelector((state) => state.booking);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalOpen) {
        dispatch(closeBookingModal());
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, modalOpen]);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);
};

export default useBookingModal;
