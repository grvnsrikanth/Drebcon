


import React from "react";
import Slider from "react-slick";
import residentialImg from "../img/homebannernew/asia-businessmen-businesswomen-meeting-brainstorming-ideas-conducting-business-presentation-project-colleagues-working-together-plan-success-strategy-enjoy-teamwork-small-modern-night-office_7861-2387.avif";
import cmImg from "../img/homebannernew/creative-people-working-office_23-2147656715.avif";
import hospitalityImg from "../img/homebannernew/people-working-break_23-2147707750.jpg";
import sshImg from "../img/Hospitality Interiors 3.jpg";
import specialtyImg from "../img/Untitled-6.jpg";
import galleryImg6 from "../img/ssh-img.png";
import galleryImg7 from "../img/image-7.jpg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const GallerySlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true, // Disable next/prev arrows
  };

  return (
    <section style={{  backgroundColor: "#dae2e3" }}>
      <div className="container-fluid" style={{ padding: "0px", overflow: "hidden" }}>
        <div className="row">
          <div className="col-lg-12">
            <Slider {...settings}>
              <div className="item">
                <img
                  src={residentialImg}
                  alt="Residential Interiors"
                  style={{ height: "750px", width: "100%" }}
                />
              </div>
              <div className="item">
                <img
                  src={cmImg}
                  alt="Commercial Interiors"
                  style={{ height: "750px", width: "100%" }}
                />
              </div>
              <div className="item">
                <img
                  src={hospitalityImg}
                  alt="Hospitality Interiors"
                  style={{ height: "750px", width: "100%" }}
                />
              </div>
            
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;

