


import Tab1Image from "../img/envision/healthcare/health1.jpg";
import Tab2Image from "../img/envision/healthcare/health2.jpg";
import Tab3Image from "../img/envision/healthcare/health3.jpg";
import Tab4Image from "../img/envision/healthcare/healthcarebanner.JPG";
import Tab5Image from "../img/envision/healthcare/cards/healthig5.jpg";

const Healthcarecards = () => {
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
              <p className="img-text">Create a unified compliance framework tailored for healthcare regulations.</p> {/* Position absolute above the image */}
              <img src={Tab1Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">CONTROLS</p>
                <p className="img-description">We design an integrated control framework that ensures seamless compliance with above regulations, guidelines, minimizing regulatory risks and enabling .</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Ri<span style={{color:'#000'}}>sk & Impact </span></h1>
          <div className="img-container">
            <a href="automotivemobility">
              <p className="img-text">Identify vulnerabilities, assess regulatory gaps, and prioritize actions with precision.</p> {/* Position absolute above the image */}
              <img src={Tab2Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">Risk & Impact</p>
                <p className="img-description">Through advanced risk and impact assessments, we uncover gaps in your healthcare operations, from clinical trial compliance to data privacy, enabling targeted interventions that reduce compliance risk.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Go<span style={{color:'#000'}}>vernance</span> </h1>
          <div className="img-container">
            <a href="energy">
              <p className="img-text">Redefine governance with intelligent remediation and dynamic controls."</p> {/* Position absolute above the image */}

              <img src={Tab3Image} alt="Digital Twin" />
              <div className="details">
                <p className="img-title">Governance</p>
                <p className="img-description">We strengthen your governance landscape by addressing deficient controls, implementing robust policies, and creating an integrated risk and controls matrix to future-proof compliance.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>T<span style={{color:'#000'}}>ransformation</span> </h1>
          <div className="img-container">
            <a href="communication">
            <p className="img-text">"Redefine governance with intelligent remediation and dynamic controls."</p> {/* Position absolute above the image */}

              <img src={Tab4Image} alt="Digital Healthcare" />
              <div className="details">
                <p className="img-title">Transformation</p>
                <p className="img-description">We strengthen your governance landscape by addressing deficient controls, implementing robust policies, and creating an integrated risk and controls matrix to future-proof compliance.</p>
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

export default Healthcarecards;



