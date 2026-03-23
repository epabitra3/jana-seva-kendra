import React from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG, SOCIAL_LINKS, ROUTES } from '../constants';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>{APP_CONFIG.NAME}</h3>
          <p>{APP_CONFIG.TAGLINE}</p>
          <p className="footer-hours">{APP_CONFIG.OPERATING_HOURS}</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to={ROUTES.HOME}>Home</Link></li>
            <li><Link to={ROUTES.ABOUT}>About</Link></li>
            <li><Link to={ROUTES.SERVICES}>Services</Link></li>
            <li><Link to={ROUTES.CONTACT}>Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📞 {APP_CONFIG.HELPLINE}</p>
          <p>📧 {APP_CONFIG.EMAIL}</p>
          <p>📍 {APP_CONFIG.ADDRESS}</p>
        </div>

        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              💬 WhatsApp
            </a>
            <a href={SOCIAL_LINKS.YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              ▶️ YouTube
            </a>
            <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              📘 Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {APP_CONFIG.NAME}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

