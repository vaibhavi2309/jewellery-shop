import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">

      <section className="intro">
        <h1 className='text-center'>About Us</h1>
        <p>
          At <strong>Svarna Tales</strong>, jewellery is more than adornment — it’s emotion, heritage, and self-expression. We blend tradition with elegance to bring you meaningful pieces.
        </p>
      </section>
      <hr/>
      <section className="founders-story">
        <h3>Our Story</h3>
        <p>
          Founded by members of the <strong>Sonar (Goldsmith) caste</strong>, our legacy traces back generations. What began in a humble workshop has grown into a trusted brand with deep cultural roots and timeless artistry.
        </p>
      </section>
      <hr/>
      <section className="our-values">
        <h3>Our Values</h3>
        <div className="values-grid">
          <div className="value-card">
            <img src="/images/cs.png" alt="Craftsmanship Icon" />
            <h4>Authentic Craftsmanship</h4>
            <p>Each piece is crafted with precision and love.</p>
          </div>
          <div className="value-card">
            <img src="/images/c.png" alt="Customization Icon" />
            <h4>Customization</h4>
            <p>Designed around your unique stories and styles.</p>
          </div>
          <div className="value-card">
            <img src="/images/e.png" alt="Ethical Icon" />
            <h4>Ethical Sourcing</h4>
            <p>We ensure quality with responsibly sourced materials.</p>
          </div>
          <div className="value-card">
            <img src="/images/t.png" alt="Trust Icon" />
            <h4>Customer Trust</h4>
            <p>Our promise is excellence, transparency, and care.</p>
          </div>
        </div>
      </section>
      <hr/>
      <section className="why-choose-us">
        <h3>Why Choose Us?</h3>
        <ol>
          <li> Unique, handcrafted jewellery for every occasion</li>
          <li> Certified gold & diamonds with full transparency</li>
          <li> Secure, pan-India delivery with premium packaging</li>
          <li> Seasonal collections for women, men & kids</li>
        </ol>
      </section>

    </div>
  );
};

export default About;
