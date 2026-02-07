import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './About.css';
import Button from 'react-bootstrap/Button';

function About() {
  return (
    <div className="about-page">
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
                <Link className="nav-link text-warning fw-semibold" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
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

      {/* Hero Section - Where Elegance Meets Craftsmanship */}
      <section className="about-hero py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} md={6}>
              <h1 className="display-4 fw-bold mb-3">
                Where Elegance Meets <span className="text-warning">Craftsmanship</span>
              </h1>
              <p className="lead text-muted" style={{ lineHeight: '1.8' }}>
                Discover our story and passion for creating stunning accessories that inspire. 
                Every piece tells a tale of dedication, artistry, and timeless beauty.
              </p>
            </Col>
            <Col lg={6} md={6}>
              <div className="hero-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800" 
                  alt="Elegant Jewelry"
                  className="img-fluid rounded-4 shadow"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Meet Our Visionary */}
      <section className="visionary-section py-5 bg-white">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-warning">Meet Our Visionary</h2>
            <p className="text-muted">
              Behind every exceptional piece lies the passion and expertise of our founder
            </p>
          </div>

          <Row className="justify-content-center">
            <Col lg={10}>
              <Card className="founder-card border-0 shadow-lg p-4">
                <Row className="align-items-center">
                  <Col md={3} className="text-center">
                    <div className="founder-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" 
                        alt="Rosita Fileb"
                        className="founder-image"
                      />
                    </div>
                    <h4 className="fw-bold mt-3 mb-1">Rosita Fileb</h4>
                    <p className="text-muted mb-3">Visionary, Artisan & Founder</p>
                    <div className="d-flex gap-2 justify-content-center">
                      <Badge bg="warning" text="dark" className="px-3 py-2">Master Jeweler</Badge>
                      <Badge bg="light" text="dark" className="px-3 py-2 border">Luxury Expert</Badge>
                    </div>
                  </Col>
                  <Col md={6}>
                    <p className="founder-quote fst-italic mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                      "Passionate about blending tradition with innovation, I've dedicated my years to creating accessories that 
                      command pride and become timeless treasures."
                    </p>
                    <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                      With over 15 years of experience shaping the world of luxury, 
                      now our beautiful design inspires skilled expertise and artistry 
                      shines in every creation.
                    </p>
                  </Col>
                  <Col md={3}>
                    <div className="founder-stats">
                      <div className="stat-item text-center mb-4">
                        <h3 className="fw-bold text-warning mb-0">15+</h3>
                        <p className="text-muted small mb-0">Years Experience</p>
                      </div>
                      <div className="stat-item text-center mb-4">
                        <h3 className="fw-bold text-warning mb-0">500+</h3>
                        <p className="text-muted small mb-0">Designs Created</p>
                      </div>
                      <div className="stat-item text-center">
                        <h3 className="fw-bold text-warning mb-0">98%</h3>
                        <p className="text-muted small mb-0">Awards Won</p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Journey Timeline */}
      <section className="journey-section py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Our Journey</h2>
            <p className="text-muted">
              Key milestones that define our commitment to quality and style
            </p>
          </div>

          <Row className="g-4">
            {/* Founded 2020 */}
            <Col lg={4} md={6}>
              <Card className="journey-card h-100 border-0 shadow-sm text-center p-4">
                <div className="journey-icon mb-3">
                  <div className="icon-circle bg-warning bg-opacity-25 mx-auto">
                    <i className="bi bi-gem text-warning"></i>
                  </div>
                </div>
                <h4 className="fw-bold mb-2">Founded<br/>2020</h4>
                <p className="text-muted small" style={{ lineHeight: '1.6' }}>
                  Our journey began with a vision to redefine accessory design and bring unique pieces to life.
                </p>
              </Card>
            </Col>

            {/* First Collection 2021 */}
            <Col lg={4} md={6}>
              <Card className="journey-card h-100 border-0 shadow-sm text-center p-4">
                <div className="journey-icon mb-3">
                  <div className="icon-circle bg-warning bg-opacity-25 mx-auto">
                    <i className="bi bi-award text-warning"></i>
                  </div>
                </div>
                <h4 className="fw-bold mb-2">First Collection<br/>2021</h4>
                <p className="text-muted small" style={{ lineHeight: '1.6' }}>
                  Launched our debut line, celebrated for its unique craftsmanship and innovative design approach.
                </p>
              </Card>
            </Col>

            {/* Global Reach 2023 */}
            <Col lg={4} md={6}>
              <Card className="journey-card h-100 border-0 shadow-sm text-center p-4">
                <div className="journey-icon mb-3">
                  <div className="icon-circle bg-warning bg-opacity-25 mx-auto">
                    <i className="bi bi-globe text-warning"></i>
                  </div>
                </div>
                <h4 className="fw-bold mb-2">Global Reach<br/>2023</h4>
                <p className="text-muted small" style={{ lineHeight: '1.6' }}>
                  Expanded to international markets, bringing elegance and quality across multiple continents.
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section - Premium Quality, Fast Delivery, 24/7 Support */}
      <section className="features-section py-5 bg-white">
        <Container>
          <Row className="g-5">
            <Col lg={4} md={4}>
              <div className="feature-item text-center">
                <div className="feature-icon-circle bg-warning bg-opacity-25 mx-auto mb-3">
                  <i className="bi bi-award text-warning"></i>
                </div>
                <h5 className="fw-bold mb-2">Premium Quality</h5>
                <p className="text-muted small">
                  Handcrafted with the finest materials and attention to detail
                </p>
              </div>
            </Col>
            <Col lg={4} md={4}>
              <div className="feature-item text-center">
                <div className="feature-icon-circle bg-warning bg-opacity-25 mx-auto mb-3">
                  <i className="bi bi-truck text-warning"></i>
                </div>
                <h5 className="fw-bold mb-2">Fast Delivery</h5>
                <p className="text-muted small">
                  Quick and secure shipping to your doorstep worldwide
                </p>
              </div>
            </Col>
            <Col lg={4} md={4}>
              <div className="feature-item text-center">
                <div className="feature-icon-circle bg-warning bg-opacity-25 mx-auto mb-3">
                  <i className="bi bi-headset text-warning"></i>
                </div>
                <h5 className="fw-bold mb-2">24/7 Support</h5>
                <p className="text-muted small">
                  Dedicated customer service for all your needs
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Countdown Banner - Ready to Discover More */}
      <section className="countdown-banner py-5">
        <Container>
          <div className="text-center text-white">
            <h2 className="display-4 fw-bold mb-3">Ready to Discover More?</h2>
            <p className="lead mb-4">Dive deeper into our world of exquisite accessories</p>
            
            {/* Countdown Timer */}
            <div className="d-flex justify-content-center gap-3 mb-4">
              <div className="countdown-box">
                <div className="countdown-number">47</div>
                <div className="countdown-label">Hours</div>
              </div>
              <div className="countdown-divider">:</div>
              <div className="countdown-box">
                <div className="countdown-number">23</div>
                <div className="countdown-label">Minutes</div>
              </div>
              <div className="countdown-divider">:</div>
              <div className="countdown-box">
                <div className="countdown-number">41</div>
                <div className="countdown-label">Seconds</div>
              </div>
            </div>

            <p className="mb-4">
              <i className="bi bi-alarm me-2"></i>
              <span>Exclusive Offer Ends Soon!</span>
            </p>

            {/* CTA Buttons */}
            <div className="d-flex justify-content-center gap-3 flex-wrap mb-4">
              <Link to="/shop">
                <button className="btn btn-warning btn-lg px-5 py-3 fw-semibold">
                  <i className="bi bi-compass me-2"></i>
                  Explore Our Collections Now
                </button>
              </Link>
              <div className="d-flex gap-2">
                <input 
                  type="email" 
                  className="form-control form-control-lg email-input" 
                  placeholder="Enter your email"
                  style={{ width: '250px' }}
                />
                <button className="btn btn-warning btn-lg px-4 fw-semibold">
                  Subscribe
                </button>
              </div>
            </div>

            <p className="small mb-0">
              <i className="bi bi-shield-check me-2"></i>
              Secure checkout • Free shipping on orders over $400
            </p>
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
                <a href="#" className="text-white fs-5"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-white fs-5"><i className="bi bi-twitter"></i></a>
              </div>
            </Col>

            {/* Shop Column */}
            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-3">Shop</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/shop/watches" className="text-light text-decoration-none">Watches</Link></li>
                <li className="mb-2"><Link to="/shop/bags" className="text-light text-decoration-none">Bags</Link></li>
                <li className="mb-2"><Link to="/shop/bracelets" className="text-light text-decoration-none">Bracelets</Link></li>
                <li className="mb-2"><Link to="/shop" className="text-light text-decoration-none">New Arrivals</Link></li>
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

export default About;