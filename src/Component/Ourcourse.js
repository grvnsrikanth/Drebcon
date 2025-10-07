import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from React Router and all other community coding skills 
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import OwlCarousel from 'react-owl-carousel';

// Import images
import img1 from "../img/techno-imgs/roboS.png";
import img2 from "../img/techno-imgs/offlineScope.jpg";
import img3 from "../img/techno-imgs/autoS.webp";

const OurLeadership = () => {
  const teamMembers = [
    {
      name: 'Virtual Robotics',
      jobTitle: 'Get started now',
      imgSrc: img1,
      link: '/web-mobile-applications',
    },
    {
      name: 'Digital Solution',
      jobTitle: 'Get started now',
      imgSrc: img2,
      link: '/gaming',
    },
    {
      name: 'Tools & Fixture Design',
      jobTitle: 'Get started now',
      imgSrc: img3,
      link: '/it-services',
    },
  ];

  const teamCardStyle = {
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.5)',
    background: '#fff',
    border: '1px solid black',
    transition: 'transform 0.3s ease-in-out',
    minHeight: '450px',
  };

  const teamImageStyle = {
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    height: '250px', // Consistent image height
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const teamImageInnerStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover', // Maintain aspect ratio while filling the container
  };

  const teamDetailsStyle = {
    padding: '20px',
    textAlign: 'center',
  };

  const teamNameStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '10px',
  };

  const teamJobTitleStyle = {
    fontSize: '14px',
    color: '#777',
    marginBottom: '15px',
  };

  const readMoreButtonStyle = {
    padding: '8px 16px',
    backgroundColor: '#f7941d',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    textDecoration: 'none',
    display: 'inline-block',
    marginTop: '10px',
  };

  return (
    <section className="no-bottom" aria-label="team">
      <div className="container-fluid">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="row" style={{ paddingBottom: '30px' }}>
            <div className="container">
              <div className="heading" style={{ fontSize: '48px', fontWeight: '700', color: 'rgb(16 16 14)' }}>
                Related <span style={{ color: '#f7941d', fontFamily: 'urbanist , sarif' }}>Programs</span>
              </div>
            </div>

            <div className="col-12 centered">
              <div className="detailcontent text-center p-0"></div>
            </div>

            <div className="col-12 p-0">
              <OwlCarousel
                className="owl-theme"
                loop
                margin={10}
                nav
                responsive={{
                  0: {
                    items: 1,
                  },
                  600: {
                    items: 2,
                  },
                  1000: {
                    items: 3,
                  },
                }}
              >
                {teamMembers.map((member, index) => (
                  <div className="item" key={index}>
                    <div className="team-card" style={teamCardStyle}>
                      <div className="team-image" style={teamImageStyle}>
                        <img
                          src={member.imgSrc}
                          alt={member.name}
                          style={teamImageInnerStyle}
                        />
                      </div>

                      <div className="team-details" style={teamDetailsStyle}>
                        <div className="team-name" style={teamNameStyle}>{member.name}</div>
                        <div className="team-jobtitle" style={teamJobTitleStyle}>{member.jobTitle}</div>
                        <Link to={member.link} style={readMoreButtonStyle}>
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurLeadership;
