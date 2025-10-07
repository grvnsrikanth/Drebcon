import React from 'react';
import managingImage from '../img/envision/carrers/lead/carersimge1lead.jpg';
import careerProgressionImage from '../img/envision/carrers/lead/carersimge2lead.jpg';
import Tab1Image from "../img/envision/healthcare/cards/healthig1.jpg";
import Tab2Image from "../img/envision/healthcare/cards/healthig2.jpg";
import Tab3Image from "../img/envision/healthcare/cards/healthig3.jpg";
import Tab4Image from "../img/envision/healthcare/cards/healthig4.jpg";
import Tab5Image from "../img/envision/healthcare/cards/healthig5.jpg";

const Helathcareimgehover = () => {
    return (
        <>
            <style>
                {`
          .learn-and-lead {
            padding: 60px 0;
          }

          .learn-details {
            margin-bottom: 40px;
          }

          .learn-details-h2 {
            font-size: 2.5rem;
            color: #330867;
            margin-bottom: 20px;
          }

          .learn-details-p {
            font-size: 1.1rem;
            color: #555;
            text-align: justify;
          }

          .learn-box-card-main {
            display: flex;
            flex-wrap: nowrap;
            gap: 20px;
          }

          .learn-box-card {
            flex: 1;
            background-color: #fff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
          }

         .learn-box {
  position: relative;
  background-size: cover;
  background-position: center;
  padding: 60px 20px;
  color: #fff;
  text-align: center;
  height: 350px;
  opacity: 2.1;
  transition: background-color 0.3s ease; /* Add transition for background color */
}

.learn-box:hover {
  background-color: rgba(255, 69, 0, 0.6); /* Change to the desired hover color */
}

/* Ensuring the hover effect applies to the entire area */
.learn-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(32, 31, 31, 0.5); /* Semi-transparent overlay */
  transition: background 0.3s ease;
  z-index: 1;
}

.learn-box:hover::before {
  background: rgba(32, 31, 31, 0.3); /* Lighter overlay on hover */
}

.learn-box h4 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  text-transform: uppercase;
  z-index: 2;
}

.learn-box p {
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.3s ease;
  z-index: 2;
}

.learn-box:hover p {
  opacity: 1;
  transform: translateY(0);
}


          /* Hover effect to change background color */
          .learn-box:hover {
            background-color: rgba(255, 69, 0, 0.6); /* Change to the desired hover color */
          }

          .learn-box-card:hover {
            transform: translateY(-10px);
          }

          @media screen and (max-width: 992px) {
            .learn-box-card-main {
              flex-wrap: wrap;
            }

            .learn-box-card {
              flex: 1 1 100%;
            }
          }
        `}
            </style>

            <section className="learn-and-lead">
                <div className="container">
                    <h1 style={{ justifyContent: 'center', color: 'rgb(254 153 0)', textAlign: 'center', marginBottom: "50px" }}>
                        Crigot framework <span style={{ color: '#000' }}>Offering</span>
                    </h1>
                    <div className="row align-items-center">
                        <div className="col-lg-12 col-md-12">
                            <div className="learn-box-card-main">
                                <div className="learn-box-card">
                                    <div className="learn-box" style={{ backgroundImage: `url(${Tab1Image})` }}>
                                        <h4 className="learn-box-h4">Managing-@-Envision</h4>
                                        <p className="learn-box-p">
                                            Enabling managers with the skills to manage themselves and their teams to deliver business value.
                                        </p>
                                    </div>
                                </div>
                                <div className="learn-box-card">
                                    <div className="learn-box" style={{ backgroundImage: `url(${Tab2Image})` }}>
                                        <h4 className="learn-box-h4">Managing-@-Envision</h4>
                                        <p className="learn-box-p">
                                            Enabling managers with the skills to manage themselves and their teams to deliver business value.
                                        </p>
                                    </div>
                                </div>
                                <div className="learn-box-card">
                                    <div className="learn-box" style={{ backgroundImage: `url(${Tab3Image})` }}>
                                        <h4 className="learn-box-h4">Managing-@-Envision</h4>
                                        <p className="learn-box-p">
                                            Enabling managers with the skills to manage themselves and their teams to deliver business value.
                                        </p>
                                    </div>
                                </div>

                                <div className="learn-box-card">
                                    <div className="learn-box" style={{ backgroundImage: `url(${Tab4Image})` }}>
                                        <h4 className="learn-box-h4">
                                            Career and Competency
                                        </h4>
                                        <p className="learn-box-p">
                                            Advanced technical skills training programs for upskilling and cross-skilling enable career transitions and encourage innovation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Helathcareimgehover;
