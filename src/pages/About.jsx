import React from 'react';

const About = () => {
  return (
    <main className="page-container">
      <h1>About Us</h1>
      <p>With over 20 years of experience, we are dedicated to building high-quality, sustainable homes that stand the test of time. Our mission is to turn your vision into a reality through a collaborative and transparent process.</p>
      <section aria-label="Mission and Vision" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
        <div style={{ flex: 1 }}>
          <h3>Our Mission</h3>
          <p>To deliver exceptional construction services with a focus on quality, integrity, and customer satisfaction. We strive to build not just houses, but homes that families will cherish for generations.</p>
        </div>
        <div style={{ flex: 1 }}>
          <h3>Our Vision</h3>
          <p>To be the leading construction company known for our innovative designs, sustainable practices, and unwavering commitment to excellence. We aim to build a better future, one home at a time.</p>
        </div>
      </section>
    </main>
  );
};

export default About;
