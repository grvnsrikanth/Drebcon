import React, { useState } from "react";

const SkilledUniversitiesVR = () => {
    const [showMore, setShowMore] = useState(false);

    // Toggle visibility of hidden features
    const toggleShowMore = () => {
        setShowMore(!showMore);
    };

    return (

        <div className="container "> {/* Adjusted column width to 11 */}

            <div className="row  d-flex justify-content-center" style={{marginTop:'77px'}}>
                <div className="col-md-12">
                    <h4 style={{ fontWeight: 'bold',paddingBottom:'50px',textAlign:'left' }}>7+ Skills Covered</h4>


                    <ul className="col-md-12 d-flex flex-wrap justify-content-left">
                        <li className="col-md-4">
                            <p className="tick-mark">Planning and techniques    </p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Problem-Solving in Robotics  </p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Validation  </p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Kinematics</p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Path Planning   </p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Quality Control   </p>
                        </li>
                        <li className="col-md-4">
                            <p className="tick-mark">Tool Testing and Validation Procedures</p>
                        </li>
                    </ul>
                </div>
            </div>
            <style>
                {`
                    /* Common styles for tick-mark items */
                    .tick-mark {
                        font-size: 16px;
                        text-align: justify;
                        text-indent: -28px;
                        margin-bottom: 20px;
                        padding-left: 40px;
                        position: relative;
                        font-family: 'Roboto';
                    }

                    /* Tick mark styling */
                    .tick-mark::before {
                        content: "✓";
                        color: #164485;
                        font-weight: bold;
                        margin-right: 10px;
                        padding: 5px;
                        border-radius: 50%;
                        display: inline-block;
                        position: absolute;
                        left: 0;
                        top: 0;
                        transform: translateY(-5%);
                        line-height: 1.2;
                        font-size: 20px;
                    }

                    /* Flexbox layout tweaks */
                    ul {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                    }

                    li {
                        margin-bottom: 10px;
                    }

                    @media (max-width: 768px) {
                        .tick-mark {
                            font-size: 14px;
                        }
                    }
                `}
            </style>
        </div>



    );
};

export default SkilledUniversitiesVR;
