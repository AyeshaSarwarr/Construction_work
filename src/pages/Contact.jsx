import React from 'react';

const Contact = () => {
  return (
    <main className="page-container">
      <section aria-label="Contact Information" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Contact Us</h2>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Have a project in mind? We'd love to hear from you.</p>
        <div className="contact-details">
          <p><strong>Phone:</strong> <a href="tel:+923204878509">(92) 3204878509</a></p>
          <p><strong>Email:</strong> <a href="mailto:contact@mdnbuilders.com">contact@mdnbuilders.com</a></p>
        </div>
      </section>
      <section aria-label="Contact Form">
        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </section>
    </main>
  );
};

export default Contact;
