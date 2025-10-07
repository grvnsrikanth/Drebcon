import React, { useState } from "react";
import avionicsImg from "../img/envision/aerospace/tabsimages/tabsimge1.JPG";
import enginesImg from "../img/envision/aerospace/tabsimages/futuristic-time-machine.jpg";
import aeroStructuresImg from "../img/envision/aerospace/tabsimages/space-travel-collage-design.jpg";
import aeroInteriorsImg from "../img/envision/aerospace/tabsimages/futuristic-mean-transportation-ultra-modern-city.jpg";

const Engineeringpagetab = () => {
    const [activeTab, setActiveTab] = useState("tab1");

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const styles = {
        container: {
            fontFamily: "Arial, sans-serif",
            width: "80%",
            margin: "20px auto",
            marginTop: "50px",
        },
        tabNav: {
            display: "flex",
            justifyContent: "center",
            borderBottom: "2px solid #ddd",
            paddingBottom: "10px",
        },
        tabButton: {
            padding: "10px 80px",
            cursor: "pointer",
            border: "2px solid #555",
            background: "none",
            fontSize: "16px",
            fontWeight: "bold",
            outline: "none",
            transition: "color 0.3s, background-color 0.3s",
            margin: "0 10px",
        },
        activeTabButton: {
            borderBottom: "none",
            backgroundColor: "#009ca5",
            color: "#fff",
        },
        tabContent: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "20px",
            backgroundColor: "#fff",
            borderRadius: "8px",
            padding: "20px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            gap: "20px", // Add space between text and image
        },
        imageContainer: {
            flex: 1,
            textAlign: "center",
        },
        contentContainer: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px", // Space between left and right content
            width: "100%",
        },
        image: {
            maxWidth: "100%",
            height: "auto",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        },
        list: {
            listStyle: "decimal",
            padding: "0 20px",
            textAlign: "left",
            fontSize: "16px",
        },
        leftContent: {
            flex: 1,
            padding: "10px",
        },
        rightContent: {
            flex: 1,
            padding: "10px",
        },
    };

    return (
        <div style={{ marginTop: "130px" }}>
            <h1 style={{ textAlign: "center" }}>
                Our Expertise in <span style={{ color: "rgb(8 132 155)" }}>Aerospace</span>
            </h1>
            <div style={styles.container}>
                <div style={styles.tabNav}>
                    <button
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            ...styles.tabButton,
                            ...(activeTab === "tab1" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab1")}
                    >
                        <i
                            className="fas fa-cogs"
                            style={{
                                fontSize: "24px",
                                marginBottom: "8px",
                            }}
                        ></i>
                        Avionics
                    </button>

                    <button
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            ...styles.tabButton,
                            ...(activeTab === "tab2" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab2")}
                    >
                        <i
                            className="fas fa-tools"
                            style={{
                                fontSize: "24px",
                                marginBottom: "8px",
                            }}
                        ></i>
                        Engines
                    </button>

                    <button
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            ...styles.tabButton,
                            ...(activeTab === "tab3" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab3")}
                    >
                        <i
                            className="fas fa-plane"
                            style={{
                                fontSize: "24px",
                                marginBottom: "8px",
                            }}
                        ></i>
                        Aero Structures
                    </button>

                    <button
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            ...styles.tabButton,
                            ...(activeTab === "tab4" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab4")}
                    >
                        <i
                            className="fas fa-space-shuttle"
                            style={{
                                fontSize: "24px",
                                marginBottom: "8px",
                            }}
                        ></i>
                        Aero Interiors
                    </button>
                </div>

                <div style={styles.tabContent}>
                    {activeTab === "tab1" && (
                        <>
                            <div style={styles.leftContent}>
                                <ol style={styles.list}>
                                    <li>Advanced navigation systems</li>
                                    <li>Flight control software</li>
                                    <li>Communication systems</li>
                                    <li>Sensor technologies</li>
                                </ol>
                            </div>

                            <div style={styles.imageContainer}>
                                <img
                                    src={avionicsImg}
                                    alt="Avionics"
                                    style={styles.image}
                                />
                            </div>

                            <div style={styles.rightContent}>
                                <ol style={styles.list}>
                                    <li>Innovative radar technologies</li>
                                    <li>Aircraft health monitoring</li>
                                    <li>Power management systems</li>
                                    <li>Mission-critical electronics</li>
                                </ol>
                            </div>
                        </>
                    )}

                    {activeTab === "tab2" && (
                        <>
                            <div style={styles.leftContent}>
                                <ol style={styles.list}>
                                    <li>Jet engine design</li>
                                    <li>Performance optimization</li>
                                    <li>Fuel efficiency</li>
                                    <li>Maintenance services</li>
                                </ol>
                            </div>

                            <div style={styles.imageContainer}>
                                <img
                                    src={enginesImg}
                                    alt="Engines"
                                    style={styles.image}
                                />
                            </div>

                            <div style={styles.rightContent}>
                                <ol style={styles.list}>
                                    <li>Advanced combustion technology</li>
                                    <li>Noise reduction techniques</li>
                                    <li>Durability testing</li>
                                    <li>Global engine support</li>
                                </ol>
                            </div>
                        </>
                    )}

                    {activeTab === "tab3" && (
                        <>
                            <div style={styles.leftContent}>
                                <ol style={styles.list}>
                                    <li>Structural integrity analysis</li>
                                    <li>Material science in aerospace</li>
                                    <li>Advanced composites</li>
                                    <li>3D printed structures</li>
                                </ol>
                            </div>

                            <div style={styles.imageContainer}>
                                <img
                                    src={aeroStructuresImg}
                                    alt="Aero Structures"
                                    style={styles.image}
                                />
                            </div>

                            <div style={styles.rightContent}>
                                <ol style={styles.list}>
                                    <li>Fatigue testing</li>
                                    <li>Wind tunnel testing</li>
                                    <li>Structural repairs</li>
                                    <li>Aeroelasticity simulations</li>
                                </ol>
                            </div>
                        </>
                    )}

                    {activeTab === "tab4" && (
                        <>
                            <div style={styles.leftContent}>
                                <ol style={styles.list}>
                                    <li>Cabin layouts and configurations</li>
                                    <li>Comfort-focused designs</li>
                                    <li>Noise-cancelling technologies</li>
                                    <li>Lighting design</li>
                                </ol>
                            </div>

                            <div style={styles.imageContainer}>
                                <img
                                    src={aeroInteriorsImg}
                                    alt="Aero Interiors"
                                    style={styles.image}
                                />
                            </div>

                            <div style={styles.rightContent}>
                                <ol style={styles.list}>
                                    <li>Seat ergonomics</li>
                                    <li>High-tech in-flight entertainment</li>
                                    <li>Cabin air quality systems</li>
                                    <li>Sustainability in materials</li>
                                </ol>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Engineeringpagetab;
