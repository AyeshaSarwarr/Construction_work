import React from 'react';
import heroImage from "../assets/images/construct.jpg";
import property1 from "../assets/images/frontE1.jpg";
import property2 from "../assets/images/frontE2.jpg";
import property3 from "../assets/images/frontE3.jpg";

const featuredProperties = [
  {
    img: property1,
    title: 'Modern Villa',
    price: '$750,000',
    area: '3,200 sq. ft.',
  },
  {
    img: property2,
    title: 'Suburban Dream',
    price: '$520,000',
    area: '2,500 sq. ft.',
  },
  {
    img: property3,
    title: 'Cozy Cottage',
    price: '$380,000',
    area: '1,800 sq. ft.',
  },
];

const Home = () => {
  return (
    <main>
      <section className="hero" aria-label="Hero Section">
        <img src={heroImage} alt="Modern construction site - MDN Builders" className="hero-image" />
        <div className="hero-content">
          <h1>Building Your Future</h1>
          <p className="myPara">
            Expert craftsmanship and innovative design for your dream home.
          </p>
        </div>
      </section>

      <div className="page-container">
        <section className="services" aria-label="Our Services">
          <h2>Our Services</h2>
          <div className="service-list">
            <div className="service-item">
              <h3>Custom Home Design</h3>
              <p>Tailored designs that reflect your vision and lifestyle.</p>
            </div>
            <div className="service-item">
              <h3>New Construction</h3>
              <p>Building high-quality homes from the ground up.</p>
            </div>
            <div className="service-item">
              <h3>Renovations</h3>
              <p>Transforming your current space into your dream home.</p>
            </div>
          </div>
        </section>

        <section className="featured-properties" aria-label="Featured Properties">
          <h2>Featured Properties</h2>
          <div className="property-list">
            {featuredProperties.map((property, index) => (
              <div className="property-card" key={index}>
                <img src={property.img} alt={`Property: ${property.title}, Price: ${property.price}, Area: ${property.area}`} className="property-image" />
                <div className="property-details">
                  <h3>{property.title}</h3>
                  <div className="property-info">
                    <span className="property-price">{property.price}</span>
                    <span className="property-area">{property.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
