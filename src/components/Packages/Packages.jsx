import React from 'react';
import { useDispatch } from 'react-redux';
import { openBookingModal } from '../../store/slices/bookingSlice';
import { packages } from '../../data';
import StarRating from '../StarRating';

const Packages = () => {
  const dispatch = useDispatch();

  return (
    <section className="package" id="package">
      <div className="container">
        <p className="section-subtitle">Travel Packages</p>
        <h2 className="h2 section-title">Our Popular Packages</h2>
        <p className="section-text">
          Carefully curated travel packages designed to give you the best experiences at unbeatable value.
          Choose your adventure and let us handle the rest.
        </p>

        <ul className="package-list">
          {packages.map((pkg) => (
            <li key={pkg.id}>
              <div className="package-card">
                <figure className="card-banner">
                  <img src={pkg.image} alt={pkg.title} loading="lazy" />
                </figure>

                <div className="card-content">
                  <h3 className="h3 card-title">{pkg.title}</h3>
                  <p className="card-text">{pkg.description}</p>

                  <ul className="card-meta-list">
                    <li className="card-meta-item">
                      <div className="meta-box">
                        <ion-icon name="time"></ion-icon>
                        <p className="text">{pkg.duration}</p>
                      </div>
                    </li>
                    <li className="card-meta-item">
                      <div className="meta-box">
                        <ion-icon name="people"></ion-icon>
                        <p className="text">pax: {pkg.pax}</p>
                      </div>
                    </li>
                    <li className="card-meta-item">
                      <div className="meta-box">
                        <ion-icon name="location"></ion-icon>
                        <p className="text">{pkg.location}</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="card-price">
                  <div className="wrapper">
                    <p className="reviews">({pkg.reviews} reviews)</p>
                    <StarRating rating={pkg.rating} />
                  </div>
                  <p className="price">
                    ${pkg.price}
                    <span>/ per person</span>
                  </p>
                  <button
                    className="btn btn-secondary"
                    onClick={() => dispatch(openBookingModal(pkg.title))}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a href="#package" className="btn btn-primary">View All Packages</a>
      </div>
    </section>
  );
};

export default Packages;
