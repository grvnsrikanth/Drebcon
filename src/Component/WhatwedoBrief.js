import React, { useEffect, useState } from 'react';
// import bannerImage from '../img/section-images/sensors.jpg';
import ToolDesignBanner from './ToolDesignBanner';
import BannerDFS from './BannerDFS';
import BannerVR from './BannerVR';
import abouthome from '../img/serviceses/RESIDENTIAL COLLAGE1.png';
import ServicesCards from './ServicesCards';
import 'react-image-lightbox/style.css'; // Import the lightbox styles
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import FlutterTabs from './FlutterTabs';
import VirtualRoboticsPage from './VirtualRoboticsPage';
import DigitalFacilitiesSolutionPage from './DigitalFacilitiesSolutionPage';
import {
  faHome,
  faBuilding,
  faHospital,
  faTree,
  faStar,
  faEye,
} from '@fortawesome/free-solid-svg-icons';

import Slider from 'react-slick';





const Itservices = () => {


  const [toggle, setToggle] = useState(1);
  const [navbarHeight, setNavbarHeight] = useState(93); // Default navbar height


  function updateToggle(id) {
    setToggle(id);
}


  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    // Calculate navbar height
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      setNavbarHeight(navbar.offsetHeight);
    }
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div>
      {/* Hero Section */}
      <div className={toggle === 1 ? 'show-the-content' : 'dont-show-content'}>
       < ToolDesignBanner />
      </div>

      <div className={toggle === 2 ? 'show-the-content' : 'dont-show-content'}>
       < BannerDFS />
      </div>

      <div className={toggle === 3 ? 'show-the-content' : 'dont-show-content'}>
       < BannerVR />
      </div>




      {/* Sticky Icon Slider */}
      <div>
        <div
          className="icon-slider-wrapper"
          style={{
            position: "sticky",
            top: `${navbarHeight}px`,
            backgroundColor: "#def2f7",
            zIndex: 1000,
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            height: "100px",
          }}
        >
          <Slider {...settings}>
            {/* Residential Interiors */}
            <div style={{ textAlign: "center" }}>
              <a
                className="filter"
                onClick={() => updateToggle(1)}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginTop: "33px",
                }}
              >
                <FontAwesomeIcon icon={faHome} style={{ marginBottom: "5px", fontSize: "24px" }} />
                <p>Tools & Fixture Design</p>
              </a>
            </div>
            {/* Commercial Interiors */}
            <div style={{ textAlign: "center" }}>
              <a
                className="filter"
                onClick={() => updateToggle(2)}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginTop: "33px",
                }}
              >
                <FontAwesomeIcon icon={faBuilding} style={{ marginBottom: "5px", fontSize: "24px" }} />
                <p>Digital Facilities Solution</p>
              </a>
            </div>
            {/* Hospitality Interiors */}
            <div style={{ textAlign: "center" }}>
              <a
                className="filter"
                onClick={() => updateToggle(3)}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginTop: "33px",
                }}
              >
                <FontAwesomeIcon icon={faHospital} style={{ marginBottom: "5px", fontSize: "24px" }} />
                <p>Virtual Robotics</p>
              </a>
            </div>

          </Slider>
        </div>










        <div className={toggle === 3 ? 'show-the-content' : 'dont-show-content'}>
          <VirtualRoboticsPage/>
        </div>

        <div className={toggle === 2 ? 'show-the-content' : 'dont-show-content'}>
          <DigitalFacilitiesSolutionPage/>
        </div>

        <div className={toggle === 1 ? 'show-the-content' : 'dont-show-content'}>
          <FlutterTabs />
        </div>













      </div>

      <style>
        {`
          .show-the-content{
          display: block;
          }


          .dont-show-content{
          display: none;
          }






        `}
      </style>

    </div>
  );
};

export default Itservices;
