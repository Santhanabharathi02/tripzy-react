import React from 'react';
import useTypewriter from '../../hooks/useTypewriter';

const tickerWords = ['Explore', 'Discover', 'Adventure', 'Experience', 'Wander', 'Inspire', 'Dream', 'Journey'];

const Hero = () => {
  const displayText = useTypewriter('Journey to Explore World');

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Best Travel Agency 2026
        </div>

        <h2 className="h1 hero-title">
          <span>{displayText}</span>
        </h2>

        <p className="hero-text">
          From sun-soaked beaches to ancient mountain trails — we craft unforgettable journeys tailored just for you.
          Your next great adventure is only one booking away.
        </p>

        <div className="btn-group">
          <a href="#destination" className="btn btn-primary">Learn more</a>
          <a href="#package" className="btn btn-secondary">Book now</a>
        </div>
      </div>

      <div className="hero-ticker">
        <div className="hero-ticker-inner">
          {[...tickerWords, ...tickerWords].map((word, i) => (
            <React.Fragment key={i}>
              <span>{word}</span>
              <span className="sep"> ✦ </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
