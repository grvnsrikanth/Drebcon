

import React from 'react';
import ClockLogo from '../img/vik-extra-logo/clock-regular.svg';
import MoneyLogo from '../img/vik-extra-logo/money-bill-solid (1).svg';
import calendar from '../img/vik-extra-logo/calendar-days-regular.svg';
import book from '../img/vik-extra-logo/book-open-solid.svg';

const programFeesAndSchedules = () => {
  return (
    <div
      className="partners-main revamp-partners-main"
      data-test="nextCohort"
      style={{
        backgroundColor: '#f9f9f9', // Example background color
        padding: '20px',
      }}
    >
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="row">
          {/* Program Fees */}
          <div className="col-12 col-md-6 col-lg-3 mb-3">
            <div className="revamp-program-fees" style={listItemStyle}>
              <img src={MoneyLogo} alt="" style={{ height: '30px' }} />
              <div className="programFee-data" style={dataStyle}>
                <p style={paragraphStyle}>Program Fees</p>
                <b style={boldStyle}>₹ 74,999.00 /-</b>
                <p style={paragraphStyle}>EMI Starting at ₹ 6,250/month</p>
              </div>
            </div>
          </div>

          {/* Application Deadline */}
          <div className="col-12 col-md-6 col-lg-3 mb-3">
            <div id="cohortview" className="cohort" style={listItemStyle}>
              <img src={ClockLogo} alt="" style={{ height: '30px' }} />
              <div className="programFee-data" style={dataStyle}>
                <p style={paragraphStyle}>Application closes on</p>
                <b style={boldStyle}>1 Dec, 2024</b>
              </div>
            </div>
          </div>

          {/* Program Duration */}
          <div className="col-12 col-md-6 col-lg-3 mb-3">
            <div className="duration" style={listItemStyle}>
              <img src={calendar} alt="" style={{ height: '30px' }} />
              <div className="programFee-data" style={dataStyle}>
                <p style={paragraphStyle}>Program duration</p>
                <b style={boldStyle}>6 months</b>
              </div>
            </div>
          </div>

          {/* Learning Format */}
          <div className="col-12 col-md-6 col-lg-3 mb-3">
            <div className="boot" style={listItemStyle}>
              <img src={book} alt="" style={{ height: '30px' }} />
              <div className="programFee-data" style={dataStyle}>
                <p style={paragraphStyle}>Learning Format</p>
                <b style={boldStyle}>Offline,Interactive</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const listItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  margin: '0 auto',
  padding: '10px',
  border: '1px solid #ddd',
  borderRadius: '10px',
  backgroundColor: '#ffffff',
  height: '100%', // Ensure uniform height in rows
};

const dataStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const paragraphStyle = {
  margin: '0 0 5px',
  color: '#666',
  fontSize: '14px',
};

const boldStyle = {
  fontSize: '16px',
  color: '#333',
  marginBottom: '5px',
};

export default programFeesAndSchedules;
