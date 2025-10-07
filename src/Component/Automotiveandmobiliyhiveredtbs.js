




import React from 'react';



import Tab1Image from "../img/envision/automotivemobility/auto3.jpg";
import Tab2Image from "../img/envision/automobilitytab/shutterstock_2191845069.jpg";
import Tab3Image from "../img/envision/automobilitytab/automobility3.JPG";
import Tab4Image from "../img/envision/automobilitytab/shutterstock_2219825323.jpg";

const Automotiveandmobiliyhiveredtbs = () => {
    return (
       
       <div id="hs_cos_wrapper_widget_57513681039" style={{ width: '100%' }}>
  <style>
    {`
      .img-gallery-section {
        padding: 20px;
      }

      .gallery-col {
        padding: 10px;
        display: inline-block; /* Ensures items stay in a row */
        width: 23%; /* Adjust the width to fit more items in the row */
        box-sizing: border-box; /* Makes sure padding and margin are included in the width */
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
        height: 350px;
        display: block;
        transition: transform 0.3s ease-in-out;
      }

      .img-container:hover img {
        transform: scale(1.1);
      }

      .details {
        position: absolute;
        bottom: -100%;
        left: 0;
        width: 100%;
        padding: 15px;
        background: #fe9900;
        text-align: center;
        transition: bottom 0.3s ease-in-out;
      }

      .img-container:hover .details {
        bottom: 0;
      }

      .img-title {
        font-size: 18px;
        font-weight: bold;
        color: #000;
      }

      .img-description {
        font-size: 14px;
        color: #000;
      }

      h1 {
        text-align: center;
        color: rgb(254 153 0);
      }

      /* Style for the paragraph above the image */
      .img-container .img-text {
        position: absolute;
        top: 0; /* Position it at the top of the container */
        left: 0;
        width: 100%;
        padding: 10px;
        
        color: #fff; /* Text color */
        text-align: center;
        font-size: 16px; /* Adjust size as needed */
        z-index: 10;
        opacity:2.1;
        height: 100%;
      }
    `}
  </style>

  <section className="img-gallery-section">
    <div className="container-fluid" style={{ maxWidth: '90%' }}>
      <div className="row" style={{ marginLeft: '272px', width: '800px' }}>
        <div className="col-12">
          <h1 style={{ color: 'rgb(254 153 0)' }}>
          
              CRIGOT framework
              <span style={{ color: '#000', marginLeft:"10px" }}>
           Offering  </span> 
          </h1>
        </div>
      </div>

      <div className="row" style={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Each div here represents one image and title pair */}
        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>C<span style={{color:"#000"}}>ontrols </span></h1>
          <div className="img-container">
            <a href="aerospace">
              <p className="img-text">Establishing Overarching Controls - "Building a secure foundation for aerospace excellence."</p> {/* Position absolute above the image */}
              <img src={Tab1Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">CONTROLS</p>
                <p className="img-description">We design a comprehensive control framework that aligns with global aerospace regulations such as ITAR, CMMC, and ICAO cybersecurity guidelines, ensuring robust protection for SCADA, ICS, and avionics systems while securing critical data and operations.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Ri<span style={{color:'#000'}}>sk & Impact </span></h1>
          <div className="img-container">
            <a href="automotivemobility">
              <p className="img-text">Risk & Impact Assessment "Transforming vulnerabilities into opportunities for operational security.</p> {/* Position absolute above the image */}
              <img src={Tab2Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">Risk & Impact</p>
                <p className="img-description">Through in-depth risk and impact assessments, we identify weaknesses in IT and OT environments, evaluate compliance gaps, and prioritize risks that could compromise safety, security, and operational integrity in the manufacturing lifecycle.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Go<span style={{color:'#000'}}>vernance</span> </h1>
          <div className="img-container">
            <a href="energy">
              <p className="img-text">Governance & Remediation - "From compliance gaps to governance leadership</p> {/* Position absolute above the image */}

              <img src={Tab3Image} alt="Digital Twin" />
              <div className="details">
                <p className="img-title">Governance</p>
                <p className="img-description">We remediate deficient controls, implement custom policies, and develop risk-control matrices, ensuring robust governance over critical systems such as SCADA, ICS, and IIoT while strengthening alignment with global regulatory requirements.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>T<span style={{color:'#000'}}>ransformation</span> </h1>
          <div className="img-container">
            <a href="communication">
            <p className="img-text">Transformation - "Pioneering the future of secure, resilient manufacturing ecosystems"</p> {/* Position absolute above the image */}

              <img src={Tab4Image} alt="Digital Healthcare" />
              <div className="details">
                <p className="img-title">Transformation</p>
                <p className="img-description">We enable long-term transformation by embedding AI-powered risk intelligence, real-time OT monitoring, and advanced cybersecurity frameworks, empowering manufacturers to thrive in an interconnected, data-driven, and highly regulated global </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

      
    );
};

export default Automotiveandmobiliyhiveredtbs;


