import React from 'react';
import aboutUsImage from '../img/banner/about-us.png'; // Import the image

const AboutUs = () => {
  return (
    <section className="about-area ptb-100">
      <div className="container">
        <div className="row align-items-center">
          {/* About Content */}
          <div className="col-lg-6 col-md-12">
            <div className="about-title">
              <h2>
                <span style={{ fontSize: '42px', color: '#363435',fontWeight:'bold' }}>ABOUT US</span>
              </h2>
              <h2 style={{ color: '#433d40',fontWeight:'bold' }}>
                Designing spaces that reflect your style and enhance your living experience.
              </h2>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                Welcome to  <span style={{fontFamily: 'Raqupine Regular', color:'black'}}> MODULEX </span> Interiors, where cutting-edge technology meets innovative interior
                design. We specialize in creating immersive virtual reality experiences that allow
                you to explore and customize your spaces before they become a reality.
              </p>
              <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                At  MODULEX Interiors, we believe in the power of technology to transform the design
                process. Our team of expert designers and <span style={{fontFamily: 'Raqupine Regular', color:'black'}}> MODULEX </span> specialists work together to bring
                your ideas to life in a fully interactive 3D environment.
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
  <div className="about-text">
    <img
      src={aboutUsImage}
      alt="About Us"
      style={{
        width: '100%', // Ensures the image is responsive
        height: 'auto', // Maintains the aspect ratio
        maxWidth: '500px', // Optional: set a maximum width for large screens
        margin: '0 auto', // Centers the image on smaller screens
        display: 'block', // Ensures no extra space around the image
      }}
    />
  </div>
</div>
</div>
</div>
    </section>
  );
};

export default AboutUs;

