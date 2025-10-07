import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Valuefirststandfor = () => {
  const sectionRef = useRef(null); // Reference for the entire section
  const textRef = useRef(null); // Reference for the text content

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // GSAP animation for the text only
          gsap.fromTo(
            textRef.current,
            { y: 50, opacity: 0 }, // Start position
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" } // End position
          );

          observer.disconnect(); // Disconnect after animation triggers
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef} // Observe this section
      className="stand-for-values d-flex justify-content-center align-items-center"
      style={{
    
        display: "flex", // Flexbox container
        justifyContent: "center", // Center horizontally
        alignItems: "center", // Center vertically
        textAlign: "center", // Center text
        
      }}
    >
      <div className="container">
        <div className="row bg-row d-flex justify-content-center align-items-center">
          {/* Left Image */}
          <div className="col-12 col-md-4 d-flex justify-content-center">
            <div className="left-img-bg d-inline-block">
              <img
                className="lazyloaded"
                src="https://f.hubspotusercontent40.net/hubfs/5724847/Cnt_VF_LP_Images/purple-bg-image.png"
                alt="purple-bg-image"
                loading="lazy"
                style={{ maxWidth: "100%", height: "auto" }}
                height="23"
                width="134"
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="col-12 col-md-8 d-flex justify-content-center">
            <div className="right-img-bg d-inline-block">
              <img
                className="lazyloaded"
                src="https://f.hubspotusercontent40.net/hubfs/5724847/Cnt_VF_LP_Images/light-blue-bg-shape-image.png"
                alt="light-blue-bg-shape-image"
                loading="lazy"
                style={{ maxWidth: "100%", height: "auto" }}
                height="23"
                width="205"
              />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div
          className="details mt-4"
          ref={textRef} // Apply animation only to this element
        >
          <div className="row">
            <div className="col-12 col-md-9 mx-auto">
              <h2>We stand for our values and forge ahead.</h2>
              <p>#ValuesFIRST</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Valuefirststandfor;
