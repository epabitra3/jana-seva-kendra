import React from 'react';
import { APP_CONFIG, COMPANY_PROFILE } from '../constants';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <div className="container">
          <h1>{COMPANY_PROFILE.ABOUT_HEADING}</h1>
          <p className="about-subtitle">Bridging the Digital Divide</p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              {COMPANY_PROFILE.ABOUT_INTRO}
            </p>
            <p>
              {COMPANY_PROFILE.SHORT_NAME} has taken a phenomenal initiative to make information and knowledge reach all corners 
              of the country. Recognizing the Hon'ble Prime Minister, Shri Narendra Damodardas Modi's 
              vision of a rural India that goes hand in hand with its urban counterpart in having unlimited 
              access to all Government services, {COMPANY_PROFILE.SHORT_NAME} has embarked upon a mammoth e-Governance Project.
            </p>
            <p>
              {COMPANY_PROFILE.SHORT_NAME} has taken up the establishment of Common Service Centres that were identified as one 
              of the 4 pillars of the NeGP (National e-Governance Plan) of the Government of India.
            </p>
          </section>

          <section className="about-section">
            <h2>Our Core Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">📚</div>
                <h3>Making Information Accessible</h3>
                <p>
                  We ensure that information and knowledge are accessible to everyone, 
                  regardless of their location or background.
                </p>
              </div>
              <div className="value-card">
                <div className="value-icon">💼</div>
                <h3>Value Generation</h3>
                <p>
                  We focus on generating and enhancing value by identifying, financing, 
                  and developing growth businesses.
                </p>
              </div>
              <div className="value-card">
                <div className="value-icon">🏛️</div>
                <h3>Government Advisory</h3>
                <p>
                  We provide expert government advisory services to help citizens and 
                  businesses navigate through various government processes.
                </p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Services</h2>
            <p>
              {COMPANY_PROFILE.DISPLAY_NAME} provides comprehensive digital service solutions including:
            </p>
            <ul className="services-list">
              <li>GST Registration, Returns, and Cancellation</li>
              <li>Income Tax Return Filing</li>
              <li>PAN Card Services</li>
              <li>Voter ID Card Services</li>
              <li>Passport Seva</li>
              <li>Mobile, DTH, and Utility Bill Payments</li>
              <li>Insurance Services (Life, Health, General)</li>
              <li>Train, Air, and Bus Ticket Booking</li>
              <li>Money Transfer and AEPS Services</li>
              <li>Digital Signature Certificates</li>
              <li>Software Solutions (Accounting, Hotel, Medical, School)</li>
              <li>Website Creation and Digital Marketing</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>Why Choose Us?</h2>
            <div className="features-list">
              <div className="feature-item">
                <span className="feature-badge">✓</span>
                <div>
                  <h4>24/7 Service</h4>
                  <p>We are open 365 days a year, providing round-the-clock service</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-badge">✓</span>
                <div>
                  <h4>Expert Team</h4>
                  <p>Our experienced team ensures accurate and timely service delivery</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-badge">✓</span>
                <div>
                  <h4>Nationwide Presence</h4>
                  <p>Our Suvidha Kendra serves all over India</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-badge">✓</span>
                <div>
                  <h4>Digital Solutions</h4>
                  <p>Complete digital service solutions at your fingertips</p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section contact-info">
            <h2>Get in Touch</h2>
            <div className="contact-details">
              <div className="contact-item">
                <strong>Helpline:</strong> {APP_CONFIG.HELPLINE}
              </div>
              <div className="contact-item">
                <strong>Address:</strong> {APP_CONFIG.ADDRESS}
              </div>
              <div className="contact-item">
                <strong>Email:</strong> {APP_CONFIG.EMAIL}
              </div>
              <div className="contact-item">
                <strong>Operating Hours:</strong> {APP_CONFIG.OPERATING_HOURS}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

