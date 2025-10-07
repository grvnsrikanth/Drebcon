import React, { useState } from "react";
import candidate1 from "../img/tierone-images/comalu.PNG";
import candidate2 from "../img/tierone-images/ebz.PNG";
import candidate3 from "../img/tierone-images/escd.PNG";
import candidate4 from "../img/tierone-images/fft.PNG";
import candidate5 from "../img/tierone-images/hirotoic.PNG";
import candidate6 from "../img/tierone-images/thysers.PNG";
import candidate7 from "../img/tierone-images/vdl.PNG";
import candidate8 from "../img/tierone-images/west-ru.PNG";

const CompanyHiringSectionDFS = () => {
    // State to toggle view more
    const [showMore, setShowMore] = useState(false);

    // Function to toggle the view more button
    const toggleShowMore = () => {
        setShowMore(!showMore);
    };

    return (
        <div className="container" style={{marginBottom:'70px'}}>
            <div className="row justify-content-center">
                <div className="col-md-12">
                    {/* Heading */}
                    <h3 className="mb-4" style={{ fontSize: "40px", textAlign: "left",marginTop:'50px'  }}>
                        <span style={{color:'rgb(243 172 4)'}}>Companies Hiring</span> Digital Facilities Solution
                    </h3>

                    {/* First row of images */}
                    <div className="row text-center mt-5">
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate6} alt="Candidate 1" className="img-fluid" />
                        </div>
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate2} alt="Candidate 2" className="img-fluid" />
                        </div>
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate3} alt="Candidate 3" className="img-fluid" />
                        </div>
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate4} alt="Candidate 4" className="img-fluid" />
                        </div>
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate7} alt="Candidate 5" className="img-fluid" />
                        </div>
                        <div className="col-md-2 col-6 mb-3">
                            <img src={candidate8} alt="Candidate 6" className="img-fluid" />
                        </div>
                    </div>

                    {/* Add more rows for additional images if needed */}
                </div>
            </div>
        </div>
    );
};

export default CompanyHiringSectionDFS;
