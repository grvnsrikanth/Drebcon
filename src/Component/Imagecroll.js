import React, { useState } from 'react';
import hospitalityImg from "../img/envision/homeservices/thridi.JPG";

const CustomCardCarousel = () => {
  const [current, setCurrent] = useState(0);
  const total = 2; // Total number of cards, hardcoded since we aren't using the `cards` array

  const setSlide = (prev, next) => {
    if (next >= total) next = 0;
    if (next < 0) next = total - 1;
    setCurrent(next);
  };

  const handleMoveRight = () => {
    const next = current + 1;
    setSlide(current, next);
  };

  const handleMoveLeft = () => {
    const next = current - 1;
    setSlide(current, next);
  };

  const handleSwipe = (event) => {
    const touchStartX = event.changedTouches[0].screenX;
    let touchEndX = 0;
    const customCarousel = event.currentTarget;

    customCarousel.addEventListener('touchmove', (event) => {
      touchEndX = event.changedTouches[0].screenX;
    });

    customCarousel.addEventListener('touchend', () => {
      if (touchEndX < touchStartX - 50) {
        const next = current + 1;
        setSlide(current, next);
      }
      if (touchEndX > touchStartX + 50) {
        const next = current - 1;
        setSlide(current, next);
      }
    });
  };


  return (
    <div>
      <h1 style={{ marginLeft: '174px', marginBottom: '20px' }} className='designin-tomorrow'>
        <span style={{ color: "rgb(0 156 166)" }}>Designing </span>Tomorrow Together
      </h1>
      <div className="custom-carousel" onTouchStart={handleSwipe}>
        <div className="carousel-navigation">
          <span id="moveLeft" className="carousel-arrow" onClick={handleMoveLeft}>
            <svg className="carousel-icon" width="24" height="24" viewBox="0 0 24 24">
              <path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"></path>
            </svg>
          </span>
          <span id="moveRight" className="carousel-arrow" onClick={handleMoveRight}>
            <svg className="carousel-icon" width="24" height="24" viewBox="0 0 24 24">
              <path d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path>
            </svg>
          </span>
        </div>

        <div className="carousel-card row">
          {/* Card 1: Mechanical Engineering */}
          <div className={`col-md-12 carousel-card-item cardwidthdata ${0 === current ? 'active' : ''}`} >
            <div className="carousel-card-body">
              <div className="carousel-card-content">
                <div className="carousel-card-text-content">
                  <h3 className="carousel-card-title display-4" style={{color:'#068898'}}>Automobile</h3>
                  <p className="carousel-card-text" style={{ textAlign: 'justify', marginBottom: '20px' }}>
                    At Envision Integrated Services, we specialize in optimizing operations, enhancing efficiency, and fostering innovation through advanced methodologies. Our team of engineers blends technical excellence with extensive knowledge of the industry.
                  </p>
                  <a href="automotivemobility" className="carousel-card-button">Know more</a>
                </div>
                <div className="carousel-card-img imagedata">
                  <img src={hospitalityImg} className="img-fluid rounded-end" alt="image" />
                </div>
              </div>
              
            </div>
          </div>

          {/* Card 2: Energy with Wind Turbine Animation */}
          <div className={`col-md-12 carousel-card-item cardwidthdatas ${1 === current ? 'active' : ''}`} >
            <div className="carousel-card-body">
              <div className="carousel-card-content">
                <div className="carousel-card-text-content" style={{ flex: 1 }}>
                  <h3 className="carousel-card-title display-4" style={{color:'#068898'}}>Energy</h3>
                  <p className="carousel-card-text" style={{ textAlign: 'justify', marginBottom: '20px' }}>
                    Where creativity knows no bounds and your brand journey to prominence is our passion. As a dedicated partner, we specialize in crafting captivating visuals from timeless logo designs to immersive video graphics, all meticulously tailored to enhance your brand visibility.
                  </p>
                  <a href="energy" className="carousel-card-button">Know more</a>
                </div>
                <div className="carousel-card-img" style={{ position: 'relative', flexShrink: 0 }}>
                  {/* Wind Turbine Animation */}
                  <div className="wind-turbine-animation" style={{ position: 'absolute', right: '10px', bottom: '10px', width: '150px', height: '150px' }}>
                    <div className="pole"></div>
                    <div className="blade-wrapper">
                      <div className="blade one"></div>
                      <div className="blade two"></div>
                      <div className="blade three"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <style jsx>{`
    :root {
      --accent-gray: #CECCCC;
    }

    .box-canvas {
      position: relative;
      margin: auto;
      display: block;
      margin-top: 8%;
      margin-bottom: 8%;
      width: 600px;
      height: 600px;
    }

    .box-canvas::before {
      content: '';
      position: absolute;
      width: 400px;
      height: 200px;
      background: #009958;
      top: 450px;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 50% 30%;
    }

  .pole {
  position: absolute;
  top: 223px;
  left: 3%;
  transform: translateX(-50%);
  width: 10px;
  height: 203px;
  background: linear-gradient(to right, var(--accent-gray), #0f839a, var(--accent-gray));
}
.blade::after {
  content: '';
  position: absolute;
  bottom: 0px;
  width: 200px;
  height: 20px;
  background: linear-gradient(white, #0f839a 40%, white);
  clip-path: polygon(20% 0, 0% 100%, 100% 100%);
}

    .blade {
      position: absolute;
      width: 20px;
      height: 10px;
      background: white;
    }

    .blade.one {
      top: 140px;
      left: 305px;
    }

    .blade.two {
      top: 150px;
      left: 275px;
      transform: rotate(120deg);
    }

    .blade.three {
      transform: rotate(240deg);
      top: 120px;
      left: 290px;
    }

    .blade-wrapper {
      position: absolute;
      left: 3%;
      top:68px;
      transform: translateX(-50%);
      width: 600px;
      height: 600px;
      animation: rotateBlades 5s infinite linear;
    }

    .blade-wrapper::after {
      content: '';
      position: absolute;
      width: 30px;
      height: 30px;
      background: radial-gradient(white, #0f839a 40%, white);
      border-radius: 50%;
      left: 50%;
      transform: translateX(-50%);
      top: 125px;
    }

    @keyframes rotateBlades {
      0% {
        transform: translateX(-50%);
        transform-origin: 50% 140px;
      }

      100% {
        transform: translateX(-50%) rotate(360deg);
        transform-origin: 50% 140px;
      }
    }

    /* Carousel Styles */
    .carousel-card-text-content {
      max-width: 750px;
    }

    .custom-carousel {
      position: relative;
      display: flex;
      overflow: hidden;
      justify-content: center;
      background-image: url('/img/homebannernew/people-working-break_23-2147707750.jpg');
      background-size: cover;
      background-position: center;
      padding: 2rem;
    }

    .carousel-navigation {
      position: absolute;
      display: flex;
      justify-content: center;
      z-index: 2;
      bottom: 0;
    }

    .carousel-arrow {
      cursor: pointer;
      padding: 1rem;
      background-color: #0684a2;
      fill: #ffffff;
    }

    .carousel-arrow:hover {
      background-color: #0056b3;
    }

    .carousel-icon {
      width: 24px;
      height: 24px;
    }

    .carousel-card-item {
      position: absolute;
      opacity: 0;
      z-index: 0;
      transition: all 0.4s ease-in-out;
      background-color: #ffffff;
      border-radius: 10px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .carousel-card-item.active {
      position: relative;
      opacity: 1;
      z-index: 1;
    }

    .carousel-card-body {
      padding: 1rem;
    }

    .carousel-card-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .carousel-card-text-content {
      flex: 1;
    }

    .carousel-card-img img {
      object-fit: cover;
      padding: 1rem;
      width: 460px;
      height:281px;
    }

    .carousel-card-subtitle {
      font-size: 0.875rem;
      text-transform: uppercase;
    }

    .carousel-card-title {
      font-size: 2rem;
      font-weight: 600;
    }

    .carousel-card-text {
      font-size: 1rem;
    }

    .carousel-card-button {
      padding: 0.5rem 1rem;
      background-color: #edcf39;
      color: #000;
      text-decoration: none;
      border-radius: 5px;
      display: inline-block;
      transition: background-color 0.3s ease;
    }

    .carousel-card-button:hover {
      background-color: #218838;
    }
  `}</style>
      </div>
    </div>
  );
};

export default CustomCardCarousel
