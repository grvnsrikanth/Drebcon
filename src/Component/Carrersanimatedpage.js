import React, { useRef, useEffect } from 'react';

const Carrersanimatedpage = () => {
    const timelineRef = useRef(null);

    const scrollLeft = () => {
        if (timelineRef.current) {
            timelineRef.current.scrollBy({
                left: -300, // Scroll left by 300px (width of a card)
                behavior: 'smooth',
            });
        }
    };

    const scrollRight = () => {
        if (timelineRef.current) {
            timelineRef.current.scrollBy({
                left: 300, // Scroll right by 300px (width of a card)
                behavior: 'smooth',
            });
        }
    };

    useEffect(() => {
        const timeline = timelineRef.current;
        const items = timeline.querySelectorAll('li');

        // Function to toggle classes on scroll
        const handleScroll = () => {
            items.forEach((item, index) => {
                const offset = item.getBoundingClientRect().left;
                if (offset > 0 && offset < window.innerWidth) {
                    // Adjust position as item becomes visible in viewport
                    if (index % 2 === 0) {
                        item.style.transform = 'translateY(-30px)'; // Move to top
                    } else {
                        item.style.transform = 'translateY(30px)'; // Move to bottom
                    }
                }
            });
        };

        // Add scroll event listener
        timeline.addEventListener('scroll', handleScroll);

        return () => {
            // Cleanup scroll event listener
            timeline.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <style>
                {`
.timeline-container::-webkit-scrollbar {
    width: 10px; /* Scrollbar width */
    height: 10px; /* Scrollbar height */
}

.timeline-container::-webkit-scrollbar-thumb {
    background-color: rgb(5, 134, 162); /* Red scrollbar thumb color */
    border-radius: 4px; /* Rounded corners for the thumb */
    border: 2px solid #ffffff; /* Optional: space between scrollbar and track */
}

.timeline-container::-webkit-scrollbar-track {
    background-color: #f0f0f0; /* Light gray background of the track */
    border-radius: 4px;
}
              .key-recog {
    background: #F7F9FF;
    background-image: url('#');
    background-size: cover; /* Ensure the background image covers the full container */
    background-position: center; /* Center the background image */
    background-repeat: no-repeat; /* Prevent background image repetition */
    width: 100%; /* Ensure full width of the page */

    padding: 54px 160px;
    margin-top: 80px;
}


                    .container {
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 0 15px;
                    }

                    .key-timeline {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        flex-direction: column;
                    }

                    .timeline-container {
                        overflow-x: auto; /* Horizontal scrolling enabled */
                        overflow-y: hidden; /* Hide vertical overflow */
                        width: 100%; /* Full width of container */
                        padding-bottom: 50px; /* To ensure no cutoff at the bottom */
                        max-width: calc(550px * 3); /* Show only 3 cards at a time */
                        padding-top: 132px;
                        margin-top: -240px;
                    }

                    .timeline {
                        display: flex;
                        justify-content: flex-start;
                        gap: 20px;
                        margin: 0;
                        padding: 0;
                    }

                    .timeline li {
    min-width: 300px; /* Adjust the size of the timeline items */
    background-color: #ffffff;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    padding: 20px;
    position: relative;
    display: inline-block;
    transition: transform 0.5s ease; /* Add smooth transition */
    border: 2px solid #330867; /* Add a solid border with block color */
}


                    /* Alternating above and below line */
                    .timeline li:nth-child(odd) {
                        transform: translateY(-130px); /* Move odd items above */
                    }

                    .timeline li:nth-child(even) {
                        transform: translateY(30px); /* Move even items below */
                    }

                    .just-date p {
                        margin: 0;
                        font-size: 1.1rem;
                        color: #555;
                    }

                    // .show-info.circle {
                    //     position: absolute;
                    //     left: -10px;
                    //     top: 10px;
                    //     width: 15px;
                    //     height: 15px;
                    //     background-color: #fff;
                    //     border-radius: 50%;
                    // }

                    .arrows {
                        display: flex;
                        justify-content: space-between;
                        margin-top: 30px;
                        width: 100%;
                        padding: 0 15px;
                    }

                    .arrow {
                        background-color: transparent;
                        border: 1px solid #007BFF;
                        padding: 10px 20px;
                        font-size: 1rem;
                        color: #007BFF;
                        cursor: pointer;
                    }

                    .arrow__prev.disabled,
                    .arrow__next.disabled {
                        cursor: not-allowed;
                        opacity: 0.5;
                    }
                        
                `}
            </style>

            <div className="row-fluid-wrapper row-depth-1 row-number-15">
                <div className="row-fluid">
                    <div className="span12 widget-span widget-type-custom_widget" style={{}} data-widget-type="custom_widget" data-x="0" data-w="12">
                        <div id="hs_cos_wrapper_module_1643701990516452" className="hs_cos_wrapper hs_cos_wrapper_widget hs_cos_wrapper_type_module" style={{}} data-hs-cos-general-type="widget" data-hs-cos-type="module">
                            <section className="key-recog">
                                <div className="container">
                                    <div className="row">

                                        <div className="col-lg-5">
                                            <div className="key-detail-head" style={{ marginTop: '140px' }}>
                                                <h1 style={{
                                                    background: 'linear-gradient(90deg, #330867 0%, #00a3da 100%)',
                                                    WebkitBackgroundClip: 'text',
                                                    color: 'transparent'
                                                }}>
                                                    Key Recognitions
                                                </h1>
                                            </div>


                                        </div>
                                        <div className="key-timeline">
                                            <div className="col-lg-7">
                                                <div className="timeline-container">
                                                    <ul className="timeline" ref={timelineRef}>
                                                        <li>
                                                            <div className="just-date">
                                                                <p>Nasscom Spotlight awards 2023-24-Best in Class E R&D Workforce</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>ET Now Progressive Places to Work 2023-This covers data transformation, governance, visualization and analytics to enable decision making</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>Best E-Learning Strategy Award from L&D Confex, Bangalore Chapter</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>1st prize in the CII Telangana Rising Stars of HR Competition, Super 20s Category</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>Envision received the Tech Company of the Year Award 2024, presented by Entrepreneur India</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>Lifetime Achievement Award Conferred To Dr. B.V.R. Mohan Reddy By Dataquest</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>Jury Choice Winner For Aviation Innovation By Aegis Graham Bell Awards</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>

                                                        <li>
                                                            <div className="just-date">
                                                                <p>Recognized by Zinnov Zones for Engineering R&D Services 2023</p>
                                                            </div>
                                                            <span className="show-info circle"></span>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <div className="arrows">
                                <button className="arrow arrow__prev" onClick={scrollLeft}>
                                    Scroll left
                                </button>
                                <button className="arrow arrow__next" onClick={scrollRight}>
                                    Scroll right
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Carrersanimatedpage;
