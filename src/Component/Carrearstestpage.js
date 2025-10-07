import React from 'react';

const Carrearstestpage = () => {
  return (
    <div id="hs_cos_wrapper_widget_1568572951313" className="hs_cos_wrapper hs_cos_wrapper_widget hs_cos_wrapper_type_module">
      <div className="container">
        <div className="ark widget_1568572951313 ark-testimonial-grid-02" style={{ backgroundColor: '#ffffff' }}>
          <div className="ark-section-intro ark-element-animation">
            <div className="ark-page-center ark-text-align-center">
              <div className="ark-section-intro-description">
                <p>
                  Customer satisfaction audits give us consistently high ratings around technical expertise,
                  execution ownership, on-time delivery, communication, meeting commitments, and client-centricity. 
                  We continue to receive customer and industry recognition for the work we do.
                </p>
              </div>
            </div>
          </div>

          <div className="ark-page-center ark-element-animation">
            <div className="ark-testimonial-grid-02-repeater">
              <div className="ark-testimonial-grid-02-box">
                <div className="ark-testimonial-grid-02-box-photo">
                  <img 
                    className="img-ark-testimonial-grid-02-box-photo" 
                    src="#"
                    alt="Image7__IG2_Agri"
                    height="470"
                    width="690"
                  />
                </div>
                <div className="ark-testimonial-grid-02-box-content">
                  <p className="ark-testimonial-grid-02-box-text">
                    John Deere Supplier Award, 2018, for "Commendable Performance" in the Engineering Solutions category.
                  </p>
                </div>
              </div>

              <div className="ark-testimonial-grid-02-box">
                <div className="ark-testimonial-grid-02-box-photo">
                  <img 
                    className="img-ark-testimonial-grid-02-box-photo" 
                    src="#"
                    alt="rail-recognition"
                    height="500"
                    width="500"
                  />
                </div>
                <div className="ark-testimonial-grid-02-box-content">
                  <p className="ark-testimonial-grid-02-box-text">
                    Rail &amp; Road Transport Award, 2018, in the Best Railway Signaling Design Company category.
                  </p>
                </div>
              </div>

              <div className="ark-testimonial-grid-02-box">
                <div className="ark-testimonial-grid-02-box-photo">
                  <img 
                    className="img-ark-testimonial-grid-02-box-photo" 
                    src="#"
                    alt="Image-3---AND---Engines---Hyderabad_Experience-Center_Interior_Panorama1a"
                    height="340"
                    width="580"
                  />
                </div>
                <div className="ark-testimonial-grid-02-box-content">
                  <p className="ark-testimonial-grid-02-box-text">
                    Aerospace and Defense Award for Excellence in Aero Engine Solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .ark-testimonial-grid-02 {
            display: flex;
            flex-wrap: wrap;
            gap: 30px;
            justify-content: center;
          }

          .ark-testimonial-grid-02-box {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px;
            text-align: center;
            background-color: #fff;
            width: 300px;
            transition: transform 0.3s ease;
          }

          .ark-testimonial-grid-02-box:hover {
            transform: translateY(-10px);
          }

          .ark-testimonial-grid-02-box-photo img {
            width: 100%;
            height: auto;
            border-radius: 8px;
          }

          .ark-testimonial-grid-02-box-content {
            margin-top: 15px;
          }

          .ark-testimonial-grid-02-box-text {
            font-size: 14px;
            color: #333;
            margin-bottom: 10px;
          }

          .ark-section-intro-description p {
            font-size: 16px;
            color: #666;
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
          }
        `}
      </style>
    </div>
  );
};

export default Carrearstestpage;
