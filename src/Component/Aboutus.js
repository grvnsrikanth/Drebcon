import React from 'react';
import aboutImg from '../img/aboutus.jpg'; // Adjust the path as per your folder structure 

const Aboutus = () => {
  return (
    <section className="about-area ptb-100">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="about-title">
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                Empowering Minds with Excellence in Education
              </p>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                "Fostering Knowledge and Skills for a Brighter Future"
              </p>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                At <span style={{ fontFamily: 'Raqupine Regular', color: '#000' }}>IIA Learning Institute</span>, we are dedicated to bridging the gap between education and innovation. Our mission is to provide students with world-class learning experiences that equip them with the tools to excel in their chosen fields.
              </p>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                We offer industry-relevant courses, hands-on training, and mentorship programs designed to enhance skills and foster professional growth. By combining academic rigor with practical insights, we ensure that our students are prepared for the challenges of tomorrow.
              </p>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                At <span style={{ fontFamily: 'Raqupine Regular', color: '#000' }}>IIA Learning Institute</span>, we believe in nurturing talent and unlocking potential. Join us on a transformative educational journey and discover the path to success.
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="about-text">
              <img src={aboutImg} alt="About Us" style={{ width: '100%', height: '550px' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
