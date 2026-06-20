import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleNavbar, closeNavbar } from '../../store/slices/uiSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { navbarOpen, headerSticky } = useSelector((state) => state.ui);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#' },
    { label: 'Destinations', href: '#destination' },
    { label: 'Packages', href: '#package' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header${headerSticky ? ' active' : ''}`}>
      <div className={`overlay${navbarOpen ? ' active' : ''}`} onClick={() => dispatch(closeNavbar())} />

      <div className="header-main" id="headerMain">
        <div className="container">
          <a href="#home" className="logo">
            <span className="logo-emoji">✈️</span>
            <span className="logo-name">Tripzy</span>
          </a>

          <nav className={`navbar${navbarOpen ? ' active' : ''}`}>
            <div className="navbar-top">
              <a href="#home" className="logo">
                <span className="logo-emoji">✈️</span>
                <span className="logo-name">Tripzy</span>
              </a>
              <button
                className="nav-close-btn"
                aria-label="Close Menu"
                onClick={() => dispatch(closeNavbar())}
              >
                <ion-icon name="close-outline"></ion-icon>
              </button>
            </div>

            <ul className="navbar-list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="navbar-link"
                    onClick={() => dispatch(closeNavbar())}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="navbar-footer">
              <a href="tel:+01123456790" className="navbar-phone">
                <ion-icon name="call-outline"></ion-icon>
                +01 (123) 8762 99
              </a>
              <div className="navbar-social">
                <a href="https://facebook.com" className="social-link" target="_blank" rel="noreferrer"><ion-icon name="logo-facebook"></ion-icon></a>
                <a href="https://twitter.com" className="social-link" target="_blank" rel="noreferrer"><ion-icon name="logo-twitter"></ion-icon></a>
                <a href="https://youtube.com" className="social-link" target="_blank" rel="noreferrer"><ion-icon name="logo-youtube"></ion-icon></a>
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <a href="tel:+01123456790" className="header-phone">
              <ion-icon name="call-outline"></ion-icon>
              <span>+01 (123) 8762 99</span>
            </a>
            <a href="#package" className="btn btn-primary header-book-btn">Book Now</a>
            <button
              className="nav-open-btn"
              aria-label="Open Menu"
              onClick={() => dispatch(toggleNavbar())}
            >
              <ion-icon name="menu-outline"></ion-icon>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
