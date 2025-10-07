import React, { useState } from 'react';
import bg1 from '../img/envision/voiceofcoustmer/locationsimg.jpg'; // Adjust the path according to your project structure
import bg2 from '../img/envision/voiceofcoustmer/aero2banner.JPG'; // Adjust the path according to your project structure
import bg3 from '../img/envision/voiceofcoustmer/coomuncation.jpg'; // Adjust the path according to your project structure



import { FaPlay } from 'react-icons/fa'; // Import play icon from react-icons  

const TwosidesCards = () => {
    const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility Twosides WhoweareBanner.js, 

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div  style={{ marginTop: '90px' }}>
            <h1 style={{ textAlign:"center" }}>
                <span style={{ color: 'rgb(254 153 0)' }}> Voice of our  </span>Customers
            </h1>

            <div className="two-side-cards-container">
                <div className="custom-card right-card" onClick={openModal}>
                    {/* Text inside the card */}
                    <div className="card-text">
                        <p>Envision Asset Tracking and Management Solution transforms MRO productivity at AJW-Technique’s work floor</p> {/* Replace with your desired text */}
                    </div>
                    <img src={bg2} alt="Card Image 1" />
                    <div className="play-icon-container">
                        <FaPlay className="play-icon" />
                    </div>
                </div>

                <div className="custom-card right-card" onClick={openModal}>
                    {/* Text inside the card */}
                    <div className="card-text">
                        <p>European telecommunications providerA major European telecommunications provider</p> {/* Replace with your desired text */}
                    </div>
                    <img src={bg3} alt="Card Image 1" />
                    <div className="play-icon-container">
                        <FaPlay className="play-icon" />
                    </div>
                </div>

                <div className="custom-card right-card" onClick={openModal}>
                    {/* Text inside the card */}
                    <div className="card-text">
                        <p>A Dutch multinational creator of location technology</p> {/* Replace with your desired text */}
                    </div>
                    <img src={bg1} alt="Card Image 1" />
                    <div className="play-icon-container">
                        <FaPlay className="play-icon" />
                    </div>
                </div>
            </div>

            {/* Modal for video */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={closeModal}>X</button>
                        <video width="100%" controls autoPlay>
                            <source src="path_to_your_video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            )}

            <style jsx>{`
            
                .two-side-cards-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 50px;
                    padding: 20px;
                    flex-wrap: wrap;
                }

                .custom-card {
                    position: relative;
                    background-size: cover;
                    background-position: center;
                    border-radius: 8px;
                    width: 303px;
                    height: 360px;
                    text-align: center;
                    color: white;
                    overflow: hidden;
                    cursor: pointer;
                     opacity: 0.8;
                }

                /* Text inside the card */
                .card-text {
                    position: absolute;
                    top: 10px;  /* Adjust position as needed */
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 2; /* Ensure the text is above the image */
                    color: white;
                    font-size: 20px;
                    font-weight: bold;
                    text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.7); /* Optional: Adds text shadow for readability */
                    padding: 5px;
                    width:100%;
                }

                .custom-card img {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    opacity: 1;
                }
                    .custom-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.5); /* Adjust opacity and color here */
                    z-index: 1; /* Ensure the overlay is above the image but below the text */
                }

                .play-icon-container {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background-color: rgba(0, 0, 0, 0.5);
                    border-radius: 50%;
                    padding: 10px;
                    z-index: 1; /* Ensure the icon is above the image but below the text */
                }

                .play-icon {
                    font-size: 30px;
                    color: white;
                    cursor: pointer;
                }

                /* Modal styles */
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }

                .modal-content {
                    position: relative;
                    background-color: #fff;
                    padding: 20px;
                    width: 80%;
                    max-width: 800px;
                    border-radius: 8px;
                }

                .close-btn {
                    position: absolute;
                    top: 0px;
                    right: 0px;
                    background: transparent;
                    border: none;
                    color: black;
                    font-size: 24px;
                    cursor: pointer;
                }
//                     .customervoice::before {
//     content: '';
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     background-image: url('../img/envision/voiceofcoustmer/European telecommunications provider (1).webp'); /* Use the path from your assets */
//     background-size: cover;
//     background-position: center;
//     opacity: 0.5; /* Adjust as needed */
//     z-index: -1; /* Make sure the background is behind the text */
// }

            `}</style>
        </div>
    );
};

export default TwosidesCards;
