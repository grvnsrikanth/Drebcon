import React, { useState, useRef } from "react";
import bg1 from "../img/envision/carrers/voicimges/employe1.JPG";
import bg2 from "../img/envision/carrers/voicimges/employee2.JPG";
import bg3 from "../img/envision/carrers/voicimges/employee3.JPG";
import bg4 from "../img/envision/carrers/voicimges/employee4.JPG";

import video1 from "../img/7945129-hd_1920_1080_25fps.mp4"; // Adjust the path to your video file
const Carrersscrollcards = () => {
    const [playingCards, setPlayingCards] = useState({}); // State to track play/pause for each card
    const [activeCard, setActiveCard] = useState(null); // State for the card that is playing
    const scrollContainerRef = useRef(null); // Reference for the scrollable container
    const [visibleCards, setVisibleCards] = useState([0, 1, 2, 3]); // Indexes of the visible cards

    // Toggle play/pause for a specific card
    const togglePlayPause = (cardId) => {
        setPlayingCards((prevState) => ({
            ...prevState,
            [cardId]: !prevState[cardId], // Toggle the state for the clicked card
        }));
        setActiveCard(cardId); // Set the active card to show the popup
    };

    // Close the video popup
    const closePopup = () => {
        setActiveCard(null); // Reset active card
    };

    const cards = [
        {
            id: "card1",
            img: bg1,
            name: "Mike",
            title: "Chief Technology Officer",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        {
            id: "card2",
            img: bg2,
            name: "Jane",
            title: "Head of Operations",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        {
            id: "card3",
            img: bg3,
            name: "Sara",
            title: "Product Manager",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        {
            id: "card4",
            img: bg4,
            name: "John",
            title: "Development Lead",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        {
            id: "card5",
            img: bg2,
            name: "Jane",
            title: "Head of Operations",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
    ];

    // Scroll up or downs and the following code formates  
    const scroll = (direction) => {
        const maxCards = cards.length;
        const scrollAmount = 1; // Number of cards to load per scroll

        setVisibleCards((prevVisibleCards) => {
            let newCards = [...prevVisibleCards];

            if (direction === "up") {
                newCards = newCards.map((cardIndex) =>
                    cardIndex === 0 ? maxCards - 1 : cardIndex - 1
                );
            } else if (direction === "down") {
                newCards = newCards.map((cardIndex) =>
                    cardIndex === maxCards - 1 ? 0 : cardIndex + 1
                );
            }

            return newCards;
        });
    };

    return (
        <div>
            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(5 134 162)" }}>More such </span> Voices
            </h1>

            <div className="scroll-wrapper">
                <div className="two-side-cards-container" ref={scrollContainerRef}>
                    {visibleCards.map((index) => {
                        const card = cards[index];
                        return (
                            <div key={card.id}>
                                <div className="card">
                                    <div className="card-image">
                                        <img src={card.img} alt={card.title} />
                                        <div className="button-container">
                                            <button
                                                className="play-pause-btn"
                                                onClick={() => togglePlayPause(card.id)}
                                                style={{
                                                    backgroundColor: playingCards[card.id]
                                                        ? "rgb(13 132 152)"
                                                        : "rgb(13 132 152)",
                                                }}
                                            >
                                                <i
                                                    className={`fa ${playingCards[card.id] ? "fa-pause" : "fa-play"}`}
                                                ></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <h1>{card.name}</h1>
                                <p style={{ textAlign: "left" }}>{card.title}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Arrow buttons below the cards */}
                <div className="scroll-btn-container">
                    <button className="scroll-btn left" onClick={() => scroll("up")}>
                        &#8249;
                    </button>
                    <button className="scroll-btn right" onClick={() => scroll("down")}>
                        &#8250;
                    </button>
                </div>
            </div>

            {/* Video Popup */}
            {activeCard && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div
                        className="popup-content"
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the popup
                    >
                        <video controls autoPlay width="100%">
                            <source
                                src={video1} // Use the imported video here
                                type="video/mp4"
                            />
                            Your browser does not support the video tag.
                        </video>
                        <button className="close-btn" onClick={closePopup}>
                            &times;
                        </button>
                    </div>
                </div>
            )}


            <style jsx>{`
            .button-container{
              position: absolute;
                 top: 42%;
          left: 42%;
            
            }
        .scroll-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-direction: column;
        }

        .scroll-btn-container {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 20px;
        }

        .scroll-btn {
          font-size: 24px;
          padding: 10px;
          background-color: rgb(5 133 154);
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          transition: background-color 0.3s ease;
          height: 50px;
          width: 50px;
        }

        .scroll-btn:hover {
          background-color: rgb(237 207 57);
        }

        .scroll-btn.left {
          margin-right: 10px;
        }

        .scroll-btn.right {
          margin-left: 10px;
        }

        .two-side-cards-container {
          display: flex;
          flex-direction: row;
          gap: 30px;
          padding: 20px;
          overflow-x: auto;
          max-width: 100vw;
        }

        .card {
          width: 300px;
          height: 285px;
          text-align: center;
          background-color: #f0f0f0;
          border-radius: 8px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
        }

        .card-image {
          width: 100%;
          height: 100%;
        }

        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 8px;
        }

        .play-pause-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background-color: rgb(13 132 152);
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 20px;
          transition: background-color 0.3s ease;
          
        }

        .play-pause-btn:hover {
          background-color: rgb(237 207 57);
        }

        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

       .popup-content {
    position: relative;
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    width: 80%; /* Adjust the width as needed */
    max-width: 1000px; /* Limit the maximum width */
    height: 80%; /* Adjust the height as needed */
    max-height: 800px; /* Limit the maximum height */
    overflow: hidden; /* Prevent overflow */
}


        .close-btn {
          position: absolute;
          top: -4px;
          right: -1px;
          background: none;
          border: none;
          font-size: 40px;
          color: black;
          cursor: pointer;
        }

        .close-btn:hover {
          color: red;
        }
      `}</style>
        </div>
    );
};

export default Carrersscrollcards;
