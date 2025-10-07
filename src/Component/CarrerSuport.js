import React, { useState } from 'react';


const VideoPage = () => {
  const [showPopup, setShowPopup] = useState(false);

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const mainVideoCardStyle = {
    backgroundColor: '#007bff',
    color: '#fff',
    textAlign: 'center',
    padding: '20px',
    borderRadius: '3px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    minHeight: '300px',
  };

  const buttonStyle = {
    backgroundColor: '#fff',
    color: '#007bff',
    fontWeight: 'bold',
    marginTop: '20px',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  const smallVideoCardStyle = {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const thumbnailStyle = {
    width: '100px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '5px',
    marginRight: '15px',
  };

  const responsiveColumnStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  const popupStyle = {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.25)',
    zIndex: 1000,
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  };

  const handleDownloadClick = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="container mt-5" style={containerStyle}>
      <h1 className="text-left mb-5">Career Support</h1>

      <div className="row">
        {/* First Column with Main Video Card */}
        <div className="col-md-6">
          <div style={mainVideoCardStyle}>
            <h3 style={{ textAlign: 'left' }}>International Institute Of Automate</h3>
            <br />
            <p style={{ textAlign: 'left' }}>
              The IIA Career Assist Program is a unique offering designed to empower professionals and students in their journey toward career success. In collaboration with leading industry platforms and experts, the program provides comprehensive support to certified learners, helping them secure their dream roles in the automation and engineering domains.
              <br />
              <br />
              With personalized guidance, job-ready training, and access to a vast network of opportunities, the Career Assist Program bridges the gap between learning and achieving professional goals.
            </p>
            <br /> <br /> <br />
            <button style={buttonStyle} onClick={handleDownloadClick}>
              Download Brochure
            </button>
          </div>
        </div>

        {/* Second Column with 3 Different Containers */}
        <div className="col-md-6" style={responsiveColumnStyle}>
          <div style={smallVideoCardStyle}>
            <img src="images/background/carrer.avif" alt="Career 1" style={thumbnailStyle} />
            <p style={{ margin: 0 }}>IIA Jobs Pro-membership of 6 Months for free.</p>
          </div>
          <div style={smallVideoCardStyle}>
            <img src="images/background/carrer1.avif" alt="Career 2" style={thumbnailStyle} />
            <p style={{ margin: 0 }}>
              Comprehensive support to develop an impactful and job-winning resume.
            </p>
          </div>
          <div style={smallVideoCardStyle}>
            <img src="images/background/carrer2.avif" alt="Career 3" style={thumbnailStyle} />
            <p style={{ margin: 0 }}>Spotlight on IIA Jobs for highlighting your profile to recruiters.</p>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <>
          <div style={overlayStyle} onClick={handleClosePopup}></div>
          <div style={popupStyle}>
            <h4>Download Brochure</h4>
            <p>Please fill out the form below to proceed.</p>
            <form>
              {/* Name Input */}
              <div style={{ marginBottom: '10px' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>
                  Name:
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>

              {/* Email Input */}
              <div style={{ marginBottom: '10px' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>

              {/* Phone Number Input */}
              <div style={{ marginBottom: '10px' }}>
                <label htmlFor="phone" style={{ display: 'block', marginBottom: '5px' }}>
                  Phone Number:
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>

              {/* Course Dropdown */}
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="course" style={{ display: 'block', marginBottom: '5px' }}>
                  Select Course:
                </label>
                <select
                  id="course"
                  name="course"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                >
                  <option value="" disabled selected>
                    Select a course
                  </option>
                  <option value="tools-and-fixtures">Tools & Fixture Design</option>
                  <option value="online-robotics">Online Robotics</option>
                  <option value="offline-robotics">Offline Robotics</option>
                  <option value="react-js">React JS</option>
                  <option value="java-development">Java Development</option>
                  <option value="flutter-development">Flutter Mobile App Development</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={{
                  backgroundColor: '#007bff',
                  color: '#fff',
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                Submit
              </button>


              <button
              style={{
                backgroundColor: '#ccc',
                color: '#333',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                marginTop: '10px',
                cursor: 'pointer',
                marginLeft:'20px'
              }}
              onClick={handleClosePopup}
            >
              Close
            </button>
            </form>
            
          </div>
        </>
      )}

    </div>
  );
};

export default VideoPage;
