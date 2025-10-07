import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import fixtureDesignTrainerImage from '../img/imggg/fixtureDesignTrainerImage.png'
import RiazSirFixtureDesignTrainer from '../img/imggg/RiazSirFixtureDesignTrainer.png'

const IndustryProjects = () => {
  // Array of trainer images
  const images = [
    fixtureDesignTrainerImage,
    RiazSirFixtureDesignTrainer,
    "http://localhost:3000/images/background/carrer2.avif",
    "http://localhost:3000/images/background/carrer2.avif",
    "http://localhost:3000/images/background/carrer2.avif",
    "http://localhost:3000/images/background/carrer2.avif",
  ];

  // Array of trainer details
  const trainers = [
    {
      name: "Riyaz Uddin",
      experience: "10+ Years of Experience",
      designation: "Project Manager | Corporate Trainer",
      company: "Envision Integrated Services Pvt. Ltd.",
    },
    {
      name: "John Doe",
      experience: "8+ Years of Experience",
      designation: "Lead Developer | Technical Coach",
      company: "Tech Innovations Ltd.",
    },
    {
      name: "Jane Smith",
      experience: "12+ Years of Experience",
      designation: "Data Scientist | ML Specialist",
      company: "AI Solutions Inc.",
    },
    {
      name: "Emily Johnson",
      experience: "15+ Years of Experience",
      designation: "Cloud Architect | DevOps Expert",
      company: "CloudWave Technologies",
    },
    {
      name: "Michael Brown",
      experience: "7+ Years of Experience",
      designation: "IoT Specialist | Systems Analyst",
      company: "SmartTech Solutions",
    },
    {
      name: "Sophia Davis",
      experience: "9+ Years of Experience",
      designation: "Cybersecurity Consultant | Trainer",
      company: "SecureNet Systems",
    },
  ];

  // Slick slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay:true,
    autoplaySpeed: 2000,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div>
      <div
        id="indProject"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          padding: "20px",
          textAlign: "center",
          paddingTop: "50px",
        }}
      >
        <div
          style={{
            width: "80%",
            maxWidth: "1200px",
          }}
        >
          <h3
            style={{
              textAlign: "left",
              marginTop: "100px",
              fontSize: "40px",
              marginBottom: "20px",
            }}
          >
            Program Trainers
          </h3>
          <Slider {...settings}>
            {trainers.map((trainer, index) => (
              <div key={index} style={{ padding: "10px" }}>
                <div
                  style={{
                    padding: "20px",
                    boxSizing: "border-box",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    textAlign: "left",
                    height: "220px", // Adjust card height
                    width: "90%", // Adjust card width
                    display: "flex",
                    flexDirection: "row", // Use row layout
                    justifyContent: "flex-start",
                    alignItems: "center",
                    boxShadow: "7px 7px 7px #dfe4ef",
                    marginBottom: "20px",
                  }}
                >
                  {/* Profile Image */}
                  <div
                    style={{
                      width: "120px",
                      height: "130px",
                      // borderRadius: "50px",
                      overflow: "hidden",
                      marginRight: "20px",
                    }}
                  >
                    <img
                      src={images[index]}
                      alt={`Trainer ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  {/* Trainer Details */}
                  <div>
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        marginBottom: "5px",
                      }}
                    >
                      {trainer.name}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#666",
                        marginBottom: "10px",
                      }}
                    >
                      {trainer.experience}
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        marginBottom: "10px",
                      }}
                    >
                      {trainer.designation}
                    </div>
                    <div style={{ fontSize: "14px", color: "#007bff" }}>
                      {trainer.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default IndustryProjects;
