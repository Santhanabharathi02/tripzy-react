import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDestinations } from '../../store/slices/uiSlice';
import { destinations } from '../../data';
import StarRating from '../StarRating';

const Destinations = () => {
  const dispatch = useDispatch();
  const { destinationsExpanded } = useSelector((state) => state.ui);

  const visibleDestinations = destinations.filter(
    (d) => !d.hidden || destinationsExpanded
  );

  return (
    <section className="popular" id="destination">
      <div className="container">
        <p className="section-subtitle">Uncover The World</p>
        <h2 className="h2 section-title">Popular Destinations</h2>
        <p className="section-text">
          Handpicked destinations loved by thousands of travellers worldwide.
          From ancient temples to modern skylines — find your perfect escape.
        </p>

        <ul className="popular-list">
          {visibleDestinations.map((dest) => (
            <li key={dest.id}>
              <div className="popular-card">
                <figure className="card-img">
                  <img src={dest.image} alt={dest.alt} loading="lazy" />
                </figure>
                <div className="card-content">
                  <StarRating rating={dest.rating} />
                  <p className="card-subtitle">
                    <span>{dest.country}</span>
                  </p>
                  <h3 className="h3 card-title">
                    <span>{dest.name}</span>
                  </h3>
                  <p className="card-text">{dest.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <button className="btn btn-primary" onClick={() => dispatch(toggleDestinations())}>
          {destinationsExpanded ? 'Show Less' : 'More Destinations'}
        </button>
      </div>
    </section>
  );
};

export default Destinations;
