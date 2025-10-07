import React from 'react';

const Aboutusawardsection = () => {
  return (
    <div className="top-section-main" style={{ background: '#099ca6' }}>
      <div className="container">
        <div className="award-multi-solutions-top-section">
          <div className="content">
            <h3 className="heading" style={{ color: '#ffffff' }}>
              Recognized By Global Analysts &amp; Advisor
            </h3>
            <div className="description">
              Celebrating Excellence across Industries
            </div>
          </div>
          <div className="top-side-image-main">
            <div className="top-side-image">
              <div className="top-side-image-heading">
                TOP 10 GLOBAL ER&amp;DSERVICE PROVIDER
              </div>
              <div className="top-side-image-img">
                <img
                  src="#"
                  alt="Aerospace 1"
                  loading="lazy"
                  height="129"
                  width="401"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
          .award-multi-solutions {
            position: relative;
          }
          .top-side-image {
            background: url(#);
            width: 510px;
            height: 339px;
            top: 83px;
            position: absolute;
            background-repeat: no-repeat;
            padding: 76px 53px 65px 53px;
          }
        `}
      </style>
    </div>
  );
};

export default Aboutusawardsection;
