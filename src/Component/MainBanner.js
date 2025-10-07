import React from 'react';
import video from '../img/robotics hands workingVideo.mp4';

const MainBanner = () => {
  return (
    <div
      className="hero-area overly-style-1 opacity-point-4"
      style={{
        height: '950px',
        width: '100%',
        zIndex:'1',
        position: 'relative', // Ensure relative positioning for z-index to work
        overflow: 'hidden',
      }}
    >
      {/* Background Video */}
      <video
        className="banner-video"
        src={video}
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover', // Ensures the video covers the area
          zIndex: -1, // Keeps the video behind content
        }}
      ></video>

      {/* Overlay Content */}
      <div
        className="hero-content-1 hero-content-position"
        style={{
          position: 'relative', // Ensure content is positioned relative to parent
          color: '#fff',
          zIndex: 1, // Keeps content above the video
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center', // Center content vertically
          alignItems: 'center', // Center content horizontally
          height: '100%', // Take full height of the banner
        }}
      >
        <h1
          style={{
            color: '#fff',
            fontFamily: 'Urbanist, serif',
            fontWeight: 700,
            letterSpacing: '4px',
            marginTop:'-250px'
          }}
        >
         "Welcome to IIA – Where Innovation Meets Opportunity"

        </h1>
       <h3 style={{
            color: '#fff',
            width:'50%',
            textAlign:'center',
            marginTop:'50px',
            fontSize:'18px'
          }} >Believe in unlocking the power of innovation to create new opportunities for growth and success.
       </h3>
       
      </div>
    </div>
  );
};

export default MainBanner;
