import React from 'react';
import managingImage from '../img/envision/carrers/lead/carersimge1lead.jpg';
import careerProgressionImage from '../img/envision/carrers/lead/carersimge2lead.jpg';

const CarrersLearnandLead = () => {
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
.learn-box::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5); /* Default overlay effect */
    transition: opacity 0.3s ease;
    opacity: 0;
    z-index: 1;
}
          .learn-box-card:hover {
            transform: translateY(-10px);
          }

          .learn-box {
            position: relative;
            background-size: cover;
            background-position: center;
            padding: 60px 20px;
            color: #fff;
            text-align: center;
            height: 100%;
          }

          .learn-box h4 {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 20px;
            text-transform: uppercase;
          }

          .learn-box p {
            opacity: 0;
            transform: translateY(10px);
            transition: opacity 0.3s ease, transform 0.3s ease;
          }

          .learn-box:hover p {
            opacity: 1;
            transform: translateY(0);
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
                    <div className="row align-items-center">
                        {/* Left Side Content */}
                        <div className="col-lg-5 col-md-12">
                            <div className="learn-details">
                                <h2 className="learn-details-h2">Learn &amp; Lead</h2>
                                <p className="learn-details-p">
                                    Leveraging a combination of on-the-job learning and holistic training programs, we encourage our associates to upskill and grow their scope of work, creating superior value for themselves and us. We succeed when you grow, is a core tenet at Envision.
                                </p>
                            </div>
                        </div>

                        {/* Right Side Image Cards */}
                        <div className="col-lg-7 col-md-12">
                            <div className="learn-box-card-main">
                                <div className="learn-box-card">
                                    <div
                                        className="learn-box"
                                        style={{
                                            backgroundImage: `url(${managingImage})`,
                                        }}
                                    >
                                        <h4 className="learn-box-h4">Managing-@-Envision</h4>
                                        <p className="learn-box-p">
                                            Enabling managers with the skills to manage themselves and their teams to deliver business value.
                                        </p>
                                    </div>
                                </div>

                                <div className="learn-box-card">
                                    <div
                                        className="learn-box"
                                        style={{
                                            backgroundImage: `url(${careerProgressionImage})`,
                                        }}
                                    >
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

export default CarrersLearnandLead;
