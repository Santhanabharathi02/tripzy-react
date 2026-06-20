import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setHeaderSticky } from '../store/slices/uiSlice';

const useScrollSpy = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleScroll = () => {
      dispatch(setHeaderSticky(window.scrollY >= 200));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);
};

export default useScrollSpy;
