import React from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG, COMPANY_PROFILE, ROUTES } from '../constants';
import { getAllServices } from '../config/services';
import './Home.css';

const Home = () => {
  const services = getAllServices().slice(0, 9); // Show first 9 services
  const allServices = getAllServices();
  const totalCategories = new Set(allServices.map((service) => service.category)).size;
  const heroServices = allServices.slice(0, 6);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-content">
            <h1 className="hero-title">{COMPANY_PROFILE.HERO_TITLE}</h1>
            <p className="hero-tagline">{APP_CONFIG.TAGLINE}</p>
            <p className="hero-description">{COMPANY_PROFILE.HERO_DESCRIPTION}</p>

            <div className="hero-buttons">
              <Link to={ROUTES.SERVICES} className="btn btn-primary">
                Explore Services
              </Link>
              <Link to={ROUTES.CONTACT} className="btn btn-secondary">
                Contact Us
              </Link>
            </div>

            <div className="hero-highlight">
              <p>📞 {APP_CONFIG.HELPLINE}</p>
              <p>{APP_CONFIG.OPERATING_HOURS}</p>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-glass-card hero-stat-card">
              <span className="hero-stat-value">{allServices.length}+</span>
              <span className="hero-stat-label">Digital Services</span>
            </div>

            <div className="hero-glass-card hero-stat-card hero-stat-card-offset">
              <span className="hero-stat-value">{totalCategories}+</span>
              <span className="hero-stat-label">Service Categories</span>
            </div>

            <div className="hero-chip-grid">
              {heroServices.map((service) => (
                <div key={service.id} className="hero-chip">
                  <span>{service.icon}</span>
                  <span>{service.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive digital solutions for all your needs
          </p>
          <div className="services-grid">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`${ROUTES.SERVICES}/${service.id}`}
                className="service-card"
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <span className="service-link">Learn More →</span>
              </Link>
            ))}
          </div>
          <div className="view-all">
            <Link to={ROUTES.SERVICES} className="btn btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Service</h3>
              <p>Quick processing and instant results for most services</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure & Reliable</h3>
              <p>Your data and transactions are safe with us</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>24/7 Availability</h3>
              <p>Round the clock service, 365 days a year</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3>Expert Support</h3>
              <p>Professional guidance for all your needs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

