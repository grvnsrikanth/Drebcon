import React from 'react';

const Carrersdesigntommorw = () => {
  return (
    <section className="career-path" id="exp-career-path">
      <style>
        {`
          .career-path {
            display: flex;
            flex-direction: column;
          }

          .main-section-wrapper {
            display: flex;
          }

          .left-inner-section {
            flex: 1;
            padding: 20px;
            color: #fff;
            background-size: cover;
            background-position: center;
          }

          .left-inner-section h2 {
            font-size: 2rem;
            margin-bottom: 20px;
          }

          .actions .btncta {
            display: inline-block;
            padding: 10px 20px;
            color: #fff;
            background-color: #0073e6;
            text-decoration: none;
            border-radius: 5px;
          }

          .right-inner-section {
            flex: 1;
            padding: 20px;
          }

          .right-inner-section-wrapper {
            display: flex;
            flex-wrap: wrap;
          }

          .span6 {
            flex: 1;
            display: flex;
            flex-direction: column;
          }

          .card-box {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 10px;
            margin: 10px;
            overflow: hidden;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          }

          .img-container img {
            width: 100%;
            height: auto;
          }

          .card-details {
            padding: 15px;
            text-align: center;
          }

          .card-details h3 {
            font-size: 1.2rem;
            margin-bottom: 10px;
          }

          .normal-cta.white {
            color: #0073e6;
            text-decoration: none;
          }

          .normal-cta.white:hover {
            color: #fff;
          }
        `}
      </style>
      <div className="main-section-wrapper">
        {/* Left Section */}
        <div
          className="left-inner-section"
          style={{
            backgroundImage:
              'url(#',
          }}
        >
          <div className="left-inner-section-inner">
            <h2>Design your Tomorrow in Technology</h2>
            <div className="actions">
              <a
                href="#"
                className="btncta normal-cta"
              >
                Explore Careers Across Geographies and Business Units
              </a>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="right-inner-section">
          <div className="right-inner-section-wrapper">
            <div className="span6">
              {/* Card 1 */}
              <Card
                imgSrc="#"
                title="Innovation on chip with Semiconductors"
                link="#"
              />
              {/* Card 2 */}
              <Card
                imgSrc="#"
                title="Work on cutting-edge Solutions in Geospatial, Aerospace and Defense, Automotive, and Communications industries"
                link="#"
              />
            </div>
            <div className="span6">
              {/* Card 3 */}
              <Card
                imgSrc="#"
                title="Surf the next wave of Embedded Systems with us"
                link="#"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Card Component
const Card = ({ imgSrc, title, link }) => {
  return (
    <div className="card-box">
      <div className="img-container">
        <img src={imgSrc} alt={title} />
      </div>
      <div className="card-details">
        <h3>{title}</h3>
        <a href={link} className="normal-cta white">
          View
        </a>
      </div>
    </div>
  );
};

export default Carrersdesigntommorw;
