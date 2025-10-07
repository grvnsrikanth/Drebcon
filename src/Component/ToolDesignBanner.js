// import React from 'react';
// import bannerImage from '../img/banner/V6.jpg';


// const ToolDesignBanner = () => {
//     return (
//         <div>

//         <div className="hero-area overly-style-1 opacity-point-4">
//           <img
//             className="banner-image"
//             src={bannerImage}
//             alt="About AA Applications Banner"
//             style={{ width: '100%', height: '675px' }}
//           />
//           <div className="hero-content-1 hero-content-position" style={{ color: '#fff' }}>
//             <div className="row">
//               <div className="col-md-9">
//                 <div className="row">

//                   <div className="col-lg-8 bannerheadtwo" style={{ padding: '10px', }}>
//                     <div>
//                       <h1 style={{ fontWeight: '700', padding: '10px',textAlign:'left' }} className="bannerhead">
//                         Certification on Tools & Fixture Design
//                       </h1>
//                     </div>
//                     <div className="under-the-line"></div>
//                     <div className="bannerhaedthreeone">
//                       <h4 className="bannerhaedthree mb-3" style={{width:'80%'}}>
//                         Gain Your  Certificate  With Envision And I-Robotics
//                       </h4>
//                       <p style={{ fontSize: '15px' }} className="banner-boostdata">
//                         Boost your career with this  Certificate , in collaboration with I-Robotics, which features master classes and follows an applied learning model designed with real-life projects and business case studies.
//                       </p>


                      

//                     </div>

//                     <div className="enroll-download-buttons d-flex justify-content-center align-items-center">
//                       <div className="col-auto">
//                         <button
//                           type="button"
//                           className="btn btn-primary ps-4 pe-4"
//                           style={{ backgroundColor: 'rgb(13, 110, 253)', padding: '10px', marginTop: '20px' }}
//                         >
//                           Enroll now
//                         </button>
//                       </div>
//                       <div className="col-auto">
//                         <button
//                           type="button"
//                           className="btn btn-primary ps-4 pe-4"
//                           style={{ backgroundColor: 'rgb(13, 110, 253)', padding: '10px', marginTop: '20px' }}
//                           >
//                           Download Brochure
//                         </button>
//                       </div>
//                     </div>


//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
        
//     );
// };

// export default ToolDesignBanner;




import React, { useState } from 'react';
import bannerImage from '../img/envision/aerospace/tabsimages/bfsidataprotaction.jpg';

const ToolDesignBanner = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");  // To store the selected course

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
  };

  return (
    <div>
      <div className="hero-area overly-style-1 opacity-point-4">
        <img
          className="banner-image"
          src={bannerImage}
          alt="About AA Applications Banner"
          style={{ width: '100%', height: '675px' }}
        />
        <div className="hero-content-1 hero-content-position" style={{ color: '#fff' }}>
          <div className="row">
            <div className="col-md-9">
              <div className="row">
                <div className="col-lg-8 bannerheadtwo" style={{ padding: '10px' }}>
                  <div>
                    <h1 style={{ fontWeight: '700', padding: '10px', textAlign: 'left' }} className="bannerhead">
                      Certification on Tools & Fixture Design
                    </h1>
                  </div>
                  <div className="under-the-line"></div>
                  <div className="bannerhaedthreeone">
                    <h4 className="bannerhaedthree mb-3" style={{ width: '80%' }}>
                      Gain Your Certificate With Envision And I-Robotics
                    </h4>
                    <p style={{ fontSize: '15px' }} className="banner-boostdata">
                      Boost your career with this Certificate, in collaboration with I-Robotics, which features master
                      classes and follows an applied learning model designed with real-life projects and business case
                      studies.
                    </p>
                  </div>
                  <div className="enroll-download-buttons d-flex justify-content-center align-items-center">
                    <div className="col-auto">
                      <button
                        type="button"
                        className="btn btn-primary ps-4 pe-4"
                        style={{ backgroundColor: 'rgb(13, 110, 253)', padding: '10px', marginTop: '20px' }}
                      >
                        Enroll now
                      </button>
                    </div>
                    <div className="col-auto">
                      <button
                        type="button"
                        className="btn btn-primary ps-4 pe-4"
                        style={{ backgroundColor: 'rgb(13, 110, 253)', padding: '10px', marginTop: '20px' }}
                        onClick={togglePopup}
                      >
                        Download Brochure
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPopup && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,  // Ensures the popup stays on top
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              padding: '20px',
              borderRadius: '10px',
              width: '400px',
              textAlign: 'center',
              color: 'black',
              zIndex: 10000,  // Ensures the form is on top of the overlay
            }}
          >
            <h3 style={{ marginBottom: '20px', color: 'black' }}>Download Brochure</h3>
            <form>
              <input
                type="text"
                placeholder="Name"
                style={{
                  width: '100%',
                  padding: '10px',
                  marginBottom: '15px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  color: 'black',
                }}
              />
              <input
                type="text"
                placeholder="Phone Number"
                style={{
                  width: '100%',
                  padding: '10px',
                  marginBottom: '15px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  color: 'black',
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  width: '100%',
                  padding: '10px',
                  marginBottom: '15px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  color: 'black',
                }}
              />
              {/* Course Dropdown Added */}
              <div style={{ marginBottom: '15px' }}>
                
                <select
                  id="course"
                  value={selectedCourse}
                  onChange={handleCourseChange}
                  style={{
                    padding: '10px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    fontSize: '16px',
                    color: '#333',
                    width: '100%',
                  }}
                >
                  <option value="">--Select a Course--</option>
                  <option value="Tool & Fixture Design">Tool & Fixture Design</option>
                  <option value="Virtual Robotics">Virtual Robotics</option>
                  <option value="Digital Facilities Solution">Digital Facilities Solution</option>
                </select>
              </div>
              <button
                type="submit"
                style={{
                  backgroundColor: 'rgb(13, 110, 253)',
                  color: '#fff',
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={togglePopup}
                style={{
                  backgroundColor: 'red',
                  color: '#fff',
                  padding: '10px 20px',
                  marginTop: '10px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolDesignBanner;
