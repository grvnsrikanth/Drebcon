
import React from "react";
import Slider from "react-slick";

import employeeTestimonyOne from '../img/employee-pic-one.jpg';

const WhatOtherLearnersSaying = () => {
    const seminorSliderss = {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        infinite: true,
        dots: false,
        autoplaySpeed: 2000000,
        lazyLoad: 'ondemand',
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 900,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: false,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: false,
                },
            },
        ],
    };

    return (
        <section className="d-flex align-items-center justify-content-center" style={{ margin: "150px 0" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-11">
                        <h1
                            style={{
                                fontSize: "40px",
                                fontWeight: "600",
                                marginTop: "74px",
                                color: "black",
                                marginBottom: "40px",
                                textAlign: "left",
                            }}
                        >
                            What Other Learner's are Saying
                        </h1>

                        <div className="logo-sliders">
                            <Slider {...seminorSliderss}>
                                <div className="roster mb-3" >
                                    <div className="col-lg-12 mb-4">
                                        <img
                                            src={employeeTestimonyOne}
                                            alt="Testimonial"
                                            style={{ borderRadius: "100%", width: "100px", height: "100px" }}
                                        />
                                    </div>
                                    <div className="col-lg-12 mb-4">
                                        <p style={{ fontSize: "16px", fontFamily: "Lato, sans-serif" }}>
                                            "IIA turning point Learning Institute has been instrumental in shaping my professional skills. The training sessions were well-structured, and each concept was broken down in a way that made learning easy and engaging. I truly appreciate the team at IIA for their guidance, which has prepared me to excel in my industry."
                                        </p>
                                    </div>
                                </div>

                                <div className="roster mb-3" >
                                    <div className="col-lg-12 mb-4">
                                        <img
                                            src={employeeTestimonyOne}
                                            alt="Testimonial"
                                            style={{ borderRadius: "100%", width: "100px", height: "100px" }}
                                        />
                                    </div>
                                    <div className="col-lg-12 mb-4">
                                        <p style={{ fontSize: "16px" }}>
                                            "I am incredibly grateful to IIA Learning Institute for such valuable training. The practical skills and insights I gained from the sessions have given me a competitive edge. The instructors were incredibly supportive and made sure I mastered each skill. Thank you for setting me up for success!"
                                        </p>
                                    </div>
                                </div>

                                <div className="roster mb-3" >
                                    <div className="col-lg-12 mb-4">
                                        <img
                                            src={employeeTestimonyOne}
                                            alt="Testimonial"
                                            style={{ borderRadius: "100%", width: "100px", height: "100px" }}
                                        />
                                    </div>
                                    <div className="col-lg-12 mb-4">
                                        <p style={{ fontSize: "16px" }}>
                                            "IIA Learning Institute gave me the confidence to take on new challenges in my field. The instructors were experts in their areas and made every session informative and enjoyable. Their support and training have been invaluable in my journey, and I can't thank IIA enough for helping me reach this level."
                                        </p>
                                    </div>
                                </div>

                                <div className="roster mb-3" >
                                    <div className="col-lg-12 mb-4">
                                        <img
                                            src={employeeTestimonyOne}
                                            alt="Testimonial"
                                            style={{ borderRadius: "100%", width: "100px", height: "100px" }}
                                        />
                                    </div>
                                    <div className="col-lg-12 mb-4">
                                        <p style={{ fontSize: "16px", fontFamily: "Lato, sans-serif" }}>
                                            "I am so thankful for my experience at IIA Learning Institute. The practical, hands-on training and the instructors' guidance allowed me to fully develop the skills I needed. I now feel well-prepared to make an impact in my career, and I owe it to the fantastic training I received at IIA!"
                                        </p>
                                    </div>
                                </div>

                                <div className="roster mb-3" >
                                    <div className="col-lg-12 mb-4">
                                        <img
                                            src={employeeTestimonyOne}
                                            alt="Testimonial"
                                            style={{ borderRadius: "100%", width: "100px", height: "100px" }}
                                        />
                                    </div>
                                    <div className="col-lg-12 mb-4">
                                        <p style={{ fontSize: "16px", fontFamily: "Lato, sans-serif" }}>
                                            "Thank thank you, IIA Learning Institute, for providing such a thorough and practical training experience. The hands-on approach helped me gain real-world skills that I can directly apply in my career. The instructors' expertise made all the difference, and I feel confident moving forward because of the training I received here."
                                        </p>
                                    </div>
                                </div>
                            </Slider>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .roster {
                    border: 1px solid #ddd;
                    padding: 20px;
                    background-color: #f9f9f9;
                    min-height: 35vh;
                }
                .logo-sliders img {
                    display: block;
                    margin: 0 auto;
                }
            `}</style>
        </section>
    );
};

export default WhatOtherLearnersSaying;
