import '../styles/contact.css';
import { useScrollReveal } from '../hooks/useScrollReveal';
import contactImg from '../assets/images/contactus.jpg';

const Contact = () => {
  useScrollReveal();

  return (
    <>
      {/* HERO */}
      <section className="hero reveal">
        <div className="hero-inner">
          <div className="hero-image">
            <img src={contactImg} alt="Contact" className="hero-img" />
          </div>
          <div className="hero-text reveal-text">
            <h1>Get in Touch</h1>
            <p>
              We’re here to help. Share your query and our team will get back to
              you shortly.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="home-section reveal light">
        <div className="home-section-inner">
          <div className="home-section-text">
            <span className="section-tag">Contact Details</span>
            <h2 className="section-title">We’d Love to Hear From You</h2>
            <p>
              Whether it’s a product question, feedback, or support request,
              feel free to reach out.
            </p>

            <div className="contact-info">
              <div className="contact-box">
                <span>Email</span>
                <p>support@clothstore.com</p>
              </div>
              <div className="contact-box">
                <span>Phone</span>
                <p>+91 98765 43210</p>
              </div>
              <div className="contact-box">
                <span>Support Hours</span>
                <p>Mon – Sat, 10am – 6pm</p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form className="contact-form reveal">
            <h3>Send us a message</h3>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
            <textarea rows={5} placeholder="Your Message" required />
            <button type="submit" className="primary-btn">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="cta reveal">
        <h2>We’re Always Listening</h2>
        <p>Your feedback helps us improve and serve you better.</p>
        <div className="cta-actions">
          <button className="primary-btn">Contact Support</button>
          <button className="outline-btn">Learn More</button>
        </div>
      </section>
    </>
  );
};

export default Contact;
