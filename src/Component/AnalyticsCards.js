import React, { useState, useRef } from 'react';
import OwlCarousel from 'react-owl-carousel';
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

// Importing images
import img1 from '../img/envision/homeservices/thridi.JPG';
import img2 from '../img/envision/homeservices/recognization1.JPG';
import img3 from '../img/envision/homeservices/recognization2.JPG';
import img4 from '../img/envision/homeservices/regonization3.JPG';
import img5 from '../img/envision/homeservices/thridi.JPG';
import img6 from '../img/envision/homeservices/thridi.JPG';
import img7 from '../img/envision/homeservices/thridi.JPG';
import img8 from '../img/envision/homeservices/thridi.JPG';

const AnalyticsCards = () => {
    const [isModalOpen, setModalOpen] = useState(false); // State to control the modal
    const [currentImage, setCurrentImage] = useState(null); // State for the selected image
    const carouselRef = useRef(null); // Ref for the OwlCarousel instance

    // Owl Carousel settings
    const options = {
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        smartSpeed: 800,
        dots: true,  // Enable dots for navigation
        nav: false,
        margin: 20,
        responsive: {
            0: {
                items: 1,
                nav: false,
            },
            600: {
                items: 2,
                nav: false,
            },
            1000: {
                items: 3,
                nav: false,
            },
        },
    };

    // Function to navigate to the previous item
    const goToPrev = () => {
        if (carouselRef.current) {
            carouselRef.current.prev();
        }
    };

    // Function to navigate to the next item
    const goToNext = () => {
        if (carouselRef.current) {
            carouselRef.current.next();
        }
    };

    // Function to open the modal with the selected image
    const openModal = (imgSrc) => {
        setCurrentImage(imgSrc);
        setModalOpen(true);
    };

    // Function to close the modal
    const closeModal = () => {
        setModalOpen(false);
        setCurrentImage(null);
    };

    return (
        <section aria-label="testimony">
            <div className="container-fluid p-4">
                <div className="row p-3-vh d-flex justify-content-center">
                    <div className="col-12 ">
                        <div className="detailcontent  p-0">
                           <h1 style={{marginLeft:"117px"}}>
                            Analyst  <span style={{ color: 'rgb(4 136 150)', }}>Recognitions</span>
                            </h1>
                        </div>
                    </div>
                    <div className="col-10">
                        <OwlCarousel
                            ref={carouselRef}
                            className="owl-carousel owl-theme"
                            {...options}
                        >
                            {[img1, img2, img3, img4, ].map((image, index) => (
                                <div key={index} className="item">
                                    <div
                                        className="content-testy"
                                        style={{
                                            border: '2px solid #0a8194',
                                            padding: '20px',
                                            borderRadius: '10px',
                                            cursor: 'pointer',
                                        }}
                                        // onClick={() => openModal(image)}
                                    >
                                        <img
                                            src={image}
                                            alt={`Success Story ${index + 1}`}
                                            style={{
                                                width: '100%',
                                                height: '200px',
                                                borderRadius: '10px',
                                                objectFit: 'cover',
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </OwlCarousel>
                    </div>
                </div>
            </div>

            {/* Modal for fullscreen image */}
            {isModalOpen && (
                <div
                    className="modal-overlay"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000,
                    }}
                    onClick={closeModal}
                >
                    <div
                        className="modal-content"
                        style={{
                            backgroundColor: 'white',
                            padding: '20px',
                            borderRadius: '10px',
                            maxWidth: '80%',
                            maxHeight: '80%',
                            overflow: 'hidden',
                        }}
                    >
                        <img
                            src={currentImage}
                            alt="Modal"
                            style={{
                                width: '100%',
                                height: 'auto',
                                objectFit: 'contain',
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Custom square navigation dots */}
            <style>
                {`
                    /* Customize square navigation dots */
                    .owl-dots {
                        text-align: center;
                        padding: 10px 0;
                    }

                    .owl-dot {
                        display: inline-block;
                        margin: 0 5px;
                        cursor: pointer;
                        width: 20px;  /* Set square width */
                        height: 20px; /* Set square height */
                        background-color: #0a8194; /* Square background color */
                        border-radius: 4px; /* Optional: Round corners of square */
                    }

                    .owl-dot.active {
                        background-color: #f7941d; /* Color for active dot */
                    }
                `}
            </style>
        </section>
    );
};

export default AnalyticsCards;
