// import React from 'react';
// import bg1 from '../img/envision/aerospace/tabsimages/[freepicdownloader.com]-generative-ai-military-fighter-jets-patrol-air-launch-missiles-medium.jpg'; // Adjust the path according to your project structure
// import bg2 from '../img/envision/aerospace/tabsimages/animatedaerospace.jpg'; // Adjust the path according to your project structure
// import bg3 from '../img/envision/aerospace/tabsimages/jhkk.jpg'; // Adjust the path according to your project structure
// import { useNavigate } from "react-router-dom";

// import Tab1Image from "../img/envision/healthcare/health1.jpg";
// import Tab2Image from "../img/envision/healthcare/health2.jpg";
// import Tab3Image from "../img/envision/healthcare/health3.jpg";
// import Tab4Image from "../img/envision/healthcare/healthcarebanner.JPG";
// import Tab5Image from "../img/envision/healthcare/cards/healthig5.jpg";

// const Bankinghoveredcards = () => {
//     const navigate = useNavigate();
//     return (
//         <div style={{ marginTop: '90px' }}>
//            <h1 style={{ textAlign: "center" }}>
//                 <span style={{ color: 'rgb(254 153 0)' }}>
//                     Crigot framework
//                 </span> Offering
//             </h1>

//             {/* First Row */}
//             <div className="two-side-cards-container">
//                 <div className="card" style={{ position: 'relative' }}>
//                     <h2 style={{ color: "rgb(254 153 0)", fontWeight: 'bold', fontSize: '23px' }}>Establishing Overarching Controls - "Banking resilience begins with a strong foundation."</h2>
//                     <div className="card-image">
//                         <img src={Tab1Image} alt="Image 2" />
//                     </div>
//                     <div className="card-hover-content">
//                         <p> Mandatory for banks and financial institutions, we build a unified control framework aligned with RBI, SEBI, IRDAI, UIDAI, NABARD, and DPDP regulations, ensuring seamless compliance, financial integrity, and cybersecurity resilience.</p>
                      


//                     </div>

//                     {/* Arrow icon positioned at the right with inline redirection */}

//                 </div>
//                 <div className="card" style={{ position: 'relative' }}>
//                     <h2 style={{ color: "rgb(254 153 0)", fontWeight: 'bold', fontSize: '23px' }}>"Risk & Impact Assessment - "Transforming risk into opportunity through precision analytics."</h2>
//                     <div className="card-image">
//                         <img src={Tab2Image} alt="Image 2" />
//                     </div>
//                     <div className="card-hover-content">
//                         <p> We conduct rigorous risk and impact assessments, identifying vulnerabilities in IT security, financial governance, and regulatory controls to mitigate compliance gaps under SWIFT CSCF, SEBI Cyber Resilience, and Information Systems Audit mandates.</p>
                       


//                     </div>

//                     {/* Arrow icon positioned at the right with inline redirection */}

//                 </div>

//                 <div className="card">
//                     <h2 style={{ color: "rgb(254 153 0)", fontWeight: 'bold', fontSize: '23px' }}>"Governance & Remediation "From compliance to excellence strengthening financial governance."</h2>
//                     <div className="card-image">
//                         <img src={Tab3Image} alt="Image 2" />
//                     </div>
//                     <div className="card-hover-content">
//                         <p>We remediate deficient controls, fortify cyber defenses, and establish regulatory risk matrices, ensuring robust governance for KYC/AML, UIDAI AUA/KUA, RBI fraud reporting, and VSCC vendor compliance.</p>

                      

//                     </div>
//                 </div>

//                 <div className="card">
//                     <h2 style={{ color: "rgb(254 153 0)", fontWeight: 'bold', fontSize: '23px' }}>"Transformation - "Future-proofing financial institutions with intelligent compliance."</h2>
//                     <div className="card-image">
//                         <img src={Tab4Image} alt="Image 3" />
//                     </div>
//                     <div className="card-hover-content">
//                         <p>We embed AI-driven risk intelligence, automated regulatory tracking, and next-gen security frameworks, enabling banks to achieve continuous compliance while driving innovation in a highly regulated, data-sensitive financial ecosystem.</p>
                       


//                     </div>
//                 </div>
//             </div>

//             {/* Additional Styles */}
//             <style jsx>{`
//                 .two-side-cards-container {
//                     display: flex;
//                     justify-content: center;
//                     align-items: center;
//                     gap: 50px;
//                     padding: 20px;
//                     flex-wrap: wrap;
//                 }

//                 .card {
//                     position: relative;
//                     width: 303px;
//                     height: 350px;
//                     text-align: center;
//                     background-color: #f0f0f0; /* Light background color */
//                     border-radius: 8px;
//                     overflow: hidden; /* Ensures content is contained within the card */
//                     transition: transform 0.3s ease, box-shadow 0.3s ease;
//                     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Initial box-shadow */
//                 }

//                 .card:hover {
//                     transform: scale(1.05); /* Slightly scale the card on hover */
//                     box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4); /* Increase box-shadow on hover */
//                 }

//                .card h2 {
//     position: absolute;
//     left: 50%;
//     transform: translateX(-50%);
//     font-size: 20px;
//     color: white; /* Change text color to white for better contrast */
//     background: rgb(31 29 29 / 60%); /* Black with 60% opacity */
//     padding: 86px 15px;
//     border-radius: 5px;
//     text-align: center;
//     z-index: 1; /* Ensures title is above the image */
//     transition: transform 0.3s ease, top 0.3s ease;
//     width: 100%;
//     height: 100%;
// }

// .card-hover-content {
//     position: absolute;
//     top: 50%;
//     left: 50%;
//     transform: translate(-50%, -50%);
//     visibility: hidden;
//     opacity: 0;
//     text-align: center;
//     color: white;
//     background: rgba(0, 0, 0, 0.7); /* Dark overlay for better visibility */
//     padding: 15px;
//     border-radius: 8px;
//     width: 90%;
//     transition: visibility 0s, opacity 0.3s linear;
// }

// .card:hover .card-hover-content {
//     visibility: visible;
//     opacity: 1;
// }


//                 .card:hover h2 {
//                     transform: translateX(-50%) translateY(-100%); /* Move title to top on hover */
//                     bottom: auto; /* Remove bottom positioning */
//                     top: 0px; /* Position title at the top */
//                 }

//                 .card-image img {
//                     width: 100%;
//                     height: 100%;
//                     object-fit: cover;
//                     border-radius: 8px;
//                 }

             

//                 .card-hover-content p {
//                     font-size: 16px;
//                     font-weight: bold;
//                     padding: 10px;
//                     border-radius: 8px;
//                 }
//             `}</style>
//         </div>
//     );
// };

// export default Bankinghoveredcards;










import React from 'react';



import Tab1Image from "../img/envision/healthcare/health1.jpg";
import Tab2Image from "../img/envision/healthcare/health2.jpg";
import Tab3Image from "../img/envision/healthcare/health3.jpg";
import Tab4Image from "../img/envision/healthcare/healthcarebanner.JPG";
import Tab5Image from "../img/envision/healthcare/cards/healthig5.jpg";

const Bankinghoveredcards = () => {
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
              <p className="img-text">Establishing Overarching Controls - "Banking resilience begins with a strong foundation.</p> {/* Position absolute above the image */}
              <img src={Tab1Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">CONTROLS</p>
                <p className="img-description">Mandatory for banks and financial institutions, we build a unified control framework aligned with RBI, SEBI, IRDAI, UIDAI, NABARD, and DPDP regulations, ensuring seamless compliance, financial integrity, and cybersecurity resilience.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Ri<span style={{color:'#000'}}>sk & Impact </span></h1>
          <div className="img-container">
            <a href="automotivemobility">
              <p className="img-text">Risk & Impact Assessment - "Transforming risk into opportunity through precision analytics.</p> {/* Position absolute above the image */}
              <img src={Tab2Image} alt="IT Risk & Governance" />
              <div className="details">
                <p className="img-title">Risk & Impact</p>
                <p className="img-description">We conduct rigorous risk and impact assessments, identifying vulnerabilities in IT security, financial governance, and regulatory controls to mitigate compliance gaps under SWIFT CSCF, SEBI Cyber Resilience, and Information Systems Audit mandates.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>Go<span style={{color:'#000'}}>vernance</span> </h1>
          <div className="img-container">
            <a href="energy">
              <p className="img-text">"Governance & Remediation - "From compliance to excellence—strengthening financial governance."</p> {/* Position absolute above the image */}

              <img src={Tab3Image} alt="Digital Twin" />
              <div className="details">
                <p className="img-title">Governance</p>
                <p className="img-description">We remediate deficient controls, fortify cyber defenses, and establish regulatory risk matrices, ensuring robust governance for KYC/AML, UIDAI AUA/KUA, RBI fraud reporting, and VSCC vendor compliance.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="gallery-col">
          <h1 style={{color:"rgb(254 153 0)"}}>T<span style={{color:'#000'}}>ransformation</span> </h1>
          <div className="img-container">
            <a href="communication">
            <p className="img-text">Transformation - "Future-proofing financial institutions with intelligent compliance."</p> {/* Position absolute above the image */}

              <img src={Tab4Image} alt="Digital Healthcare" />
              <div className="details">
                <p className="img-title">Transformation</p>
                <p className="img-description">We embed AI-driven risk intelligence, automated regulatory tracking, and next-gen security frameworks, enabling banks to achieve continuous compliance while driving innovation in a highly regulated, data-sensitive financial ecosystem. </p>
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

export default Bankinghoveredcards;



