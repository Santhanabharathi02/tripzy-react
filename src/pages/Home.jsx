import React from 'react';
import Hero from '../components/Hero/Hero';
import TourSearch from '../components/TourSearch/TourSearch';
import Destinations from '../components/Destinations/Destinations';
import Packages from '../components/Packages/Packages';
import Gallery from '../components/Gallery/Gallery';
import CTA from '../components/CTA/CTA';

const Home = () => {
  return (
    <main>
      <article>
        <Hero />
        <TourSearch />
        <Destinations />
        <Packages />
        <Gallery />
        <CTA />
      </article>
    </main>
  );
};

export default Home;
