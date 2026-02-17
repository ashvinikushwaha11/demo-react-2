import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/home.css';

import pro1 from '../assets/images/1.jpg';
import pro2 from '../assets/images/2.jpg';
import pro3 from '../assets/images/3.jpg';
import pro4 from '../assets/images/4.jpg';
import banner from '../assets/images/banner.jpg';
import { Link } from 'react-router-dom';

const Home = () => {
  useScrollReveal();

  return (
    <>
      {/* HERO */}
      <section className="hero reveal">
        <img src={banner} alt="ClothStore Banner" className="hero-img" />
        <h1>Timeless Fashion. Everyday Comfort.</h1>
        <p>
          Premium clothing designed with simplicity, quality, and sustainability
          at its core.
        </p>

        <Link to="/store" className="primary-btn">
          Shop Collection
        </Link>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="home-section reveal">
        <div className="home-section-inner">
          <h2 className="section-title">Featured Categories</h2>

        <div className="category-grid">
          <Link to="/store" className="category-card reveal-delay-1">
            <img src={pro1} alt="Casual Wear" />
            <h3>Casual Wear</h3>
          </Link>

          <Link to="/store" className="category-card reveal-delay-2">
            <img src={pro2} alt="Formal Wear" />
            <h3>Formal Wear</h3>
          </Link>

          <Link to="/store" className="category-card reveal-delay-3">
            <img src={pro3} alt="Ethnic Collection" />
            <h3>Ethnic Collection</h3>
          </Link>
        </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="home-section light reveal">
        <div className="home-section-inner">
          <h2 className="section-title">Why ClothStore</h2>

        <div className="values">
          <div className="value-card reveal-delay-1">
            <h3>Premium Fabrics</h3>
            <p>Hand-picked materials ensuring comfort and durability.</p>
          </div>

          <div className="value-card reveal-delay-2">
            <h3>Minimal Design</h3>
            <p>Timeless styles that never go out of fashion.</p>
          </div>

          <div className="value-card reveal-delay-3">
            <h3>Sustainable</h3>
            <p>Ethical sourcing and eco-friendly production.</p>
          </div>
        </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-section reveal">
        <div className="home-section-inner">
          <h2 className="section-title">Popular Picks</h2>

        <div className="product-preview">
          {[pro1, pro2, pro3, pro4].map((img, i) => (
            <div key={i} className={`preview-card reveal-delay-${i + 1}`}>
              <img src={img} alt="Product" />
            </div>
          ))}
        </div>

        <Link to="/store" className="secondary-btn">
          View Full Store →
        </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta reveal">
        <h2>Designed for Modern Living</h2>
        <p>Explore thoughtfully crafted fashion made to last.</p>

        <div className="cta-actions">
          <Link to="/store" className="primary-btn">Shop Now</Link>
          <Link to="/contact" className="outline-btn">Contact Us</Link>
        </div>
      </section>
    </>
  );
};

export default Home;