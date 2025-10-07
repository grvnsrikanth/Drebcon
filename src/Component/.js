



import React from 'react';
import imagePath from '../img/envision/homeservices/DIGITAL TWIN_1.jpg';  // Import the image
import imagePath1 from '../img/envision/homeservices/IT RISK & GOVERNANCE-2.jpg';  // Import the image
import imagePath2 from '../img/envision/homeservices/cleanenergy.jpg';  // Import the image
import imagePath3 from '../img/envision/homeservices/inteligentmobility.jpg';  // Import the image
import imagePath4 from '../img/envision/homeservices/digitalhealthcare.jpg';  // Import the image
import imagePath5 from '../img/envision/homeservices/urbanisation.jpg';  // Import the image

const ImageGallery = () => {
  return (
    <div id="hs_cos_wrapper_widget_57513681039" style={{ width: '100%' }}>
      <style>
        {`
          .img-gallery-section {
            padding: 20px;
          }

          .container {
            max-width: 1170px;
            margin: 0 auto;
          }

          .top-row {
            margin-bottom: 20px;
          }

          .gallery-col {
            margin-bottom: 20px;
          }

          .img-container {
            position: relative;
            overflow: hidden;
            border: 1px solid #ddd;
            border-radius: 5px;
            margin-bottom: 20px;
          }

          .img-container img {
            width: 100%;
            height: 408px;
            display: block;
            transition: transform 0.3s ease-in-out;
          }

          .img-container:hover img {
            transform: scale(1.1); /* Optional: add a zoom effect on hover */
          }

          .details {
            position: absolute;
            bottom: -100%;
            left: 0;
            width: 100%;
            padding: 15px;
            background: #0f809b;
            text-align: center;
            transition: bottom 0.3s ease-in-out;
          }

          .img-container:hover .details {
            bottom: 0;
          }

          .img-title {
            font-size: 18px;
            font-weight: bold;
            margin: 0;
            color:#edcf39;
          }

          .img-description {
            font-size: 14px;
            color: #fff;
          }

          .follow-cta-btn {
            text-align: center;
            margin-top: 20px;
            cursor: pointer;
          }

          .follow-cta-btn span {
            display: inline-block;
            padding: 10px 20px;
            background-color: #009ca6;
            color: #fff;
            font-weight: bold;
            border-radius: 5px;
          }
        `}
      </style>

      <section className="img-gallery-section">
        <div className="container">
          <div className="row top-row">
            <div className="col-xs-12 col-sm-7 col-md-6 col-lg-6">
              <h1>
                <span style={{ color: 'rgb(254 153 0)' }}>Delivering Intelligent Engineering Solutions</span>
                <br /> For a Digital, Autonomous, and Sustainable Future
              </h1>
            </div>
          </div>

          <div className="img-gallery-wrapper">
            <div className="row">
              {/* First Row with Four Cards */}
              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="Digitaltwin">
                    <img className="img-fluid w-100" src={imagePath} alt="AdobeStock_912848040" />
                    <div className="details">
                      <p className="img-title">DIGITAL TWINS</p>
                      <p className="img-description">Making it Digital, Connected, Sustainable...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="inteligentriskpage">
                    <img className="img-fluid w-100" src={imagePath3} alt="AdobeStock_760570897" />
                    <div className="details">
                      <p className="img-title">INTELLIGENT MOBILITY</p>
                      <p className="img-description">Breaking barriers with Micro-mobility...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="itrickpage">
                    <img className="img-fluid w-100" src={imagePath1} alt="AdobeStock_562833088" />
                    <div className="details">
                      <p className="img-title">IT RISK & GOVERNANCE</p>
                      <p className="img-description">Augmented Virtuality experiences...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="healthcare">
                    <img className="img-fluid w-100" src={imagePath2} alt="Digital Healthcare - 1" />
                    <div className="details">
                      <p className="img-title">DIGITAL HEALTHCARE</p>
                      <p className="img-description">Precise and Mobile Medicine...</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Second Row with Four Cards */}
            <div className="row">
              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="energy">
                    <img className="img-fluid w-100" src={imagePath2} alt="Clean Energy" />
                    <div className="details">
                      <p className="img-title">CLEAN ENERGY</p>
                      <p className="img-description">Decarbonization, Decentralized...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="ubstrationpage">
                    <img className="img-fluid w-100" src={imagePath5} alt="AdobeStock_469420568" />
                    <div className="details">
                      <p className="img-title">URBANISATION</p>
                      <p className="img-description">Mega Cities and industrial Corridors...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="newPage1">
                    <img className="img-fluid w-100" src={imagePath1} alt="New Image 1" />
                    <div className="details">
                      <p className="img-title">NEW CARD 1</p>
                      <p className="img-description">Description for the new card...</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-md-3 gallery-col">
                <div className="img-container mb-4">
                  <a href="newPage2">
                    <img className="img-fluid w-100" src={imagePath2} alt="New Image 2" />
                    <div className="details">
                      <p className="img-title">NEW CARD 2</p>
                      <p className="img-description">Description for the second new card...</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>



          {/* <div className="follow-cta-btn">
            <span>Learn More</span>
          </div> */}
        </div>
      </section>
    </div>
  );
};

export default ImageGallery;
