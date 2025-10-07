import React, { useRef } from 'react';
import { FaLinkedin, FaInstagram, FaFacebook, FaTwitter, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Import images directly
import avatar1 from '../img/envision/carrers/voicimges/img222.png';
import avatar2 from '../img/envision/carrers/voicimges/imgg22.png';
import avatar3 from '../img/envision/carrers/voicimges/employee3.JPG';

const Testimonialcards = () => {
  const containerRef = useRef(null);

  // Function to scroll left
  const scrollLeft = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const firstChild = container.firstElementChild;
      const cardWidth = firstChild.offsetWidth + 20; // Adjust the width based on the margin

      container.scrollBy({
        left: -cardWidth, // Change this value to control scroll distance
        behavior: 'smooth',
      });

      // Check if we've reached the end and reset the scroll position to create infinite effect
      if (container.scrollLeft === 0) {
        setTimeout(() => {
          container.scrollTo({
            left: container.scrollWidth - cardWidth * 3, // Scroll to last card
            behavior: 'smooth',
          });
        }, 300); // Delay before jumping to the end of the list
      }
    }
  };

  // Function to scroll right
  const scrollRight = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const cardWidth = container.firstElementChild.offsetWidth + 20; // Adjust the width based on the margin

      container.scrollBy({
        left: cardWidth, // Change this value to control scroll distance
        behavior: 'smooth',
      });

      // Check if we've reached the end and reset the scroll position to create infinite effect
      if (container.scrollLeft + container.offsetWidth >= container.scrollWidth) {
        setTimeout(() => {
          container.scrollTo({
            left: 0, // Jump to the first card
            behavior: 'smooth',
          });
        }, 300); // Delay before jumping to the start of the list
      }
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>
        We are a Progressive <span style={{ color: 'rgb(15 128 157)' }}>Place To Work</span>
      </h1>

      <div className="testimonial-container" ref={containerRef}>
        {/* Testimonial Cards */}
        {[avatar1, avatar2, avatar3].map((avatar, index) => (
          <div className="testimonial" key={index}>
            <figure>
              <img src={avatar} alt={`Avatar ${index + 1}`} />
            </figure>
            <div id="main-testimonial">
              <div><span className="test-name">Employee {index + 1}</span></div>
              <div><span className="test-position">Position {index + 1}</span></div>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <div className="social-icons">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              </div>
            </div>
          </div>
        ))}

        {/* Repeat Cards for Infinite Scroll */}
        {[avatar1, avatar2, avatar3].map((avatar, index) => (
          <div className="testimonial" key={index + 3}>
            <figure>
              <img src={avatar} alt={`Avatar ${index + 1}`} />
            </figure>
            <div id="main-testimonial">
              <div><span className="test-name">Employee {index + 1}</span></div>
              <div><span className="test-position">Position {index + 1}</span></div>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <div className="social-icons">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrow Buttons */}
      <div className="scroll-buttons">
        <button onClick={scrollLeft} className="arrow-button"><FaChevronLeft /></button>
        <button onClick={scrollRight} className="arrow-button"><FaChevronRight /></button>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Commissioner:wght@400;600&family=Roboto:wght@300&display=swap');

        .testimonial {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          background-color: #fff;
          line-height: 2;
          border-radius: 5px;
          margin: 0.5rem;
          box-shadow: 0 0 5px -2px hsla(0, 0%, 0%, 0.1);
          color: rgba(22, 22, 22, 1.0);
          border: 2px solid #0a839e;
          background-color: #f9f9f9;
          max-width: 400px;
        }

        .testimonial figure {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          margin-top: -60px;
          position: relative;
        }

        .testimonial figure:before {
          content: "";
          border-radius: inherit;
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          transform: translate(-50%, -50%);
          border: 3px solid #0c829a;
          box-shadow: 0 1px hsla(0, 0%, 0%, 0.1);
        }

        .testimonial figure img {
          border-radius: inherit;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .testimonial #main-testimonial {
          text-align: center;
          margin: 0 10% 20px 10%;
        }

        .testimonial #main-testimonial p {
          margin: 15px 0 3rem;
          position: relative;
          z-index: 5;
        }

        .testimonial-container {
          display: flex;
          flex-wrap: nowrap;
          justify-content: flex-start;
          gap: 20px;
          overflow-x: hidden;
          padding: 53px 0;
          margin-top: 30px;
          width: 1287px; /* Adjust width to show only 3 cards */
        }

        .testimonial-container > .testimonial {
          flex: 0 0 33%; /* Show 3 cards at a time */
        }

        .scroll-buttons {
          display: flex;
          justify-content: center;
          margin-top: -10px;
          margin-bottom: 30px;
        }

        .arrow-button {
          background-color: #0a839e;
          color: white;
          border: none;
          padding: 10px;
          font-size: 24px;
          cursor: pointer;
          margin: 0 15px;
          border-radius: 50%;
        }

        .arrow-button:hover {
          background-color: #0077b5;
        }

        .social-icons {
          margin-top: 10px;
        }

        .social-icons a {
          margin: 0 10px;
          font-size: 20px;
          color: #0a839e;
          transition: color 0.3s;
        }

        .social-icons a:hover {
          color: #000;
        }
      `}</style>
    </div>
  );
};

export default Testimonialcards;
