import React from 'react';

const Packages = () => {
  return (
    <section className="pricing-area ptb-100">
      <div className="container">
        <div className="section-title" style={{ textAlign: 'center' }}>
          {/* <span className="sub-title">Our Plan</span> */}
          <h2 style={{ marginBottom: '10px!important' }}>
            OUR PRICING<span> PACKAGES</span>
          </h2>
          {/* <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p> */}
        </div>

        <div className="row">
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div className="single-pricing-box">
              <div className="pricing-header bg1">
                <h3>Bespoke Interior Design Solutions</h3>
              </div>

              <div className="price">
                <sub>$</sub>179<sub>/mo</sub>
              </div>

              <div className="book-now-btn">
                <a href="/contact" className="default-btn">
                  Book Now <span></span>
                </a>
              </div>

              <ul className="pricing-features-list">
                <li><i className="flaticon-check-mark"></i> Personalized Design Consultation</li>
                <li><i className="flaticon-check-mark"></i> Custom Space Planning</li>
                <li><i className="flaticon-check-mark"></i> Exclusive Material </li>
                <li><i className="flaticon-check-mark"></i> Artistic Decor & Accessory Styling</li>
                <li><i className="flaticon-check-mark"></i> End-to-End Project Management</li>
                <li><i className="flaticon-check-mark"></i> Post-Design Support</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-sm-6">
            <div className="single-pricing-box">
              <div className="pricing-header bg2">
                <h3>Comprehensive Space Planning</h3>
              </div>

              <div className="price">
                <sub>$</sub>295<sub>/mo</sub>
              </div>

              <div className="book-now-btn">
                <a href="/contact" className="default-btn">
                  Book Now <span></span>
                </a>
              </div>

              <ul className="pricing-features-list">
                <li><i className="flaticon-check-mark"></i> Initial Space Assessment</li>
                <li><i className="flaticon-check-mark"></i> Detailed Space Planning</li>
                <li><i className="flaticon-check-mark"></i> Structural Modifications</li>
                <li><i className="flaticon-check-mark"></i> Custom Design & Materials</li>
                <li><i className="flaticon-check-mark"></i> Comprehensive Renovation</li>
                <li><i className="flaticon-check-mark"></i> Final Styling & Decor</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-sm-6 offset-lg-0 offset-md-3 offset-sm-3">
            <div className="single-pricing-box">
              <div className="pricing-header bg3">
                <h3>Custom Furniture & Decor Selection</h3>
              </div>

              <div className="price">
                <sub>$</sub>139<sub>/mo</sub>
              </div>

              <div className="book-now-btn">
                <a href="/contact" className="default-btn">
                  Book Now <span></span>
                </a>
              </div>

              <ul className="pricing-features-list">
                <li><i className="flaticon-check-mark"></i> Personalized Style Consultation</li>
                <li><i className="flaticon-cross-out"></i> Bespoke Furniture Design</li>
                <li><i className="flaticon-check-mark"></i> High-Quality Material Selection</li>
                <li><i className="flaticon-check-mark"></i> Tailored Color & Finish</li>
                <li><i className="flaticon-cross-out"></i> Sourcing Unique Decor Pieces</li>
                <li><i className="flaticon-check-mark"></i> Custom Upholstery & Textiles</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Packages;
