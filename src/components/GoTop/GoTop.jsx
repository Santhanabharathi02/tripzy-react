import React from 'react';
import { useSelector } from 'react-redux';

const GoTop = () => {
  const { goTopVisible } = useSelector((state) => state.ui);

  return (
    <a href="#top" className={`go-top${goTopVisible ? ' active' : ''}`}>
      <ion-icon name="chevron-up-outline"></ion-icon>
    </a>
  );
};

export default GoTop;
