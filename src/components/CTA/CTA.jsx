import React from 'react';

const CTA = () => {
  return (
    <section className="cta" id="contact">
      <div className="container">
        <div className="cta-content">
          <p className="section-subtitle">Call To Action</p>
          <h2 className="h2 section-title">Your Dream Destination Is Waiting</h2>
          <p className="section-text">
            Let our travel experts plan the perfect trip for you.
            Reach out today and we'll craft an unforgettable journey tailored just for you.
          </p>
        </div>
        <a href="mailto:info@tripzy.com" className="btn btn-secondary">Contact Us</a>
      </div>
    </section>
  );
};

export default CTA;
