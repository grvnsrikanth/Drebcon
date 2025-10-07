import React, { useEffect } from 'react';

const IncrementCounter = () => {
  useEffect(() => {
    // Code for initializing any counter logic or animations if necessary
    const counters = document.querySelectorAll('.count');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');    
      let count = 0;
      const speed = 200; // Speed of counter increment

      const updateCount = () => {
        const increment = target / speed;
        if (count < target) {
          count += increment;
          counter.textContent = Math.ceil(count);
          setTimeout(updateCount, 1);
        } else {
          counter.textContent = target;
        }
      };
      updateCount();
    });
  }, []);

  return (
    <section id="aerospace_counter" className="aerospace-counter-section">
      <div className="container">
        <div className="counter-row">
          {/* Card 1 */}
          <div className="counter-card">
            <h2><span className="count" data-target="25">25</span></h2>
            <h5>Years of Experience</h5>
          </div>

          {/* Card 2 */}
          <div className="counter-card">
            <h2><span className="count" data-target="75">75</span>MN</h2>
            <h5>Hours of Engineering</h5>
          </div>

          {/* Card 3 */}
          <div className="counter-card">
            <h2><span className="count" data-target="250">250</span></h2>
            <h5>Design Concepts Proposed</h5>
          </div>

          {/* Card 4 */}
          <div className="counter-card">
            <h2><span className="count" data-target="2600">2,600</span></h2>
            <h5>Engineers with A&D Expertise</h5>
          </div>

          {/* Card 5 */}
          <div className="counter-card">
            <h2><span className="count" data-target="110">110</span></h2>
         
          </div>
        </div>
      </div>

      {/* Internal CSS */}
      <style>
        {`
          .aerospace-counter-section {
            padding: 50px 0;
            background-color: #f9f9f9;
            position: relative;
          }

          .container {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            position: relative;
          }

          .counter-row {
            display: flex;
            justify-content: space-between;
            gap: 30px;
            width: 100%;
            max-width: 1200px;
            flex-wrap: wrap;
            position: relative;
            z-index: 1;
          }

          .counter-card {
            background-color: #fff;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            text-align: center;
            flex: 1;
            min-width: 180px;
            max-width: 250px;
            transition: transform 0.3s ease;
          }

          .counter-card:hover {
            transform: translateY(-10px);
          }

          .count {
            font-size: 50px;
            font-weight: bold;
            color: #088991;
          }

          h2 {
            margin-bottom: 10px;
          }

          h5 {
            color: #333;
            font-size: 16px;
            font-weight: normal;
          }

          .aerospace-counter-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('your-image-url.jpg'); /* Replace with your image URL */
            background-size: cover;
            background-position: center;
            opacity: 0.5; /* Optional to create a dim effect */
            z-index: 0;
          }
        `}
      </style>
    </section>
  );
};

export default IncrementCounter;
