import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants';
import { getServicesByCategory, getAllServices } from '../config/services';
import './Services.css';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const servicesByCategory = getServicesByCategory();
  const allServices = getAllServices();
  const categories = ['All', ...Object.keys(servicesByCategory)];

  const filteredServices = selectedCategory === 'All' 
    ? allServices 
    : servicesByCategory[selectedCategory] || [];

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p className="services-subtitle">
            Comprehensive digital solutions for all your needs
          </p>
        </div>
      </div>

      <div className="services-content">
        <div className="container">
          {/* Category Filter */}
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          {selectedCategory === 'All' ? (
            // Show services grouped by category
            Object.entries(servicesByCategory).map(([category, services]) => (
              <div key={category} className="category-section">
                <h2 className="category-title">{category}</h2>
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
                      <span className="service-link">View Details →</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Show filtered services
            <div className="services-grid">
              {filteredServices.map((service) => (
                <Link
                  key={service.id}
                  to={`${ROUTES.SERVICES}/${service.id}`}
                  className="service-card"
                >
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <span className="service-link">View Details →</span>
                </Link>
              ))}
            </div>
          )}

          {filteredServices.length === 0 && (
            <div className="no-services">
              <p>No services found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;

