import React, { useState } from 'react';
import { galleryImages } from '../../data';

const GalleryItem = ({ image }) => {
  const [flipped, setFlipped] = useState(false);

  const handleTouch = (e) => {
    e.preventDefault();
    setFlipped((f) => !f);
  };

  return (
    <li className={`gallery-item${flipped ? ' flipped' : ''}`} onTouchStart={handleTouch}>
      <div className="gallery-flip">
        <div className="gallery-flip-front">
          <figure className="gallery-image">
            <img src={image.src} alt={image.alt} loading="lazy" />
          </figure>
        </div>
        <div className="gallery-flip-back"></div>
      </div>
    </li>
  );
};

const Gallery = () => {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <p className="section-subtitle">Photo Gallery</p>
        <h2 className="h2 section-title">Photo's From Travellers</h2>
        <p className="section-text">
          Real moments captured by our travellers from around the world.
          Every photo tells a story of adventure, beauty, and unforgettable memories.
        </p>

        <ul className="gallery-list">
          {galleryImages.map((img) => (
            <GalleryItem key={img.id} image={img} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Gallery;
