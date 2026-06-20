import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-emoji">✈️</span>
              <span className="logo-name">Tripzy</span>
            </a>
            <p className="footer-text">
              Crafting extraordinary travel experiences since 2009. We believe every journey should be a story worth telling.
            </p>
          </div>

          <div className="footer-contact">
            <h4 className="contact-title">Contact Us</h4>
            <p className="contact-text">Feel free to contact and reach us !!</p>
            <ul>
              <li className="contact-item">
                <ion-icon name="call-outline"></ion-icon>
                <a href="tel:+01123456790" className="contact-link">+01 (123) 4567 90</a>
              </li>
              <li className="contact-item">
                <ion-icon name="mail-outline"></ion-icon>
                <a href="mailto:info@tripzy.com" className="contact-link">info@tripzy.com</a>
              </li>
              <li className="contact-item">
                <ion-icon name="location-outline"></ion-icon>
                <address>3146 Koontz, California</address>
              </li>
            </ul>
          </div>

          <div className="footer-form">
            <p className="form-text">Subscribe our newsletter for more update & news !!</p>
            <form className="form-wrapper" onSubmit={handleSubscribe}>
              <input
                type="email"
                name="email"
                className="input-field"
                placeholder="Enter Your Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-secondary">Lets Connect</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="copyright">
            &copy; 2026 <span>Santhanabharathi</span>. All rights reserved
          </p>
          <ul className="footer-bottom-list">
            <li><button className="footer-bottom-link">Privacy Policy</button></li>
            <li><button className="footer-bottom-link">Term & Condition</button></li>
            <li><button className="footer-bottom-link">FAQ</button></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
