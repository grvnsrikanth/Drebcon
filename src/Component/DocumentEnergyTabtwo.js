import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";


const DocumentEnergyTabtwo = () => {
      const location = useLocation();
      const searchParams = new URLSearchParams(location.search);
      const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "tab1");
  
      useEffect(() => {
          const tabParam = searchParams.get("tab");
          if (tabParam) {
              setActiveTab(tabParam);
          }
      }, [location.search]); // Update tab when URL changes
  
    const handleTabClick = (tab) => setActiveTab(tab);

    const navigate = useNavigate(); // Initialize navigate

    const handleKnowMoreClick = () => {
        navigate("/carrerspage"); // Replace with the actual route you want to navigate to
    };

    // Autoplay effect to change tabs every 3 seconds (3000ms)
    useEffect(() => {
        const tabInterval = setInterval(() => {
            // setActiveTab((prevTab) => {
            //     const nextTabNum = parseInt(prevTab.replace("tab", "")) % 3 + 1; // 9 tabs in total
            //     return `tab${nextTabNum}`;
            // });
        }, 3000); // Change tab every 3 seconds

        // Clear interval when component unmounts
        return () => clearInterval(tabInterval);
    }, []);

    const styles = {
        container: {
            fontFamily: "Arial, sans-serif",
            // display: "flex",
            flexDirection: "row",
            width: "98%",
            margin: "50px auto",
            justifyContent: "space-between",
        },
        tabNav: {

            flexDirection: "column",
            borderRight: "1px solid #fff",
            height: "650px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
        },
        // Apply mobile-specific styles for tabNav

        tabButton: {
            padding: "35px",
            cursor: "pointer",
            border: "none",
            background: "none",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#555",
            outline: "none",
            transition: "color 0.3s, background-color 0.3s",
            borderRadius: "10px",
            margin: "5px 0",
            backgroundColor: "#f0f0f0",
        },
        activeTabButton: {
            backgroundColor: "rgb(236 115 34)",
            color: "#fff",
        },
        card: {
            display: "flex",
            alignItems: "center",
            padding: "20px",
            borderRadius: "15px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
            width: "100%",
            marginLeft: "10px",
        },
        image: {
            width: "382px",
            height: "354px",
            borderRadius: "10px",
            marginRight: "20px",
        },
        textContent: {
            flex: 1,
            textAlign: "left",
            color: "#333",
        },
        knowMoreButton: {
            marginTop: "15px",
            padding: "10px 20px",
            backgroundColor: "rgb(236 115 34)",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
            transition: "background-color 0.3s",
            marginLeft: "150px"
        },
        dotNav: {
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
        },
        dot: {
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "#ccc",
            margin: "0 5px",
            cursor: "pointer",
            transition: "background-color 0.3s",
        },
        activeDot: {
            backgroundColor: "rgb(236 115 34)",
        },
        // Mobile styling for tabs above content
        mobileContainer: {
            flexDirection: "column", // Stack tabs and content
        },
        mobileTabNav: {
            flexDirection: "row", // Tabs are horizontal on mobile
            justifyContent: "space-around",
            borderRight: "none", // Remove right border for mobile
        },
        mobileCard: {
            flexDirection: "column", // Stack image and text content
            alignItems: "center",
            textAlign: "center",
        },
        mobileImage: {
            width: "100%",
            height: "auto",
            marginRight: "0", // Remove right margin on mobile
        },
        mobileKnowMoreButton: {
            marginLeft: "0", // Center button on mobile
        },
        // Mobile tab navigation change
        mobileTabButton: {
            padding: "20px",
            fontSize: "14px",
            fontWeight: "normal",
            color: "#555",
            backgroundColor: "#f0f0f0",
            border: "none",
            cursor: "pointer",
            outline: "none",
            textAlign: "center",
        },
        activeMobileTabButton: {
            backgroundColor: "rgb(236 115 34)",
            color: "#fff",
        }
    };
    const tabContent = {
        tab1: [
            { id: 1, title: "Cybersecurity & IT Systems Standards", description: "An overview of the industrial revolutions and their influence on society." },
            { id: 2, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These ISO standards define cybersecurity measures for connected vehicles, transportation systems, automotive IT networks, and industrial automation in manufacturing plants." },
            { id: 3, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> International Organization for Standardization (ISO) & Society of Automotive Engineers (SAE) (Global).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Automotive Research Association of India (ARAI), Ministry of Road Transport & Highways (MoRTH), and Bureau of Indian Standards (BIS) (India)." },
            { id: 4, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> OEMs, automotive suppliers, and transportation network operators in India." },
            { id: 5, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes – ARAI mandates cybersecurity frameworks for connected and autonomous vehicles in India." },
            { id: 6, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Annual security assessments for automotive IT and connected vehicle ecosystems." },
            { id: 7, title: "What are the key standards under this category?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/SAE 21434 – Cybersecurity engineering for road vehicles, crucial for connected and autonomous vehicles.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/IEC 27001 – Information security management for automotive IT systems, rail networks, and transportation companies.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/IEC 62443 – Cybersecurity for industrial automation and control systems, applicable in smart factories and transportation infrastructure.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> EN 50159 – Cybersecurity for communication in railway systems." },
            { id: 8, title: "What are the key standards under this category", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (India): ARAI – Automotive Cybersecurity Guidelines.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (Global): ISO/SAE 21434." },


        ],
        tab2: [
            { id: 1, title: "Risk Management & Business Continuity Standards", description: "How robots and automation are transforming industries." },
            { id: 2, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These ISO standards provide risk management, business continuity, and supply chain security measures for automotive, rail, and transportation networks.." },
            { id: 3, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> International Organization for Standardization (ISO) & International Railway Industry Standard (IRIS) (Global).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Automotive Research Association of India (ARAI) & Indian Railways (India)." },
            { id: 4, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Automotive OEMs, public transportation authorities, and rail network operators." },
            { id: 5, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes – MoRTH and Indian Railways require risk and business continuity assessments for public and private transportation projects." },
            { id: 6, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Annual risk and resilience assessments.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 22301 – Business continuity management for aerospace companies & airports.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 31000 – Risk management framework for aerospace supply chains.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 55001 – Asset management for aircraft, spacecraft, and aerospace infrastructure.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> SAE AS5553 – Counterfeit electronic parts prevention in aerospace supply chains." },

            { id: 7, title: "What are the key standards under this category?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 31000 – Risk management framework for automotive and transportation projects.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 22301 – Business continuity management for manufacturing plants, railway systems, and transportation networks.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 28000 – Supply chain security risk management, especially important for automotive and rail manufacturing supply chains." },

            { id: 8, title: "What are the key standards under this category", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  Reference (India): Ministry of Railways – Rail Safety & Cybersecurity.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (Global): ISO 31000 – Risk Management." },

        ],
        tab3: [
            { id: 1, title: "PCI Standards (Payment Security in Automotive & Transportation)", description: "An overview of the industrial revolutions and their influence on society." },
            { id: 2, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI DSS standards enforce secure transactions for vehicle purchases, online booking, fuel payments, and smart transport payment systems." },
            { id: 3, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Payment Card Industry Security Standards Council (PCI SSC) (Global).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Reserve Bank of India (RBI) Digital Payment Security Guidelines (India)." },
            { id: 4, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Automotive dealerships, public transport operators, fuel station networks, and mobility payment providers." },
            { id: 5, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes – RBI mandates PCI DSS compliance for all automotive, transit, and mobility payment platforms." },
            { id: 6, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Annual PCI DSS compliance audits and risk assessments." },
            { id: 7, title: "What are the key standards under this category?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI DSS v4.0 – Ensuring secure card transactions for vehicle purchases, online booking, and public transport payments.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI PTS – Secure PIN transaction systems for ticketing kiosks, vehicle dealerships, and fuel stations.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI PA-DSS – Secure software applications for payment processing in automotive dealerships and transit operators.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI SSF (Software Security Framework) – Security standards for custom payment solutions integrated into mobility apps and platforms." },
            { id: 8, title: "What are the key standards under this category", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (India): RBI Guidelines on Payment Security.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (Global): PCI DSS Compliance." },


        ],


    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div style={{ marginTop: '100px' }}>

            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}>(ISO & PCI) Standards  </span>  compliance
            </h1>
            <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }} className="aeroducoment-data">
                {/* Tab Navigation */}
                <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="tabdata">
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab1" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab1")}
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab1") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab1") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        Cybersecurity & IT Systems Standards
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab2" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab2")}
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab2") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab2") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        Risk Management & Business Continuity Standards
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab3" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab3")}
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab3") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab3") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        PCI Standards (Payment Security in Automotive & Transportation)
                    </button>

                </div>

                {/* Tab Content */}
                <div style={{ ...styles.card, ...(window.innerWidth <= 768 ? styles.mobileCard : {}) }}>
                    <div className="list-tab data-list" style={{ width: "100%", padding: 0, }}>
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                            <div key={id} className="mb-3" style={{ width: "100%" }}>
                                {/* Clickable Title */}
                                <div
                                    className={`p-3 rounded cursor-pointer d-flex justify-content-between align-items-center ${index === 0 ? "bg-white" : "bg-light"}`}
                                    onClick={() => index !== 0 && updateToggle(id)}
                                    style={{
                                        boxShadow: index === 0 ? "none" : "0px 4px 8px rgba(0, 0, 0, 0.1)",
                                        width: "100%",
                                        cursor: index === 0 ? "default" : "pointer",
                                    }}
                                >
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontFamily: "Roboto",
                                            fontWeight: "bold",
                                            textAlign: "center",
                                            fontSize: index === 0 ? "20px" : "20px",
                                            color: index === 0 ? "rgb(236 115 34)" : undefined,
                                            fontFamily: '"Helvetica Neue", Arial, sans-serif',
                                        }}
                                    >
                                        {title}
                                    </span>
                                    {index !== 0 && <span style={{ fontSize: "20px" }}>{toggle === id ? "-" : "+"}</span>}
                                </div>

                                {/* Conditionally Render Description Below When Clicked */}
                                {toggle === id && (
                                    <div className="p-3 mt-2 bg-light rounded" style={{ width: "100%", boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)", textAlign: "justify" }}>
                                        <span dangerouslySetInnerHTML={{ __html: description }} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Dot Navigation for 3 Tabs */}

        </div>
    );
};

export default DocumentEnergyTabtwo;
