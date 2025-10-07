import React, { useState, useEffect } from 'react';
import lightHouseImage from "../img/envision/valuefirst/cards/V1.png";

const Homewhatwedomobile = () => {
  // State for counters
  const [customers, setCustomers] = useState(0);
  const [countries, setCountries] = useState(0);
  const [associates, setAssociates] = useState(0);
  const [projects, setProjects] = useState(0); // New state for Projects
  const [branches, setBranches] = useState(0); // New state for Branches

  // Effect to simulate counter increment
  useEffect(() => {
    const customerInterval = setInterval(() => {
      if (customers < 25) setCustomers(prev => prev + 1);
    }, 100);

    const countryInterval = setInterval(() => {
      if (countries < 200) setCountries(prev => prev + 100);
    }, 100);

    const associateInterval = setInterval(() => {
      if (associates < 5000) setAssociates(prev => prev + 100);
    }, 100);

    const projectInterval = setInterval(() => {
      if (projects < 10) {
        setProjects(10); // Directly set the value to 100000
        clearInterval(projectInterval); // Stop the interval
      }
    }, 100);

    const branchInterval = setInterval(() => {
      if (branches < 15) setBranches(prev => prev + 1); // Add a condition for branches
    }, 100);

    return () => {
      clearInterval(customerInterval);
      clearInterval(countryInterval);
      clearInterval(associateInterval);
      clearInterval(projectInterval); // Clear the project interval
      clearInterval(branchInterval); // Clear the branch interval
    };
  }, [customers, countries, associates, projects, branches]);  // Include new state dependencies

  return (
    <section className="about-us datawhatwedo">
      <div className="container">
        <div className="row">
          <div className="cyient-sec">
            <div className="col-lg-5 col-md-5">
              <div className="cyient-office-img">
                <div className="cyient-img">
                  <img
                    className="ls-is-cached lazyloaded"
                    alt="Cyient Home Page Web Banners"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto' }}
                    src={lightHouseImage}
                  />
                </div>
                {/* Counter card positioned above the image */}
                <div className="counter-card">
                  <div className="number-card">
                    <i className="fas fa-users" style={{ fontSize: '25px', color: '#fe9900' }}></i>
                    <span>{customers}+</span>
                    <p>Years of Avg Experience</p>
                  </div>
                  <div className="number-card">
                    <i className="fas fa-globe" style={{ fontSize: '25px', color: '#fe9900' }}></i>
                    <span>{countries}+</span>
                    <p>Global clients working experience</p>
                  </div>

                  <div className="number-card">
                    <i className="fas fa-project-diagram" style={{ fontSize: '25px', color: '#fe9900' }}></i>
                    <span>{projects}+</span>
                    <p>Countries Global Expansion</p>
                  </div>

                  <div className="number-card">
                    <i className="fas fa-users-cog" style={{ fontSize: '25px', color: '#fe9900' }}></i>
                    <span>{associates}+</span>
                    <p>Historic Projects</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7 col-md-7">
              <div className="about-sec">
                <div className="about-us-details">
                  <div className="about-head">
                    <h4><span style={{ color: 'rgb(254 153 0)' }}> We Are  </span>  Growing</h4>
                    <p style={{ fontSize: '17px', textAlign: 'justify' }}>At DREBCON, we address the critical gaps in cybersecurity and governance that leave organizations vulnerable to failure. With 99% of cyberattacks stemming from inadequate controls and poor governance crippling enterprises, we take a proactive approach. Our process begins with thoroughly validating and remediating controls against industry-specific standards and compliances, creating a foolproof security radar.</p>
                    <p style={{ fontSize: '17px', marginTop: '10px', textAlign: 'justify' }}>
                      We establish robust governance frameworks aligned with business objectives, driving the design and delivery of AI-enabled IT and OT transformations. Spanning diverse industries, we inspect, design, and implement resilient systems that pave the way for a digital, autonomous, and sustainable future.
                    </p>
                    <p style={{ fontSize: '17px', marginTop: '10px', textAlign: 'justify' }}>
                      Our unwavering commitment empowers customers with regulatory-compliant, globally competitive, cost-effective, and environmentally sustainable business solutions tailored to contemporary market demands. Backed by deep domain expertise across multiple sectors, we deliver excellence and adaptability in an ever-evolving landscape.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-us {
          padding: 0px 0;
        }

        .container {
          width: 100%;
          margin: 0 auto;
          padding: 0 15px;
        }

        .cyient-sec {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          position: relative;
          flex-wrap: wrap;
        }

        .cyient-office-img {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .cyient-img img {
          height: auto;
          max-width: 100%;
          border-radius: 10px;
        }

        .counter-card {
          position: absolute;
          top: 60%;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          justify-content: space-around;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 600px;
          z-index: 2;
          flex-wrap: wrap;
          gap: 10px;
        }

        .number-card {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          text-align: center;
          width: 120px;
        }

        .number-card span {
          font-size: 32px;
          font-weight: bold;
          display: block;
          color: #000;
        }

        .number-card p {
          font-size: 14px;
          color: #777;
          margin-top: 5px;
        }

        .about-sec {
          padding: 20px;
          background-color: #ffffff;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .about-us-details {
          margin-bottom: 20px;
        }

        .about-head h4 {
          font-size: 34px;
          color: #333;
          margin-bottom: 10px;
          text-align: center;
        }

        .about-head p {
          font-size: 16px;
          color: #555;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .cyient-sec {
            flex-direction: column;
            align-items: center;
          }

          .cyient-office-img {
            order: 2;
          }

          .counter-card {
            top: 80%;
            width: 100%;
            justify-content: space-between;
          }

          .number-card {
            width: 100px;
          }

          .about-sec {
            padding: 15px;
          }

          .about-head h4 {
            font-size: 28px;
          }

          .about-head p {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .number-card span {
            font-size: 24px;
          }

          .number-card p {
            font-size: 12px;
          }

          .about-head h4 {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
};

export default Homewhatwedomobile;
