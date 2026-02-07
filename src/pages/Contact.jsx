import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="contact-page">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 border-bottom">
        <Container>
          <Link className="navbar-brand fw-bold" to="/">Aurène</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop">Shop</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-warning fw-semibold" to="/contact">Contact</Link>
              </li>
            </ul>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-heart fs-5"></i>
              <i className="bi bi-person fs-5"></i>
              <div className="position-relative">
                <i className="bi bi-bag fs-5"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                  2
                </span>
              </div>
            </div>
          </div>
        </Container>
      </nav>

      {/* Hero Section */}
      <section className="contact-hero position-relative">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200" 
          alt="Contact Hero"
          className="hero-bg-image"
        />
        <Container className="hero-content">
          <div className="text-center">
            <h1 className="display-3 fw-bold mb-3">We'd Love to Hear from You.</h1>
            <p className="lead" style={{ maxWidth: '700px', margin: '0 auto' }}>
              Whether you have a question about our jewelry, need styling advice, or want to share your feedback, we're here to help.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Form and Info Section */}
      <section className="contact-section py-5 bg-white">
        <Container>
          <Row className="g-5">
            {/* Contact Form */}
            <Col lg={6}>
              <div className="contact-form-wrapper">
                <h2 className="h3 fw-bold mb-3">Send us a Message</h2>
                <p className="text-muted mb-4">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="What is this regarding?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      placeholder="Tell us how we can help you..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button 
                    variant="warning" 
                    type="submit" 
                    size="lg"
                    className="w-100 fw-semibold py-3"
                  >
                    Send Message
                  </Button>
                </Form>
              </div>
            </Col>

            {/* Contact Information */}
            <Col lg={6}>
              <div className="contact-info-wrapper">
                <h2 className="h3 fw-bold mb-3">Get in Touch</h2>
                <p className="text-muted mb-5">
                  Visit our boutique or reach out through any of the channels below.
                </p>

                {/* Visit Our Boutique */}
                <div className="contact-info-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="info-icon">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Visit Our Boutique</h5>
                      <p className="text-muted mb-0">
                        123 Luxury Avenue, Madison Square,<br />
                        New York 10001 United States
                      </p>
                    </div>
                  </div>
                </div>

                {/* Call Us */}
                <div className="contact-info-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="info-icon">
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Call Us</h5>
                      <p className="text-muted mb-1">+1 (555) 123-4567</p>
                      <p className="text-muted small mb-0">Mon-Fri 9 AM-6PM EST</p>
                    </div>
                  </div>
                </div>

                {/* Email Us */}
                <div className="contact-info-item mb-5">
                  <div className="d-flex align-items-start">
                    <div className="info-icon">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Email Us</h5>
                      <p className="text-muted mb-1">hi@aurene.com</p>
                      <p className="text-muted small mb-0">We'll respond within 24 hours</p>
                    </div>
                  </div>
                </div>

                {/* Follow Us */}
                <div className="follow-us-section">
                  <h5 className="fw-bold mb-3">Follow Us</h5>
                  <div className="d-flex gap-3">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="bi bi-instagram"></i>
                    </a>
                    <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="bi bi-pinterest"></i>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="bi bi-facebook"></i>
                    </a>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map Section - Find Our Boutique */}
      <section className="map-section py-5 bg-light">
        <Container>
          <div className="text-center mb-4">
            <h2 className="display-5 fw-bold">Find Our Boutique</h2>
            <p className="text-muted">Located in the heart of Madison Square, New York</p>
          </div>
          
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.681138035444!2d-73.99021068459418!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '15px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aurène Boutique Location"
            ></iframe>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="footer bg-dark text-white py-5">
        <Container>
          <Row className="g-4">
            {/* Brand Column */}
            <Col lg={3} md={6}>
              <h3 className="fw-bold mb-3" style={{ fontFamily: 'serif' }}>Aurène</h3>
              <p className="text-light mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                Crafting luxury accessories that define elegance and sophistication.
              </p>
              <div className="d-flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
                  <i className="bi bi-twitter"></i>
                </a>
              </div>
            </Col>

            {/* Shop Column */}
            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-3">Shop</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/shop/watches" className="text-light text-decoration-none">Watches</Link></li>
                <li className="mb-2"><Link to="/shop/bags" className="text-light text-decoration-none">Bags</Link></li>
                <li className="mb-2"><Link to="/shop/bracelets" className="text-light text-decoration-none">Bracelets</Link></li>
                <li className="mb-2"><Link to="/shop/rings" className="text-light text-decoration-none">Rings</Link></li>
              </ul>
            </Col>

            {/* Support Column */}
            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-3">Support</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/contact" className="text-light text-decoration-none">Contact Us</Link></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Size Guide</a></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Returns</a></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Shipping</a></li>
              </ul>
            </Col>

            {/* Newsletter Column */}
            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-3">Newsletter</h5>
              <p className="text-light mb-3" style={{ fontSize: '0.9rem' }}>
                Subscribe for exclusive offers and updates
              </p>
              <div className="d-flex">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Enter your email"
                  style={{ 
                    backgroundColor: '#2a2a2a', 
                    border: 'none', 
                    color: '#fff',
                    borderRadius: '8px 0 0 8px'
                  }}
                />
                <Button 
                  variant="warning" 
                  className="fw-semibold px-4"
                  style={{ borderRadius: '0 8px 8px 0' }}
                >
                  Subscribe
                </Button>
              </div>
            </Col>
          </Row>

          {/* Copyright */}
          <Row className="mt-5 pt-4 border-top border-secondary">
            <Col className="text-center">
              <p className="text-light mb-0" style={{ fontSize: '0.9rem' }}>
                © 2025 Aurène. All rights reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
}

export default Contact;