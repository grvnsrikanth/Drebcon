import React from 'react';

// Import images
import galleryImg1 from '../img/envision/homeservices/aboutdrebcorn.jpg';

const Homepagedatacontent = () => {
    return (
        <section 
            style={{ 
                width: '100vw', 
                height: '100vh', // Full viewport height
                display: 'flex',
                alignItems: 'center', // Center vertically
                justifyContent: 'center', // Center horizontally
                marginTop:'100px',
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 d-flex justify-content-center">
                        {/* Full-Width Card */}
                        <div 
                            className="card shadow-lg d-flex flex-row align-items-center"
                            style={{
                                borderRadius: '15px',
                                backgroundColor: '#fff',
                                width: '100%', // Increased width
                                height: '450px', // Increased height
                                display: 'flex',
                                flexDirection: 'row',
                                padding: '50px',
                                boxSizing: 'border-box'
                            }}
                        >
                            {/* Image Section */}
                            <div className="col-md-4 text-center">
                                <img
                                    src={galleryImg1}
                                    alt="gallery"
                                    className="img-fluid rounded-circle"
                                    style={{
                                        width: '318px',
                                        height: '310px',
                                        objectFit: 'cover',
                                        // border: '5px solid rgb(254 153 0)',
                                        marginTop:'-155px'
                                    }}
                                />
                            </div>

                            {/* Content Section */}
                            <div className="col-md-8">
                                <h2 style={{ 
                                    color: 'rgb(254 153 0)', 
                                    fontSize: '36px', 
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    DREBCON
                                </h2>
                                <ul style={{ fontSize: '20px', textAlign: 'justify', paddingLeft: '30px', color:'#000' }}>
                                    <li>
                                        Built with each resource with an average of 25+ years of experience working with 200+ clients in 10 countries.
                                    </li>
                                    <li>
                                        Led by reputed experts and advisors with a proven track record across diverse sectors.
                                    </li>
                                    <li>
                                        Driven by years of expertise and a customer-centric vision.
                                    </li>
                                </ul>
                            </div>
                        </div>
                        {/* End of Full-Width Card */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Homepagedatacontent;
