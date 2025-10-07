import React from 'react';
import bg1 from '../img/envision/explorejob/mechanicaljob.jpg';
import bg2 from '../img/envision/explorejob/itjob.jpg';
import bg3 from '../img/envision/explorejob/digitaljob.jpg';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';

const ScrollAutoplayCards = () => {
    const navigate = useNavigate();

    const cards = [
        {
            title: 'Mechanical Engineering',
            image: bg1,
            navigateTo: '/mechanicalHiringpage',
        },
        {
            title: 'Information Technology',
            image: bg2,
            navigateTo: '/ithiringpage',
        },
        {
            title: 'Digital Graphic Multimedia',
            image: bg3,
            navigateTo: '/digitalmarketinpage',
        },
        {
            title: 'Digital Graphic Multimedia',
            image: bg3,
            navigateTo: '/digitalmarketinpage',
        },
    ];

    // Slick slider settings
    const settings = {
        autoplay: true,
        autoplaySpeed: 3000,  // Set to 3 seconds for autoplay
        arrows: false,
        centerMode: true,
        centerPadding: "40px", // Adjust this value for more or less space around the center card
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: "30px", // Adjust padding for smaller screens
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: "20px", // Adjust padding for smaller screens
                },
            },
        ],
    };
    

    return (
        <div style={{ marginTop: '90px', textAlign: 'center' }}>
            <h1>
                <span style={{ color: 'rgb(5, 134, 162)' }}>Explore</span> Opportunities
            </h1>

            <div className="slider-container">
                {/* Using Slick Slider here */}
                <Slider {...settings}>
                    {cards.map((card, index) => (
                        <div className="card" key={index}>
                            <h2>{card.title}</h2>
                            <div className="card-image">
                                <img src={card.image} alt={card.title} />
                            </div>
                            <div className="card-hover-content">
                                <i
                                    className="fas fa-arrow-right"
                                    onClick={() => navigate(card.navigateTo)}
                                />
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            <style jsx>{`
    .slider-container {
        position: relative;
        width: 80%;
        height: 70%;
        margin: 0 auto;
    }

    .card {
        height: 300px;
        width: 280px !important;
        background-color: #f0f0f0;
        border-radius: 8px;
        overflow: hidden;
        text-align: center;
        flex-shrink: 0;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        margin: 17px 10px; /* Add gap between cards */
    }

    .card:hover {
        transform: scale(1.05);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
    }

    .card h2 {
        font-size: 18px;
        color: rgb(5, 134, 162);
        margin: 0;
        position: absolute;
        bottom: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
    }

    .card-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
    }

    .card-hover-content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        visibility: hidden;
        opacity: 0;
        transition: visibility 0s, opacity 0.3s linear;
    }

    .card:hover .card-hover-content {
        visibility: visible;
        opacity: 1;
    }

    .card-hover-content i {
        font-size: 24px;
        color: #fff;
        cursor: pointer;
        background-color: rgb(5, 134, 162);
        border-radius: 50%;
        padding: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
`}</style>

        </div>
    );
};

export default ScrollAutoplayCards;
