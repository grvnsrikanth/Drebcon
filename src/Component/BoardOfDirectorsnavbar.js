import React from 'react';

const BoardOfDirectorsnavbar = () => {
  return (
    <div
      id="medtech-carousel-1"
      style={{
        backgroundColor: '#f0f0f0', // Full-page background color
        padding: '20px 0', // Padding only on top and bottom
        textAlign: 'center',
        width: '100vw', // Set to 100% of the viewport width
        margin: '0', // Ensure no margin constraints
      }}
    >
      <div
        className="container fonterra-head"
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          height: '100px',
          backgroundColor: '#e6f7ff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRadius: '10px',
        }}
      >
        <div
          className="slider-txt-section"
          style={{ backgroundColor: 'transparent', marginBottom: '20px' }}
        >
          <h2 style={{ margin: '0', color: '#333' }}>Board of Directors</h2>
          <p style={{ color: '#555', fontSize: '16px', marginTop: '10px' }}>
            Meet the experienced professionals who lead and inspire our organization.
          </p>
          <a href="#" style={{ display: 'none' }}>
            <span style={{ display: 'none' }}>Drebcon</span>Board of Directors
          </a>
        </div>
      </div>
    </div>
  );
};

export default BoardOfDirectorsnavbar;
