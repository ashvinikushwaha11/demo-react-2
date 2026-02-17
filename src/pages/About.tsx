import '../styles/about.css';
import { useScrollReveal } from '../hooks/useScrollReveal';
import purpose from '../assets/images/purpose.jpg';
import mission from '../assets/images/mission.png';
import process from '../assets/images/process.jpg';
import about from '../assets/images/about.jpg';

const About = () => {
  useScrollReveal();

  return (
    <>
      {/* HERO */}
      <section className="about-hero reveal">
        <div className="about-inner">
          <img
            src={about}
            alt="Our Brand"
            className="about-img"
          />
          <h1 className="reveal-text">Our Story</h1>
          <p className="reveal-text">
            ClothStore was founded with a belief that everyday clothing should
            feel effortless, refined, and thoughtfully made.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="about-section reveal">
        <div className="about-inner split mission-split">
          <div className="mission-text reveal-text">
            <span className="about-tag">Our Mission</span>
            <h2>Designed for Everyday Living</h2>
            <p>
              We create timeless essentials that balance comfort, durability,
              and responsible craftsmanship — made to move with you through real
              life.
            </p>
          </div>

          <div className="mission-image reveal">
            <img src={mission} alt="Minimal clothing workspace" />
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-section light reveal">
        <div className="about-inner split">
          <div className="about-image reveal">
            <img src={purpose} alt="Craftsmanship" />
          </div>

          <div className="about-text reveal-text">
            <span className="about-tag">Our Philosophy</span>
            <h2>Design With Purpose</h2>
            <p>
              We believe fewer, better pieces create a stronger wardrobe. Every
              garment is designed to be worn often, styled easily, and trusted
              daily.
            </p>
          </div>
        </div>
      </section>

      {/* BRAND PRINCIPLES */}
      <section className="about-section reveal">
        <div className="about-inner">
          <h2 className="center reveal-text">Brand Principles</h2>

          <div className="principles-grid">
            <div className="principle reveal reveal-delay-1">
              <h3>Timeless Over Trend</h3>
              <p>
                Our designs focus on longevity — pieces that stay relevant
                season after season.
              </p>
            </div>

            <div className="principle reveal reveal-delay-2">
              <h3>Quality Without Compromise</h3>
              <p>
                Premium fabrics, precise cuts, and consistent finishing define
                everything we create.
              </p>
            </div>

            <div className="principle reveal reveal-delay-3">
              <h3>Responsible Choices</h3>
              <p>
                We work with ethical suppliers and prioritize low-impact
                production methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="about-section light reveal">
        <div className="about-inner split process-split">
          <div className="process-text reveal-text">
            <span className="about-tag">Our Process</span>
            <h2>From Concept to Closet</h2>
            <p>
              Each piece goes through careful design, fabric testing, and fit
              refinement before reaching you — ensuring comfort, durability, and
              confidence in every wear.
            </p>
          </div>

          <div className="process-image reveal">
            <img
              src={process}
              alt="Design process"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-section reveal">
        <div className="about-inner">
          <h2 className="center reveal-text">Why Choose ClothStore</h2>

          <div className="why-grid">
            <div className="why-item reveal">
              <h4>Premium Materials</h4>
              <p>Carefully sourced fabrics built for everyday comfort.</p>
            </div>

            <div className="why-item reveal">
              <h4>Thoughtful Fit</h4>
              <p>Designed to move naturally with real bodies.</p>
            </div>

            <div className="why-item reveal">
              <h4>Honest Pricing</h4>
              <p>Quality craftsmanship without unnecessary markups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta reveal">
        <h2 className="reveal-text">Designed for Everyday Living</h2>
        <p className="reveal-text">
          Explore our collection and experience clothing made with intention.
        </p>
        <button className="primary-btn">Explore Store</button>
      </section>
    </>
  );
};

export default About;
