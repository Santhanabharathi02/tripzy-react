import React from 'react';

const StarRating = ({ rating }) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  for (let i = 0; i < full; i++) {
    stars.push(<ion-icon key={`full-${i}`} name="star"></ion-icon>);
  }
  if (half) {
    stars.push(<ion-icon key="half" name="star-half-outline"></ion-icon>);
  }

  return <div className="card-rating">{stars}</div>;
};

export default StarRating;
