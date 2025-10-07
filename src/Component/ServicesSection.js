import React from 'react';

const OurServices = () => {
  return (
    <div className="section-full p-t120 p-b90" style={{ backgroundImage: "url(https://thewebmax.org/indusza/images/background/map-bg-dark2.png)" }}>
      <div className="container">
        <div className="section-head center wt-small-separator-outer">
          <div className="wt-small-separator site-text-primary">
            <div className="sep-leaf-left"></div>
            <div>Our Services</div>
          </div>
          <h2 className="wt-title">We Provide Best Services</h2>
        </div>

        <div className="s-section">
          <div className="row">
            {/* COLUMN 1 */}
            <div className="col-lg-4 col-md-6 m-b30">
              <div className="service-icon-box-two">
                <div className="wt-icon-box-wraper">
                  <div className="icon-xl inline-icon">
                    <span className="icon-cell site-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="80" height="80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="service-icon-box-title">
                  <h4 className="wt-title">
                    <a href="service-detail.html">Chemical Research Industry</a>
                  </h4>
                </div>

                <div className="service-icon-box-content">
                  <p>You can dream, create, design, and build the most wonderful place in the world. But it requires people.</p>
                  <a href="service-detail.html" className="site-button-link site-text-primary">Read More</a>
                </div>
              </div>
            </div>

            {/* COLUMN 2 */}
            <div className="col-lg-4 col-md-6 m-b30">
              <div className="service-icon-box-two">
                <div className="wt-icon-box-wraper">
                  <div className="icon-xl inline-icon">
                    <span className="icon-cell site-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="80" height="80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.75a4.25 4.25 0 1 1 0 8.5A4.25 4.25 0 0 1 12 4.75zm0 0c-1.263 0-2.437.56-3.25 1.44A4.217 4.217 0 0 0 12 4.75m0 0a4.218 4.218 0 0 0 3.25 1.44c-.813-.88-1.987-1.44-3.25-1.44zm-7.25 8.5a7.5 7.5 0 0 1 10.08-6.5l2.97-3.66a8.969 8.969 0 0 1 7.5 8.92m-10.08-6.5a7.5 7.5 0 0 0 1.58 15.44m-5.54 2.16a6.072 6.072 0 0 0 6.61 3.96m4.13-1.69a9.875 9.875 0 0 1 2.88-11.69z" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="service-icon-box-title">
                  <h4 className="wt-title">
                    <a href="service-detail.html">Environmental Protection</a>
                  </h4>
                </div>

                <div className="service-icon-box-content">
                  <p>Your project deserves the best professionals to bring your idea into reality.</p>
                  <a href="service-detail.html" className="site-button-link site-text-primary">Read More</a>
                </div>
              </div>
            </div>

            {/* COLUMN 3 */}
            <div className="col-lg-4 col-md-6 m-b30">
              <div className="service-icon-box-two">
                <div className="wt-icon-box-wraper">
                  <div className="icon-xl inline-icon">
                    <span className="icon-cell site-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="80" height="80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18m-9-9v18" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="service-icon-box-title">
                  <h4 className="wt-title">
                    <a href="service-detail.html">Engineering Services</a>
                  </h4>
                </div>

                <div className="service-icon-box-content">
                  <p>Innovation is at the heart of everything we do. Let’s make your vision a reality!</p>
                  <a href="service-detail.html" className="site-button-link site-text-primary">Read More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .p-b90 {
          padding-bottom: 90px;
        }

        .p-t120 {
          padding-top: 120px;
        }

        .m-b30 {
          margin-bottom: 30px;
        }

        .section-head.center.wt-small-separator-outer {
          margin-bottom: 50px;
          text-align: center;
        }

        .section-head {
          position: relative;
        }

        .site-text-primary, .wt-small-separator {
          color: #ea130e;
        }

        .wt-small-separator {
          font-family: "Heebo", sans-serif;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding-right: 40px;
          font-size: 26px;
          line-height: 26px;
          margin-bottom: 15px;
          position: relative;
          display: inline-block;
          font-weight: 700;
        }

        .service-icon-box-two {
          position: relative;
          padding: 40px 40px 40px 40px;
          border: 1px solid #e7e7e7;
        }

        .icon-xl.inline-icon {
          width: auto;
          text-align: left !important;
        }

        .icon-xl i {
          font-size: 80px;
          line-height: 80px;
        }

        .service-button {
          background-color: #ea130e;
          padding: 10px 20px;
          color: #fff;
          border-radius: 25px;
          text-decoration: none;
        }
      `}</style>
    </div>
  );
}

export default OurServices;
