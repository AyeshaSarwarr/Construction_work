import React from 'react';

const Services = () => {
  return (
    <main className="page-container">
      <section className="services" aria-label="Our Services">
        <h2>Our Services</h2>
        <div className="service-list">
          <div className="service-item">
            <h3>Custom Home Design</h3>
            <p>We work with you to create a one-of-a-kind home that is tailored to your specific needs and desires. Our design process is collaborative and detailed, ensuring your vision comes to life.</p>
          </div>
          <div className="service-item">
            <h3>New Home Construction</h3>
            <p>From foundation to finishing touches, we manage every aspect of your new home build. We use high-quality materials and skilled craftsmen to ensure a superior final product.</p>
          </div>
          <div className="service-item">
            <h3>Remodeling & Renovations</h3>
            <p>Whether you're updating a kitchen or undertaking a full-home renovation, our team has the expertise to transform your existing space into something new and beautiful.</p>
          </div>
          <div className="service-item">
            <h3>Project Management</h3>
            <p>Our experienced project managers oversee every detail, ensuring your project stays on schedule and within budget. We provide clear communication and regular updates.</p>
          </div>
          <div className="service-item">
            <h3>Green Building</h3>
            <p>We are committed to sustainable building practices, incorporating energy-efficient systems and eco-friendly materials to create a home that is both beautiful and responsible.</p>
          </div>
          <div className="service-item">
            <h3>Consultation</h3>
            <p>Not sure where to start? We offer expert consultation to help you plan your project, understand costs, and make informed decisions about your future home.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
