import React from 'react';
import Slider from 'react-slick';
import iPro from "../img/home8.jpg";
import aCad from "../img/home8.jpg";
import nMan from "../img/home8.jpg";
import Kuka from "../img/home8.jpg";
import Abb from "../img/home8.jpg";

// Define the spanStyle object
const spanStyle = {
    subHeading: {
        color: '#0d84a3',
    },
};

// Settings for the Slick slider
const sliderSettings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000, // Change to your preferred speed
    arrows: false, // Disable next and previous arrows
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
            }
        }
    ]
};

const Aerospacepartnerscompany = () => {
    return (
        <div className="container mt-5 pb-5">
            <div className="row">
                <div className="col-11">
                    {/* Heading aligned to the left */}
                    <h3 style={styles.heading}>Co-Creating Value with  <span style={spanStyle.subHeading}>our Partners</span></h3>

                    {/* Slider component */}
                    <Slider {...sliderSettings}>
                        {/* Images in Slider */}
                        <div className="d-flex justify-content-center align-items-center" style={styles.imageContainer}>
                            <img src={iPro} alt="iPro" className="img-fluid" style={styles.image} />
                        </div>
                        <div className="d-flex justify-content-center align-items-center" style={styles.imageContainer}>
                            <img src={aCad} alt="aCad" className="img-fluid" style={styles.image} />
                        </div>
                        <div className="d-flex justify-content-center align-items-center" style={styles.imageContainer}>
                            <img src={nMan} alt="nMan" className="img-fluid" style={styles.image} />
                        </div>
                        <div className="d-flex justify-content-center align-items-center" style={styles.imageContainer}>
                            <img src={Kuka} alt="Kuka" className="img-fluid" style={styles.image} />
                        </div>
                        <div className="d-flex justify-content-center align-items-center" style={styles.imageContainer}>
                            <img src={Abb} alt="Abb" className="img-fluid" style={styles.image} />
                        </div>
                    </Slider>
                </div>
            </div>
        </div>
    );
};

// CSS-in-JS Styles
const styles = {
    heading: {
        fontSize: '35px',
        textAlign: 'center',
        marginBottom: '30px',
    },
    imageContainer: {
        padding: '30px',
        margin: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        height: '120px',               // Set image height to be equal to width
        width: '120px',                // Set width to make the image a circle
        backgroundColor: '#fff',       // Background color
        border: '1px solid #000',      // Optional border
        margin: '0px 30px',            // Horizontal margin for spacing
        borderRadius: '50%',           // Make the image circular
        objectFit: 'cover',            // Ensure the image covers the container and maintains aspect ratio
    },
};

export default Aerospacepartnerscompany;
