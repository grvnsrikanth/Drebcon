import React from 'react';

const Aboutcommitments = () => {
  return (
    <>
      <style jsx>{`
        section {
          padding: 60px 0;
          min-height: 100vh;
        }
        a, a:hover, a:focus, a:active {
          text-decoration: none;
          outline: none;
        }
        ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .bg-gray {
          background-color: #f9f9f9;
        }
        .site-heading h2 {
          display: block;
          font-weight: 700;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .site-heading h2 span {
          color: #00a01d;
        }
        .site-heading h4 {
          display: inline-block;
          padding-bottom: 20px;
          position: relative;
          text-transform: capitalize;
          z-index: 1;
        }
        .site-heading h4::before {
          background: #00a01d none repeat scroll 0 0;
          bottom: 0;
          content: "";
          height: 2px;
          left: 50%;
          margin-left: -25px;
          position: absolute;
          width: 50px;
        }
        .site-heading {
          margin-bottom: 60px;
          overflow: hidden;
          margin-top: -5px;
        }
        .we-offer-area .item {
          background: #ffffff;
          border-left: 2px solid #00a01d;
          box-shadow: 0 0 10px #cccccc;
          overflow: hidden;
          padding: 30px;
          position: relative;
          z-index: 1;
          transition: all 0.3s ease-in-out; /* Smooth transition */
        }
        .we-offer-area.text-center .item {
          padding: 67px 40px 64px;
        }
        .we-offer-area.text-center .item i {
          background: #00a01d;
          border-radius: 50%;
          color: #ffffff;
          font-size: 40px;
          height: 80px;
          line-height: 80px;
          position: relative;
          text-align: center;
          width: 80px;
          z-index: 1;
          transition: all 0.35s ease-in-out;
          margin-bottom: 25px;
        }
        .we-offer-area.text-center .item i::after {
          border: 2px solid #00a01d;
          border-radius: 50%;
          content: "";
          height: 90px;
          left: -5px;
          position: absolute;
          top: -5px;
          width: 90px;
          z-index: -1;
          transition: all 0.35s ease-in-out;
        }

        /* Hover slider effect */
        .we-offer-area .item:hover {
          transform: translateX(15px); /* Slide to the right */
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1); /* Add shadow on hover */
        }

        .we-offer-area .item:hover i {
          background-color: #ffffff;
          color: #00a01d;
        }

        .we-offer-area .item:hover h4,
        .we-offer-area .item:hover p {
          color: #ffffff !important;
        }

        /* Adjust image and content container */
        .we-offer-area .item-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          transition: all 0.35s ease-in-out;
        }

        .we-offer-area .item i {
          color: #00a01d;
          display: inline-block;
          font-size: 60px;
          margin-bottom: 20px;
        }
        .we-offer-area .item h4 {
          font-weight: 600;
          text-transform: capitalize;
        }
        .we-offer-area .item p {
          margin: 0;
        }

      `}</style>
      <section className="we-offer-area text-center bg-gray">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="site-heading text-center">
                <h2>What we <span>Offer</span></h2>
                <h4>Lorem Ipsum is simply dummy text</h4>
              </div>
            </div>
          </div>
          <div className="row our-offer-items less-carousel">
            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-pen-fancy"></i>
                  <h4>Project creation</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-dharmachakra"></i>
                  <h4>Software Development</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-tasks"></i>
                  <h4>Porject Management</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-tachometer-alt"></i>
                  <h4>Project Implement</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-recycle"></i>
                  <h4>Software Update</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Single Item */}
            <div className="col-md-4 col-sm-6 equal-height">
              <div className="item">
                <div className="item-content">
                  <i className="fas fa-headset"></i>
                  <h4>24/7 Support</h4>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Aboutcommitments;
