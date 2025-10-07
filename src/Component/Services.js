import React from 'react';
import Slider from "react-slick";
import iimg2 from '../img/coures-images/handssimulation.jpg';
import iimg3 from '../img/coures-images/sensor.jpg';
import iimg4 from '../img/coures-images/robotics.jpg';

import iimg1 from '../img/projects/img4.jpg';
import iimg5 from '../img/projects/project/project-2.jpg';
import iimg6 from '../img/projects/project/project-10.jpg';
// import Commercial7 from '../img/banner/Commercial7.png';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

const Services = () => {
  // Slick slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
     autoplay: true,
      autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ]
  };

  return (
    <section className="services-boxes-area" style={{ backgroundColor: '#e6eeef' }}>
      <div className="">
        <Slider {...settings}>
          <div className="single-box">
            <img src={iimg2} alt="Residential Interiors" />
            <div className="contents">
              <h3>
                <Link to="/it-services">Tool & Fixture Design </Link>
              </h3>
            </div>
            <div className="hover-content">
              <h3>
                <Link to="/it-services">Tool & Fixture Design</Link>
              </h3>
              <p> Explore advanced techniques in designing precise tools and fixtures, enhancing manufacturing efficiency and accuracy.</p>
              <Link to="/it-services" className="read-more-btn">Learn More</Link>
            </div>
          </div>

          <div className="single-box">
            <img src={iimg3} alt="Commercial Interiors" />
            <div className="contents">
              <h3>
                <Link to="/web-mobile-applications">Virtual Robotics</Link>
              </h3>
            </div>
            <div className="hover-content">
              <h3>
                <Link to="/web-mobile-applications">Virtual Robotics</Link>
              </h3>
              <p>  Gain hands-on experience in simulating and programming robotic systems to advance automation skills.</p>
              <Link to="/web-mobile-applications" className="read-more-btn">Learn More</Link>
            </div>
          </div>

          <div className="single-box">
            <img src={iimg4} alt="Hospitality Interiors" />
            <div className="contents">
              <h3>
                <Link to="/gaming">Digital Facility solutions</Link>
              </h3>
            </div>
            <div className="hover-content">
              <h3>
                <Link to="/gaming">Digital Facility solutions</Link>
              </h3>
              <p>Learn how to leverage digital technologies for optimizing facility management and operational efficiency.</p>
              <Link to="/gaming" className="read-more-btn">Learn More</Link>
            </div>
          </div>

     


         

         
        </Slider>
      </div>
    </section>
  );
};

export default Services;
