import '../styles/store.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

import pro1 from '../assets/images/1.jpg';
import pro2 from '../assets/images/2.jpg';
import pro3 from '../assets/images/3.jpg';
import pro4 from '../assets/images/4.jpg';
import banner from '../assets/images/banner.jpg';
import lifestyle from '../assets/images/lifestyle.png';
import qualityImg from '../assets/images/quality.jpg';
import sustainableImg from '../assets/images/sustainable.jpg';
import offersImg from '../assets/images/offers.png';

const products = [
  { id: 1, name: 'Classic T-Shirt', price: 499, image: pro1 },
  { id: 2, name: 'Summer Dress', price: 899, image: pro2 },
  { id: 3, name: 'Denim Jacket', price: 1499, image: pro3 },
  { id: 4, name: 'Slim Fit Jeans', price: 1199, image: pro4 },
  { id: 5, name: 'Casual Cotton Shirt', price: 699, image: pro2 },
  { id: 6, name: 'Relaxed Fit Top', price: 799, image: pro3 },
  { id: 7, name: 'Urban Denim Coat', price: 1699, image: pro4 },
  { id: 8, name: 'Everyday Jeans', price: 1099, image: pro1 },
  { id: 9, name: 'Minimal White Tee', price: 449, image: pro3 },
  { id: 10, name: 'Floral Summer Wear', price: 999, image: pro4 },
  { id: 11, name: 'Classic Blue Jacket', price: 1599, image: pro1 },
  { id: 12, name: 'Modern Slim Jeans', price: 1299, image: pro2 },
];

const Store = () => {
  useScrollReveal();

  return (
    <>
      <section className="store-hero reveal">
        <div className="store-hero-inner">
          <h1 className="reveal-text">Shop Collection</h1>
          <p className="reveal-text">
            Premium essentials designed for comfort, durability, and style.
          </p>
          <img src={banner} alt="Store Banner" className="store-banner" />
        </div>
      </section>

      <section className="store-section reveal lifestyle-minimal">
        <div className="store-inner lifestyle-layout">
          <div className="lifestyle-image">
            <img src={lifestyle} alt="Lifestyle" />
          </div>
          <div className="lifestyle-content reveal-text">
            <h2>Wear Your Confidence</h2>
            <p>
              Thoughtfully designed essentials crafted for everyday comfort,
              timeless style, and effortless confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="store-section reveal">
        <div className="store-inner">
          <h2 className="section-title reveal-text">All Products</h2>
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card reveal">
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info reveal-text">
                  <h3>{product.name}</h3>
                  <span>₹{product.price}</span>
                </div>
                <button className="primary-btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="store-section light reveal">
        <div className="store-inner feature-section">
          <div className="feature-image reveal">
            <img src={qualityImg} alt="Premium Quality" />
          </div>

          <div className="feature-text reveal-text">
            <span className="feature-tag">Craftsmanship</span>
            <h2>Designed to Last</h2>
            <p>
              Every garment is produced using high-grade fabrics, reinforced
              stitching, and industry-tested finishes to ensure long-term
              comfort and durability.
            </p>

            <ul className="feature-points">
              <li>Premium fabric selection</li>
              <li>Skin-friendly & breathable</li>
              <li>Tested for everyday wear</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="store-section reveal">
        <div className="store-inner feature-section reverse">
          <div className="feature-image reveal">
            <img src={sustainableImg} alt="Sustainable Fashion" />
          </div>

          <div className="feature-text reveal-text">
            <span className="feature-tag">Responsibility</span>
            <h2>Made With Care</h2>
            <p>
              We prioritize responsible sourcing and ethical manufacturing to
              reduce environmental impact while maintaining premium quality.
            </p>

            <ul className="feature-points">
              <li>Eco-conscious materials</li>
              <li>Low-waste production</li>
              <li>Ethical labor standards</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="store-section light reveal">
        <div className="store-inner feature-section">
          <div className="feature-image reveal">
            <img src={offersImg} alt="Store Offers" />
          </div>

          <div className="feature-text reveal-text">
            <span className="feature-tag accent">Limited Time</span>
            <h2>Seasonal Savings</h2>
            <p>
              Enjoy exclusive discounts across selected collections. Fresh
              styles, better prices — available for a limited time.
            </p>

            <div className="offer-highlights">
              <span>Up to 40% Off</span>
              <span>New Arrivals Included</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cta reveal">
        <h2 className="reveal-text">Discover Your Style Today</h2>
        <p className="reveal-text">
          Browse our complete collection and upgrade your everyday wardrobe.
        </p>
        <div className="cta-actions">
          <button className="primary-btn">Shop Now</button>
          <button className="outline-btn">View All Products</button>
        </div>
      </section>
    </>
  );
};

export default Store;
