

import React, { useEffect, useState, useRef } from 'react';
import ToolDesignBanner from './ToolDesignBanner';


import 'react-image-lightbox/style.css'; // Import the lightbox styles
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faCogs, faUserGraduate } from '@fortawesome/free-solid-svg-icons';
import Slider from 'react-slick';




const PCMobileApplications = () => {
    const [toggle, setToggle] = useState(1);
    const [navbarHeight, setNavbarHeight] = useState(2); // Default navbar height
    const [tabVR, setTabVR] = useState(2);
    const [tabPages, setTabPages] = useState(1); // For new tab group
    const [mainTab, setMainTab] = useState(2);
    function updateTabsVR(num) {
        setTabVR(num);
    }

    function updateToggle(id) {
        setToggle(id);
    }
    const updateMainTabs = (tabIndex) => {
        setMainTab(tabIndex);
    };




    // Create a ref for the show-the-content container
    const contentRef = useRef(null);

    // Function to update sub-tabs and scroll smoothly
    const handleSubTabClick = (tabNumber) => {
        updateSubTabs(tabNumber); // Your existing function to update sub-tabs

        // Scroll to the show-the-content container with an offset
        setTimeout(() => {
            if (contentRef.current) {
                const offset = 180; // Adjust this value to control how much of the top you want to show
                const elementPosition = contentRef.current.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: elementPosition - offset,
                    behavior: 'smooth',
                });
            }
        }, 0);
    };




    const updateSubTabs = (tabIndex) => {
        setSubTab(tabIndex);
    };

    const tabContentRef = useRef(null);

    const handleTabClick = (tabIndex) => {
        // Scroll to the respective tab content section
        if (tabContentRef.current) {
            tabContentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };




    const [subTab, setSubTab] = useState(5);  // Default sub tab

    const contentRefs = {
        tab5: useRef(null),
        tab2: useRef(null),
        tab3: useRef(null),
    };

    const scrollToTop = (tabId) => {
        if (contentRefs[tabId] && contentRefs[tabId].current) {
            contentRefs[tabId].current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo(0, 0);

        // Calculate navbar height
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            setNavbarHeight(navbar.offsetHeight);
        }
    }, []);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                },
            },
        ],
    };

    return (
        <div style={{ backgroundColor: 'white' }}>

            <div>


                <div className={toggle === 1 ? 'show-the-content' : 'dont-show-content'}>
                    <div>
                        {/* Main Tabs */}


                        {/* Sub Tabs */}
                        <div className="reCreateTabs  dfs all-data-tabs" style={{

                            top: `${navbarHeight + 100}px`,
                            backgroundColor: '#fff',
                            padding: '10px 0',
                            zIndex: 998,
                         }}>
                            <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, width:'100%' }}>
                                <li
                                    onClick={() => handleSubTabClick(5)}
                                    style={{
                                        fontSize: '20px',
                                        fontWeight: '800',
                                        padding: '10px 50px',
                                        backgroundColor: subTab === 5 ? '#0a84a0' : 'rgb(10 132 160)',
                                        color: subTab === 5 ? 'orange' : 'black',
                                        cursor: 'pointer',
                                        borderRadius: '15px',
                                        flex: 1, // Distribute space evenly
                                    }}
                                >
                                    TECHNO WEBINAR
                                </li>
                                <li
                                    onClick={() => handleSubTabClick(6)}
                                    style={{
                                        fontSize: '20px',
                                        fontWeight: '800',
                                        padding: '10px 50px',
                                        backgroundColor: subTab === 6 ? '#0a84a0' : 'rgb(10 132 160)',
                                        color: subTab === 6 ? 'orange' : 'black',
                                        cursor: 'pointer',
                                        borderRadius: '15px',
                                        flex: 1, // Distribute space evenly
                                    }}
                                >
                                    WORKSHOP
                                </li>
                                <li
                                    onClick={() => handleSubTabClick(7)}
                                    style={{
                                        fontSize: '20px',
                                        fontWeight: '800',
                                        padding: '10px 50px',
                                        backgroundColor: subTab === 7 ? '#0a84a0' : 'rgb(10 132 160)',
                                        color: subTab === 7 ? 'orange' : 'black',
                                        cursor: 'pointer',
                                        borderRadius: '15px',
                                        flex: 1, // Distribute space evenly
                                    }}
                                >
                                    CERTIFICATION
                                </li>
                                <li
                                    onClick={() => handleSubTabClick(4)}
                                    style={{
                                        fontSize: '20px',
                                        fontWeight: '800',
                                        padding: '10px 50px',
                                        backgroundColor: subTab === 4 ? '#0a84a0' : 'rgb(10 132 160)',
                                        color: subTab === 4 ? 'orange' : 'black',
                                        cursor: 'pointer',
                                        borderRadius: '15px',
                                        flex: 1, // Distribute space evenly
                                    }}
                                >
                                    INTERNSHIP
                                </li>


                            </ul>
                        </div >



                        {/* Content Sections - Main Tab 5 (Tool and Fixture Design) */}


                        {/* Content Sections - Main Tab 2 (Virtual Robotics) */}
                        {mainTab === 2 && (
                            <>
                                {mainTab === 2 && subTab === 5 && (
                                    <div ref={contentRef} className="show-the-content">
                                        <h1>Hello</h1>
                                    </div>
                                )}
                                {mainTab === 2 && subTab === 6 && (
                                    <div ref={contentRef} className="show-the-content">
                                        <h1>Hello</h1>
                                    </div>
                                )}
                                {mainTab === 2 && subTab === 7 && (
                                    <div ref={contentRef} className="show-the-content">
                                        {/* Virtual Robotics - Certification */}
                                        <h1>Hello</h1>
                                    </div>
                                )}
                                {mainTab === 2 && subTab === 4 && (
                                    <div ref={contentRef} className="show-the-content">
                                        {/* Virtual Robotics - Internship */}
                                        {/* <Vurtualroboticsdata /> */}
                                        <h1>Hello</h1>
                                    </div>
                                )}


                            </>
                        )}

                        {/* Content Sections - Main Tab 3 (Digital Factory Solution) */}

                    </div>

                </div>



            </div>

            <style>
                {`
            .show-the-content {
              display: block;
            }

            .dont-show-content {
              display: none;
            }

            h1, h2, h3, h4, h5, h6, p {
              font-family: urbanist, serif;
            }

            .reCreateTabs ul {
              display: flex;
              justify-content: center;
              list-style: none;
              padding: 0;
              margin: 0;
              flex-wrap: wrap;
            }

            .reCreateTabs ul li {
              display: inline-block;
              padding: 10px 20px;
              font-size: 16px;
              background-color: black;
              border-radius: 10px;
              color: white;
              margin: 5px;
              cursor: pointer;
              text-align: center;
            }

            .reCreateTabs ul li:hover {
              color: orange;
              background-color: gray;
            }

            /* Responsive Styles */
            @media (max-width: 768px) {
              .reCreateTabs ul li {
                font-size: 14px;
                padding: 8px 15px;
              }
            }

            @media (max-width: 480px) {
              .reCreateTabs ul li {
                font-size: 12px;
                padding: 6px 10px;
              }

              .reCreateTabs ul {
                flex-direction: column;
                // align-items: center;
              }
            }

             @media (max-width: 600px) {
    .reCreateTabs ul {
      flex-direction: column; /* Stack tabs vertically on small screens */
      padding: 0; /* Remove any extra padding */
    }

    .reCreateTabs ul li {
      font-size: 18px !important; /* Make the font smaller */
      padding: 16px 15px !important; /* Reduce padding to make the tab smaller */
    }
  }

ul {
  list-style-type: none; /* Removes bullet points */
  margin: 0; /* Removes any default margin */
  padding: 0; /* Removes any default padding */
}


              
        `}
            </style>
        </div>
    );
};

export default PCMobileApplications;
