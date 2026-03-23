import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ROUTES, ERROR_MESSAGES } from '../constants';
import { getServiceById } from '../config/services';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = getServiceById(serviceId);

  if (!service) {
    return (
      <div className="service-detail">
        <div className="container">
          <div className="error-message">
            <h2>{ERROR_MESSAGES.SERVICE_NOT_FOUND}</h2>
            <Link to={ROUTES.SERVICES} className="btn btn-primary">
              Back to Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { title, description, icon, documents, information } = service;

  return (
    <div className="service-detail">
      <div className="service-detail-hero">
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-btn">
            ← Back
          </button>
          <div className="service-header">
            <div className="service-icon-large">{icon}</div>
            <h1>{title}</h1>
            <p className="service-description">{description}</p>
          </div>
        </div>
      </div>

      <div className="service-detail-content">
        <div className="container">
          {/* Required Documents Section */}
          <section className="detail-section">
            <h2 className="section-title">
              <span className="title-icon">📄</span>
              Required Documents
            </h2>
            <div className="documents-list">
              {documents.map((doc, index) => (
                <div key={index} className="document-item">
                  <span className="document-number">{index + 1}</span>
                  <span className="document-text">{doc}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Service Information Section */}
          <section className="detail-section">
            <h2 className="section-title">
              <span className="title-icon">ℹ️</span>
              Service Information
            </h2>
            
            {information.process && (
              <div className="info-block">
                <h3>Process</h3>
                <ol className="info-list">
                  {information.process.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {information.benefits && (
              <div className="info-block">
                <h3>Benefits</h3>
                <ul className="info-list">
                  {information.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="info-grid">
              {information.timeline && (
                <div className="info-card">
                  <div className="info-card-icon">⏱️</div>
                  <h4>Timeline</h4>
                  <p>{information.timeline}</p>
                </div>
              )}

              {information.fees && (
                <div className="info-card">
                  <div className="info-card-icon">💰</div>
                  <h4>Fees</h4>
                  <p>{information.fees}</p>
                </div>
              )}
            </div>
          </section>

          {/* Call to Action */}
          <section className="cta-section">
            <h2>Need Help with {title}?</h2>
            <p>Contact us for expert assistance and guidance</p>
            <div className="cta-buttons">
              <Link to={ROUTES.CONTACT} className="btn btn-primary">
                Contact Us
              </Link>
              <Link to={ROUTES.SERVICES} className="btn btn-secondary">
                View All Services
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;

