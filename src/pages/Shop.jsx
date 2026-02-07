import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import './Shop.css';

function Shop() {
  const { category } = useParams();
  const navigate = useNavigate();
  
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedCategory, setSelectedCategory] = useState(category || 'watches');
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Categories
  const categories = [
    { id: 'watches', name: 'Watches', count: 24 },
    { id: 'bags', name: 'Bags', count: 18 },
    { id: 'bracelets', name: 'Bracelets', count: 12 },
    { id: 'rings', name: 'Rings', count: 16 }
  ];

  // Sample products data
  const allProducts = {
    watches: [
      { id: 1, name: 'Elegance Gold Watch', price: 1299, rating: 4.9, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400', color: 'gold' },
      { id: 2, name: 'Modern Silver Classic', price: 809, rating: 4.8, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400', color: 'silver' },
      { id: 3, name: 'Heritage Black Gold', price: 1599, rating: 4.6, image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400', color: 'black' },
      { id: 4, name: 'Midnight Legacy Watch', price: 2199, rating: 4.5, image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400', color: 'black' },
      { id: 5, name: 'Vintage Bronze Classic', price: 799, rating: 4.7, image: 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400', color: 'gold' },
      { id: 6, name: 'Ceramic Pure Gold', price: 1799, rating: 4.6, image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=400', color: 'white' },
    ],
    bags: [
      { id: 1, name: 'Classic Leather Tote', price: 420, rating: 4.9, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', color: 'black' },
      { id: 2, name: 'Crossbody Essential', price: 280, rating: 4.8, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400', color: 'gold' },
      { id: 3, name: 'Evening Clutch', price: 190, rating: 4.9, image: 'https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=400', color: 'pink' },
      { id: 4, name: 'Structured Satchel', price: 520, rating: 4.8, image: 'https://images.unsplash.com/photo-1591561954555-607968748c3b?w=400', color: 'brown' },
      { id: 5, name: 'Chain Mini Bag', price: 340, rating: 4.8, image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400', color: 'black' },
      { id: 6, name: 'Bucket Bag', price: 380, rating: 4.9, image: 'https://images.unsplash.com/photo-1590739225522-b31e1efb7645?w=400', color: 'beige' },
    ],
    rings: [
      { id: 1, name: 'Diamond Solitaire Ring', price: 1399, rating: 4.9, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400', color: 'silver' },
      { id: 2, name: 'Minimalist Gold Band', price: 399, rating: 4.8, image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400', color: 'gold' },
      { id: 3, name: 'Emerald Statement Ring', price: 1899, rating: 4.8, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', color: 'green' },
      { id: 4, name: 'Silver Stackable Set', price: 599, rating: 4.9, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400', color: 'silver' },
    ],
    bracelets: [
      { id: 1, name: 'Golden Chain Bracelet', price: 195, rating: 4.7, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400', color: 'gold' },
      { id: 2, name: 'Leather Bead Bracelet', price: 95, rating: 4.8, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400', color: 'brown' },
      { id: 3, name: 'Natural Stone Beads', price: 225, rating: 4.9, image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400', color: 'brown' },
      { id: 4, name: 'Silver Cuff Bracelet', price: 165, rating: 4.6, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', color: 'silver' },
      { id: 5, name: 'Delicate Charm Bracelet', price: 315, rating: 4.8, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400', color: 'gold' },
      { id: 6, name: 'Black Leather Band', price: 110, rating: 4.7, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400', color: 'black' },
      { id: 7, name: 'Rose Gold Diamond', price: 385, rating: 4.9, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400', color: 'pink' },
      { id: 8, name: 'Crystal Tennis Bracelet', price: 295, rating: 4.8, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', color: 'silver' },
    ]
  };

  const products = allProducts[selectedCategory] || [];

  // Color options based on category
  const colorOptions = {
    watches: ['black', 'gold', 'silver', 'white'],
    bags: ['black', 'beige', 'pink', 'brown'],
    rings: ['gold', 'silver', 'pink', 'green'],
    bracelets: ['gold', 'silver', 'black', 'brown', 'pink']
  };

  // Material options based on category
  const materialOptions = {
    watches: ['Gold', 'Silver', 'Leather'],
    bags: ['Leather', 'Canvas', 'Suede'],
    rings: ['Gold', 'Silver', 'Stainless Steel'],
    bracelets: ['Gold', 'Silver', 'Leather']
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    navigate(`/shop/${cat}`);
    setCurrentPage(1);
  };

  const handleColorToggle = (color) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const getColorClass = (color) => {
    const colorMap = {
      black: '#000000',
      gold: '#D4AF37',
      silver: '#C0C0C0',
      white: '#FFFFFF',
      beige: '#F5F5DC',
      pink: '#FFC0CB',
      brown: '#8B4513',
      green: '#2E8B57'
    };
    return colorMap[color] || color;
  };

  return (
    <div className="shop-page">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 border-bottom">
        <Container>
          <a className="navbar-brand fw-bold" href="/">Aurène</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link" href="/">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-warning fw-semibold" href="/shop">Shop</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">Contact</a>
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

      {/* Breadcrumb */}
      <Container className="mt-3">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/">Home</a></li>
            <li className="breadcrumb-item"><a href="/shop">Shop</a></li>
            <li className="breadcrumb-item active text-warning">{selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}</li>
          </ol>
        </nav>
      </Container>

      {/* Main Content */}
      <Container className="my-5">
        <Row>
          {/* Sidebar Filters */}
          <Col lg={3} md={4}>
            <div className="filters-sidebar">
              {/* Category Filter */}
              <div className="filter-section mb-4">
                <h5 className="fw-bold mb-3">Category</h5>
                {categories.map(cat => (
                  <Form.Check
                    key={cat.id}
                    type="checkbox"
                    id={cat.id}
                    label={
                      <div className="d-flex justify-content-between w-100">
                        <span>{cat.name}</span>
                        <span className="text-muted">({cat.count})</span>
                      </div>
                    }
                    checked={selectedCategory === cat.id}
                    onChange={() => handleCategoryChange(cat.id)}
                    className="mb-2"
                  />
                ))}
              </div>

              {/* Price Range */}
              <div className="filter-section mb-4">
                <h5 className="fw-bold mb-3">Price Range</h5>
                <Form.Range
                  min="0"
                  max="2000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="mb-2"
                />
                <div className="d-flex justify-content-between text-muted small">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
                <div className="text-center mt-2 small">
                  $0 - ${priceRange[1]}
                </div>
              </div>

              {/* Color Filter */}
              <div className="filter-section mb-4">
                <h5 className="fw-bold mb-3">Color</h5>
                <div className="d-flex gap-2 flex-wrap">
                  {colorOptions[selectedCategory]?.map(color => (
                    <div
                      key={color}
                      className={`color-option ${selectedColors.includes(color) ? 'selected' : ''}`}
                      style={{ backgroundColor: getColorClass(color) }}
                      onClick={() => handleColorToggle(color)}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div className="filter-section mb-4">
                <h5 className="fw-bold mb-3">Material</h5>
                {materialOptions[selectedCategory]?.map(material => (
                  <Form.Check
                    key={material}
                    type="checkbox"
                    id={material}
                    label={material}
                    checked={selectedMaterials.includes(material)}
                    onChange={() => {
                      setSelectedMaterials(prev =>
                        prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
                      );
                    }}
                    className="mb-2"
                  />
                ))}
              </div>
            </div>
          </Col>

          {/* Products Grid */}
          <Col lg={9} md={8}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold mb-1">{selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}</h2>
                <p className="text-muted mb-0">{products.length} products found</p>
              </div>
              <Form.Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: '200px' }}
              >
                <option value="newest">Sort by: Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </Form.Select>
            </div>

            {/* Products Grid */}
            <Row className="g-4">
              {products.map(product => (
                <Col key={product.id} lg={4} md={6} sm={6}>
                  <Card className="product-card border-0 h-100">
                    <div className="position-relative product-image-container">
                      <Card.Img
                        variant="top"
                        src={product.image}
                        style={{ height: '280px', objectFit: 'cover' }}
                      />
                      <button className="wishlist-btn">
                        <i className="bi bi-heart"></i>
                      </button>
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="fw-semibold mb-2" style={{ fontSize: '1rem' }}>
                        {product.name}
                      </Card.Title>
                      <div className="mb-2">
                        {'⭐'.repeat(Math.floor(product.rating))}
                        <span className="text-muted ms-1">({product.rating})</span>
                      </div>
                      <p className="fw-bold mb-3 text-warning" style={{ fontSize: '1.1rem' }}>
                        ${product.price}
                      </p>
                      <Button variant="dark" className="w-100 add-to-cart-btn">
                        Add to Cart
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
              <button className="pagination-btn">
                <i className="bi bi-chevron-left"></i>
              </button>
              {[1, 2, 3, '...', 8].map((page, idx) => (
                <button
                  key={idx}
                  className={`pagination-btn ${page === 1 ? 'active' : ''}`}
                  disabled={page === '...'}
                >
                  {page}
                </button>
              ))}
              <button className="pagination-btn">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Shop;