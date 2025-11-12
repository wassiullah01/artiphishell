import React from "react";
import "../styles/contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <div className="contact-container">
        {/* LEFT SIDE: Contact Information */}
        <div className="contact-info">
          <h1 className="contact-title">Contact Support</h1>
          <p className="contact-description">
            Our support team is here to help you with any questions or issues you may have. 
            Please reach out to us via email and we'll get back to you as soon as possible.
          </p>

          {/* Support Hours Card with Button */}
          <div className="support-hours-card">
            <div className="card-content">
              <h2 className="support-hours-heading">Support Hours</h2>
              <p className="support-hours-text">Monday - Friday: 9:00 AM - 5:00 PM PST</p>
              <p className="support-response-time">Response time: Within 24 business hours</p>
            </div>
            <a 
              href="mailto:support@artiphishell.com" 
              className="btn btn-primary contact-support-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Support
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: OpenStreetMap (Desktop) / BOTTOM: Map (Mobile) */}
        <div className="map-container">
          <div className="map-wrapper">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-73.9876%2C40.7480%2C-73.9850%2C40.7500&layer=mapnik&marker=40.7490%2C-73.9863"
              className="map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location - New York, NY"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;