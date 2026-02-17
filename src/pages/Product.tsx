import '../styles/product.css';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useParams, Link } from 'react-router-dom';

import pro1 from '../assets/images/1.jpg';
import pro2 from '../assets/images/2.jpg';
import pro3 from '../assets/images/3.jpg';
import pro4 from '../assets/images/4.jpg';

const products = [
  { id: 1, name: 'Classic T-Shirt', price: 499, image: pro1, description: 'A timeless t-shirt made with premium cotton for comfort and durability.' },
  { id: 2, name: 'Summer Dress', price: 899, image: pro2, description: 'Flowy and light, perfect for sunny days and casual outings.' },
  { id: 3, name: 'Denim Jacket', price: 1499, image: pro3, description: 'Stylish denim jacket crafted with reinforced stitching and durable fabric.' },
  { id: 4, name: 'Slim Fit Jeans', price: 1199, image: pro4, description: 'Modern slim fit jeans with superior comfort and lasting quality.' },
];

const Product = () => {
  useScrollReveal();
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found.</p>;

  // Suggested products excluding current one
  const suggested = products.filter(p => p.id !== product.id);

  return (
    <>
      {/* PRODUCT HERO */}
      <section className="product-hero reveal">
        <div className="product-inner split">
          <div className="product-visual">
            <img src={product.image} alt={product.name} className="product-img" />
          </div>

          <div className="product-text reveal-text">
            <h1>{product.name}</h1>
            <p className="product-price">₹{product.price}</p>
            <p className="product-desc">{product.description}</p>
            <div className="product-actions">
              <button className="primary-btn">Add to Cart</button>
              <button className="outline-btn">Buy Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* FULL PRODUCT DETAILS */}
      <section className="product-details reveal">
        <div className="product-inner narrow">
          <h2 className="section-title">Product Details</h2>
          <p>
            This {product.name} is crafted from high-quality materials ensuring comfort, durability, and style. Ideal for daily wear and special occasions.
            <br /><br />
            Features:
          </p>
          <ul className="product-features">
            <li>Premium fabric selection</li>
            <li>Breathable & skin-friendly</li>
            <li>Durable and easy to maintain</li>
            <li>Available in multiple sizes and colors</li>
          </ul>
        </div>
      </section>

      {/* SUGGESTED PRODUCTS */}
      <section className="product-suggest reveal">
        <div className="product-inner narrow">
          <h2 className="section-title">You May Also Like</h2>
          <div className="suggested-products">
            {suggested.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="suggested-card reveal-text">
                <img src={p.image} alt={p.name} />
                <h4>{p.name}</h4>
                <span>₹{p.price}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="product-cta reveal">
        <h2>Still Have Questions?</h2>
        <p>Contact our support team for guidance, sizing, or product inquiries.</p>
        <div className="cta-actions">
          <button className="primary-btn">Contact Support</button>
          <button className="outline-btn">Shop More Products</button>
        </div>
      </section>
    </>
  );
};

export default Product;