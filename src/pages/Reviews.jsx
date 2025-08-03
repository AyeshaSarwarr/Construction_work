import React from 'react';

const Reviews = () => {
  return (
    <main className="page-container">
      <section className="reviews-section" aria-label="Client Reviews">
        <h2>What Our Clients Say</h2>
        <div className="review-list">
          <div className="review-card">
            <p>"The team was professional, delivering our home on time and on budget. The quality of work is outstanding, and we couldn't be happier with our new home. We highly recommend them!"</p>
            <div className="reviewer">- The Smith Family</div>
          </div>
          <div className="review-card">
            <p>"From the initial design to the final walkthrough, the experience was seamless. Their attention to detail and commitment to quality are second to none. A fantastic company to work with."</p>
            <div className="reviewer">- John D.</div>
          </div>
          <div className="review-card">
            <p>"They transformed our vision into a reality, exceeding our expectations at every turn. The craftsmanship is superb, and their team was a pleasure to work with. We are so grateful."</p>
            <div className="reviewer">- The Williams</div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Reviews;
