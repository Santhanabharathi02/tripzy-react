import React, { useState } from 'react';

const TourSearch = () => {
  const [form, setForm] = useState({
    destination: '',
    people: '',
    checkin: '',
    checkout: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Search logic placeholder
    console.log('Search:', form);
  };

  return (
    <section className="tour-search">
      <div className="container">
        <div className="search-card">
          <div className="search-card-header">
            <h2 className="search-card-title">Find Your Perfect Trip</h2>
            <p className="search-card-subtitle">Search from hundreds of destinations worldwide</p>
          </div>

          <form className="tour-search-form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <div className="input-icon-box">
                <ion-icon name="location-outline"></ion-icon>
              </div>
              <div className="input-inner">
                <label htmlFor="destination" className="input-label">Destination</label>
                <input
                  type="text"
                  name="destination"
                  id="destination"
                  required
                  placeholder="Where to go?"
                  className="input-field"
                  value={form.destination}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-wrapper">
              <div className="input-icon-box">
                <ion-icon name="people-outline"></ion-icon>
              </div>
              <div className="input-inner">
                <label htmlFor="people" className="input-label">Travellers</label>
                <input
                  type="number"
                  name="people"
                  id="people"
                  required
                  placeholder="No. of people"
                  className="input-field"
                  value={form.people}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-wrapper">
              <div className="input-icon-box">
                <ion-icon name="calendar-outline"></ion-icon>
              </div>
              <div className="input-inner">
                <label htmlFor="checkin" className="input-label">Check-in</label>
                <input
                  type="date"
                  name="checkin"
                  id="checkin"
                  required
                  className="input-field"
                  value={form.checkin}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-wrapper">
              <div className="input-icon-box">
                <ion-icon name="calendar-outline"></ion-icon>
              </div>
              <div className="input-inner">
                <label htmlFor="checkout" className="input-label">Check-out</label>
                <input
                  type="date"
                  name="checkout"
                  id="checkout"
                  required
                  className="input-field"
                  value={form.checkout}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary search-submit-btn">
              <ion-icon name="search-outline"></ion-icon>
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default TourSearch;
