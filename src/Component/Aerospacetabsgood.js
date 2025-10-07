import React, { useState } from "react";
import avionicsImg from "../img/envision/aerospace/tabsimages/tabsimge1.JPG";
import enginesImg from "../img/envision/aerospace/tabsimages/futuristic-time-machine.jpg";
import aeroStructuresImg from "../img/envision/aerospace/tabsimages/space-travel-collage-design.jpg";
import aeroInteriorsImg from "../img/envision/aerospace/tabsimages/futuristic-mean-transportation-ultra-modern-city.jpg";

// Card component (optional for reusable design)
const Card = ({ title, description }) => {
    const cardStyles = {
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "20px",
        margin: "10px",
        boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
        textAlign: "left",
        width: "280px",
        backgroundColor: "#fff",
    };

    return (
        <div style={cardStyles}>
            <h3 style={{ marginBottom: "10px", fontSize: "18px" }}>{title}</h3>
            <p style={{ fontSize: "14px", color: "#000" }}>{description}</p>
        </div>
    );
};

const Aerospacetabsgood = () => {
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
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "20px",
            backgroundColor: "#fff", // Ensure the background color is white
            borderRadius: "8px", // Optional: Add rounded corners
            padding: "20px", // Add padding inside the content area
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)", // Add box shadow
        },
        imageContainer: {
            flex: 1,
            textAlign: "center",
        },
        contentContainer: {
            flex: 1,
            textAlign: "left",
            padding: "20px",
        },
        image: {
            maxWidth: "87%",
            minHeight: "350px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        },
        iconList: {
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex", // Align items in a straight line
            flexWrap: "wrap", // Wrap items if there's not enough space
            justifyContent: "space-between", // Space items evenly
            gap: "10px", // Add spacing between items
        },
        iconItem: {
            textAlign: "center", // Center-align the text
            flex: "1 1 auto", // Make items flexible
            display: "flex",
            flexDirection: "column", // Keep icon and text stacked vertically
            alignItems: "center", // Center align each item horizontally
            margin: "10px",
            color: "#038499",
        },
        iconItems: {
            margin: "10px 0",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            gap: "10px",

        },
    };

    return (
        <div style={{marginTop:'130px'}}><h1 style={{textAlign:'center'}}>Our Expertise in <span style={{color:"rgb(8 132 155)"}}> Aerospace </span></h1>
        <div style={styles.container}>
            <div style={styles.tabNav}>
                <button
                    style={{
                        display: "flex",
                        flexDirection: "column", // Stack icon and text vertically
                        alignItems: "center", // Center-align the content
                        ...styles.tabButton,
                        ...(activeTab === "tab1" ? styles.activeTabButton : {}),
                    }}
                    onClick={() => handleTabClick("tab1")}
                >
                    <i
                        className="fas fa-cogs"
                        style={{
                            fontSize: "24px",
                            marginBottom: "8px", // Adjust the gap as needed between the icon and the text
                        }}
                    ></i>
                    Avionics
                </button>

                <button
                    style={{
                        display: "flex",
                        flexDirection: "column", // Stack icon and text vertically
                        alignItems: "center", // Center-align the content
                        ...styles.tabButton,
                        ...(activeTab === "tab2" ? styles.activeTabButton : {}),
                    }}
                    onClick={() => handleTabClick("tab2")}
                >
                    <i
                        className="fas fa-tools"
                        style={{
                            fontSize: "24px",
                            marginBottom: "8px", // Adjust the gap as needed
                        }}
                    ></i>
                    Engines
                </button>

                <button
                    style={{
                        display: "flex",
                        flexDirection: "column", // Stack icon and text vertically
                        alignItems: "center", // Center-align the content
                        ...styles.tabButton,
                        ...(activeTab === "tab3" ? styles.activeTabButton : {}),
                    }}
                    onClick={() => handleTabClick("tab3")}
                >
                    <i
                        className="fas fa-plane"
                        style={{
                            fontSize: "24px",
                            marginBottom: "8px", // Adjust the gap as needed
                        }}
                    ></i>
                    Aero Structures
                </button>

                <button
                    style={{
                        display: "flex",
                        flexDirection: "column", // Stack icon and text vertically
                        alignItems: "center", // Center-align the content
                        ...styles.tabButton,
                        ...(activeTab === "tab4" ? styles.activeTabButton : {}),
                    }}
                    onClick={() => handleTabClick("tab4")}
                >
                    <i
                        className="fas fa-space-shuttle"
                        style={{
                            fontSize: "24px",
                            marginBottom: "8px", // Adjust the gap as needed
                        }}
                    ></i>
                    Aero Interiors
                </button>
            </div>


            <div style={styles.tabContent}>
                {activeTab === "tab1" && (
                    <>
                        <div style={styles.imageContainer}>
                            <img
                                src={avionicsImg} // Replace with the appropriate image variable
                                alt="Avionics"
                                style={styles.image}
                            />
                        </div>
                        <div style={styles.contentContainer}>

                            <ul style={styles.iconList}>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-microchip" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-satellite-dish" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Communication</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cloud" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Navigation</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-tools" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Maintenance</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-user-cog" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>System Engineer</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-code" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>
                                        Platform Integration</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cogs" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-drafting-compass" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Precision</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-sync-alt" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Tools</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-flask" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>PCBA Build</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-rocket"

                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Combustors</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-thermometer-half"
                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Thermal </span>
                                </li>
                            </ul>

                        </div>

                    </>
                )}


                {activeTab === "tab2" && (
                    <>
                        <div style={styles.imageContainer}>
                            <img
                                src={enginesImg} // Replace with the appropriate image variable
                                alt="Avionics"
                                style={styles.image}
                            />
                        </div>
                        <div style={styles.contentContainer}>

                            <ul style={styles.iconList}>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-microchip" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-satellite-dish" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Communication</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cloud" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Navigation</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-tools" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Maintenance</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-user-cog" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>System Engineer</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-code" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>
                                        Platform Integration</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cogs" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-drafting-compass" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Precision</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-sync-alt" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Tools</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-flask" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>PCBA Build</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-rocket"

                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Combustors</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-thermometer-half"
                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Thermal </span>
                                </li>
                            </ul>

                        </div>

                    </>
                )}
                {activeTab === "tab3" && (
                    <>
                        <div style={styles.imageContainer}>
                            <img
                                src={aeroStructuresImg} // Replace with the appropriate image variable
                                alt="Avionics"
                                style={styles.image}
                            />
                        </div>
                        <div style={styles.contentContainer}>

                            <ul style={styles.iconList}>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-microchip" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-satellite-dish" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Communication</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cloud" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Navigation</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-tools" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Maintenance</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-user-cog" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>System Engineer</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-code" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>
                                        Platform Integration</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cogs" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-drafting-compass" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Precision</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-sync-alt" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Tools</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-flask" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>PCBAC Build Tube</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-rocket"

                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Combustors</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-thermometer-half"
                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Thermal </span>
                                </li>
                            </ul>

                        </div>

                    </>
                )}
                {activeTab === "tab4" && (
                    <>
                        <div style={styles.imageContainer}>
                            <img
                                src={aeroInteriorsImg} // Replace with the appropriate image variable
                                alt="Avionics"
                                style={styles.image}
                            />
                        </div>
                        <div style={styles.contentContainer}>

                            <ul style={styles.iconList}>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-microchip" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-satellite-dish" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Communication</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cloud" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Navigation</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-tools" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Maintenance</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-user-cog" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>System Engineer</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-code" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>
                                        Platform Integration</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-cogs" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Systems</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-drafting-compass" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Precision</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-sync-alt" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Advanced Tools</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-flask" style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>PCBA Build</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-rocket"

                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Combustors</span>
                                </li>
                                <li style={styles.iconItem}>
                                    <i className="fas fa-thermometer-half"
                                        style={{ fontSize: "32px", marginBottom: "5px" }}></i>
                                    <span style={{ color: '#000' }}>Thermal </span>
                                </li>
                            </ul>

                        </div>

                    </>
                )}
            </div>
        </div>
        </div>
    );
};

export default Aerospacetabsgood;
