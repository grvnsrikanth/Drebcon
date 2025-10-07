import React from 'react';

const InnovationStudycases = () => {
    return (
        <div
            id="hs_cos_wrapper_widget_1719385527960"
            className="hs_cos_wrapper hs_cos_wrapper_widget hs_cos_wrapper_type_module"
        >
            <div className="innovation-case-studies">
                <div className="container">
                    <div className="row"> {/* Bootstrap row for the grid */}
                        
                        {/* Vision Block */}
                        <div className="col-6"> {/* Bootstrap column for 2 cards side by side */}
                            <div className="intelli-solution-block">
                                <div className="content-overlay">
                                    <h3 style={{color:'#fff'}}>Vision</h3>
                                    <p>
                                        A collaborative workplace that supports diverse thinking and
                                        inspires talented people to reach their potential.
                                    </p>
                                </div>
                               
                                <img
                                    src="#"
                                    alt="vision"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {/* Mission Block */}
                        <div className="col-6"> {/* Bootstrap column for 2 cards side by side */}
                            <div className="intelli-solution-block">
                                <div className="content-overlay">
                                    <h3 style={{color:'#fff'}}>Mission</h3>
                                    <p>
                                        To create and sustain a workplace culture that values and
                                        promotes diversity, equity, and inclusion, ensuring that all
                                        associates feel welcomed, respected, and empowered to contribute
                                        their unique perspectives.
                                    </p>
                                </div>
                                <img
                                    src="#"
                                    alt="mission"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <style jsx>{`
                .intelli-solution-block {
                    position: relative;
                    text-align: center;
                    overflow: hidden;
                    border-radius: 10px;
                    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.1);
                    transition: transform 0.3s;
                }

                .intelli-solution-block:hover {
                    transform: scale(1.05);
                }

                .content-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.5);
                    color: #fff;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                    opacity: 0; /* Initially hidden */
                    transition: opacity 0.3s ease; /* Transition for opacity change */
                    z-index: 2; /* Ensure text overlay stays on top of image */
                }

                .intelli-solution-block:hover .content-overlay {
                    opacity: 1; /* Visible when hovered */
                }

                img {
                    width: 100%;
                    height: 250px; /* Set height to a fixed value */
                    object-fit: cover; /* Ensures the image covers the space without distortion */
                    display: block;
                    transition: transform 0.3s ease; /* Add a smooth transition for zoom */
                }

                .intelli-solution-block:hover img {
                    transform: scale(1.1); /* Zoom image on hover */
                }

                h3 {
                    font-size: 2rem;
                    font-weight: bold;
                    margin-bottom: 10px;
                    letter-spacing: 1px;
                }

                p {
                    font-size: 1rem;
                    line-height: 1.5;
                }
            `}</style>
        </div>
    );
};

export default InnovationStudycases;
