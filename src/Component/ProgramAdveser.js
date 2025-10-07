

import React from "react";
import reac from "../img/our-team/ccr.png";
import { FaLinkedin, FaFacebookF, FaTwitter, FaGooglePlusG } from "react-icons/fa"; // Import icons

const CourseAdvisorSlider = () => {
    return (
        <div>
            <div className="container">
                <div className="row d-flex justify-content-center">
                    <div className="col-md-11">
                        {/* Updated style to align text to the left */}
                        <h1 style={{textAlign:'left'}}>Program Advisors </h1>
                        
                        <div className="row d-flex justify-content-center">
                            <div className="col-md-10">
                                <div
                                    className="row"
                                    style={{
                                        border: "1px solid #f2f3f5",
                                        borderBottom: "8px solid rgb(17, 121, 239)",
                                        height:'30vh',
                                        boxShadow: "5px 5px 7px #c6d2dd",
                                        
                                    }}
                                >
                                    <div className="col-md-3">
                                        <div>
                                            <img
                                                src={reac}
                                                alt="Chandrashekhar Reddy"
                                                
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-9 mt-5">
                                        <div style={{  }}>
                                            <h2 >Chandrashekhar Reddy</h2>
                                            <p style={{  }}>
                                                CCS REDDY, an award-winning researcher in the mathematical foundations of
                                                data science, is the Frederick L. Hovde Dean of the College of Science
                                                at Purdue University and was named the 2018 Distinguished Lecturer in
                                                Data Science by the IEEE.
                                            </p>
                                            <div className="social-icons" style={{}}>
                                                <a
                                                    href="https://www.linkedin.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        marginRight: "15px",
                                                        color: "#0e76a8",
                                                        fontSize: "20px",
                                                    }}
                                                >
                                                    <FaLinkedin />
                                                </a>
                                                <a
                                                    href="https://www.facebook.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        marginRight: "15px",
                                                        color: "#3b5998",
                                                        fontSize: "20px",
                                                    }}
                                                >
                                                    <FaFacebookF />
                                                </a>
                                                <a
                                                    href="https://twitter.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        marginRight: "15px",
                                                        color: "#1da1f2",
                                                        fontSize: "20px",
                                                    }}
                                                >
                                                    <FaTwitter />
                                                </a>
                                                <a
                                                    href="https://plus.google.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        marginRight: "15px",
                                                        color: "#db4437",
                                                        fontSize: "20px",
                                                    }}
                                                >
                                                    <FaGooglePlusG />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <style>
                {`
                    .social-icons a {
                        text-decoration: none;
                        transition: transform 0.3s ease;
                    }
                    .social-icons a:hover {
                        transform: scale(1.2);
                    }
                `}
            </style>
        </div>
    );
};

export default CourseAdvisorSlider;
