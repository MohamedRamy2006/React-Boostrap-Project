import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch data from API
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=3')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  // Product data (you'll replace with your actual images)
  const featuredProducts = [
    {
      id: 1,
      title: 'Diamond Jewelry',
      description: 'Sparkling beauty that captivates',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
      badge: 'New',
      badgeColor: 'info',
      originalPrice: '$1,000',
      salePrice: '$599',
      buttonColor: 'primary'
    },
    {
      id: 2,
      title: 'Designer Rings',
      description: 'Perfect symbols of love and style',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500',
      badge: 'Featured',
      badgeColor: 'warning',
      originalPrice: '$499',
      salePrice: '$199',
      buttonColor: 'warning'
    },
    {
      id: 3,
      title: 'Charm Bracelets',
      description: 'Express your unique personality',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
      badge: 'Sale',
      badgeColor: 'success',
      originalPrice: '$299',
      salePrice: '$99',
      buttonColor: 'success'
    }
  ];

  // Featured Collections
  const collections = [
    {
      id: 1,
      title: 'Watches',
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600',
    },
    {
      id: 2,
      title: 'Bags',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600',
    },
    {
      id: 3,
      title: 'Jewelry',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600',
    }
  ];
 
  // Best Sellers
  const bestSellers = [
    {
      id: 1,
      title: 'Classic Gold Watch',
      price: '$2,450',
      image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400',
      buttonColor: 'danger'
    },
    {
      id: 2,
      title: 'Signature Leather Bag',
      price: '$1,890',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
      buttonColor: 'danger'
    },
    {
      id: 3,
      title: 'Diamond Bracelet',
      price: '$3,250',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
      buttonColor: 'info'
    },
    {
      id: 4,
      title: 'Silver Elite Watch',
      price: '$1,999',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400',
      buttonColor: 'success'
    }
  ];

  return (
    <div className="home-page">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
        <Container>
          <Link className="navbar-brand fw-bold" to="/">Aurène</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link className="nav-link text-warning fw-semibold" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop">Shop</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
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

      {/* Hero Section */}
      <section className="hero-section position-relative">
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800" 
            alt="Hero" 
            className="w-100"
            style={{ height: '500px', objectFit: 'cover' }}
          />
        </div>
        <div className="hero-overlay position-absolute top-50 start-50 translate-middle text-center text-white">
          <h1 className="display-3 fw-bold pt-3 mt-3">Elevate Every Moment</h1>
          <p className="lead mb-4">Discover our curated collection of premium accessories</p>
          <Button variant="warning" size="lg" className="px-5 rounded-pill">
            Shop Now
          </Button>
        </div>
      </section>

      {/* Hot Offers Section */}
      <section className="hot-offers py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">
              <span className="me-2">🔥</span>
              Hot Offers
            </h2>
          </div>

          <Row className="g-4">
            {featuredProducts.map((product) => (
              <Col key={product.id} lg={4} md={6}>
                <Card className="product-card h-100 border-0 shadow-sm">
                  <div className="position-relative">
                    <Card.Img 
                      variant="top" 
                      src={product.image} 
                      style={{ height: '250px', objectFit: 'cover' }}
                    />
                    <Badge 
                      bg={product.badgeColor} 
                      className="position-absolute top-0 end-0 m-3 px-3 py-2"
                    >
                      {product.badge}
                    </Badge>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold">{product.title}</Card.Title>
                    <Card.Text className="text-muted mb-3">
                      {product.description}
                    </Card.Text>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <div>
                        <span className="text-muted text-decoration-line-through me-2">
                          {product.originalPrice}
                        </span>
                        <span className="fs-4 fw-bold text-success">
                          {product.salePrice}
                        </span>
                      </div>
                      <Button 
                        variant={product.buttonColor} 
                        className="rounded-circle"
                        style={{ width: '40px', height: '40px' }}
                      >
                        <i className="bi bi-arrow-right"></i>
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Promotional Banner - UPDATED TO MATCH YOUR SCREENSHOT */}
      <section className="promo-banner py-5">
        <Container>
          <div className="promo-box text-white rounded-4 p-5 text-center">
            <h2 className="display-5 fw-bold mb-3">Don't Miss Out!</h2>
            <p className="lead mb-4">
              Limited time offer ends soon. Use code <strong>ELEGANCE20</strong> for 20% off your entire order!
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Button variant="warning" size="lg" className="px-4 py-2 fw-semibold">
                <i className="bi bi-bag-fill me-2"></i>
                Shop All Accessories
              </Button>
              <Button variant="outline-light" size="lg" className="px-4 py-2 fw-semibold border-2">
                <i className="bi bi-clock me-2"></i>
                Ends in 2 Days
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Collections Section */}
      <section className="featured-collections py-5 bg-white">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Featured<br/>Collections</h2>
          </div>

          <Row className="g-4">
            {collections.map((collection) => (
              <Col key={collection.id} lg={4} md={4} sm={12}>
                <div className="collection-card">
                  <img 
                    src={collection.image} 
                    alt={collection.title}
                    className="w-100 rounded-4"
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Best Sellers Section */}
      <section className="best-sellers py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Best<br/>Sellers</h2>
          </div>

          <Row className="g-4">
            {bestSellers.map((product) => (
              <Col key={product.id} lg={3} md={6} sm={12}>
                <Card className="best-seller-card border-0 shadow-sm h-100">
                  <div className="product-image-wrapper">
                    <Card.Img 
                      variant="top" 
                      src={product.image}
                      style={{ height: '280px', objectFit: 'cover' }}
                    />
                  </div>
                  <Card.Body className="text-center">
                    <Card.Title className="fw-semibold mb-2">{product.title}</Card.Title>
                    <Card.Text className="fs-5 fw-bold text-dark mb-3">
                      {product.price}
                    </Card.Text>
                    <Button 
                      variant={product.buttonColor} 
                      className="w-100 py-2 fw-semibold"
                      style={{ borderRadius: '8px' }}
                    >
                      Add to Cart
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Summer Collection Banner */}
      <section className="summer-collection py-5">
        <Container>
          <div className="text-center py-5">
            <h2 className="display-3 fw-bold text-white mb-3">Summer Collection</h2>
            <p className="lead text-white mb-4" style={{ fontSize: '1.2rem' }}>20% Off All Items</p>
            <Button variant="warning" size="lg" className="px-5 py-3 fw-semibold" style={{ borderRadius: '50px' }}>
              Shop Collection
            </Button>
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
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Watches</a></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Bags</a></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Bracelets</a></li>
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">New Arrivals</a></li>
              </ul>
            </Col>

            {/* Support Column */}
            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-3">Support</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-light text-decoration-none">Contact Us</a></li>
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

export default Home;