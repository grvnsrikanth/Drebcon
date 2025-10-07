import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

const AerospaceDoceumentSEeconddata = () => {
    const [activeTab, setActiveTab] = useState("tab1");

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
            // height:"500px"
        },
        tabNav: {

            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "650px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
            // width: "400px"
        },
        // Apply mobile-specific styles for tabNav

        tabButton: {
            padding: "19px",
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

            { id: 1, title: "What is this standard?", description: "<ul><li> Cybersecurity and IT system standards establish security controls to protect critical aerospace IT infrastructure, industrial control systems (ICS), and sensitive defence information. These standards help organizations: </li><ul><li> Prevent cyber threats, including hacking, malware, data breaches, and espionage.</li><li> Comply with global aerospace cybersecurity regulations (ISO, NIST, IEC, CMMC).</li><li> Secure aviation IT systems, satellite communications, and aircraft control networks.</li><li> Implement cybersecurity frameworks for aerospace manufacturing & industrial automation.</li></ul> <li> Key Cybersecurity Standards for Aerospace & Defence</li><ul><li> ISO/IEC 27001 – Information Security Management System (ISMS) for aerospace IT infrastructure security.</li><li> ISO/IEC 27002 – Best practices & security controls for aerospace IT risk management. </li><li> ISO/IEC 27701 – Privacy Information Management System (PIMS) for handling aerospace personal data & aviation information security. </li><li> ISO/IEC 62443 – Cybersecurity framework for Industrial Automation & Control Systems (IACS) in aerospace manufacturing & aircraft maintenance. <li> NIST SP 800-171 / CMMC (Cybersecurity Maturity Model Certification) – U.S. Department of Defence (DoD) cybersecurity standards for aerospace & defence contractors. </li></ul><li>These standards protect aerospace operations from cyber risks, ensuring data integrity, security compliance, and protection of classified defence contracts.</li></ul>" },
            { id: 2, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The enforcement of cybersecurity standards is managed by international, regional, and national regulatory bodies.<ul><li><b>International Aerospace Cybersecurity Regulatory Bodies:</b></li><ul><li>ISO (International Organization for Standardization) – Develops ISO/IEC cybersecurity standards. </li><li> IEC (International Electrotechnical Commission) – Regulates cybersecurity for industrial control systems (ICS) in aerospace manufacturing (IEC 62443).</li><li> NIST (National Institute of Standards and Technology, USA) – Governs NIST SP 800-171 & CMMC compliance for U.S. defence aerospace contractors. </li><li> CMMC-AB (Cybersecurity Maturity Model Certification Accreditation Body, USA) – Enforces CMMC cybersecurity for defence suppliers. </li><li> ENISA (European Union Agency for Cybersecurity) – Oversees cybersecurity for EU aerospace organizations. </li><li> EASA (European Union Aviation Safety Agency) – Enforces aviation cybersecurity regulations in the European aerospace sector.</li><li> FAA (Federal Aviation Administration, USA) – Mandates aircraft cybersecurity & avionics software security compliance. </li></ul><li><b> Indian Aerospace & Defence Cybersecurity Authorities . </b></li><ul><li> NCIIPC (National Critical Information Infrastructure Protection Centre, India) – Protects Indian aerospace & defence IT infrastructure from cyber threats. </li><li>  CERT-In (Indian Computer Emergency Response Team) – Issues cybersecurity advisories for Indian aerospace organizations.</li><li>  DGCA (Directorate General of Civil Aviation, India) – Enforces aviation cybersecurity regulations for Indian airlines & aerospace firms.</li><li>  DRDO (Defence Research & Development Organization, India) – Develops cyber defence strategies for military & aerospace security.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These cybersecurity standards apply to all organizations involved in aerospace, aviation, and defence operations, including:<br><br><b>1.Aerospace & Defence Manufacturers </b><ul><li> Aircraft manufacturers (Airbus, Boeing, HAL, Dassault Aviation, Lockheed Martin).</li><li> Missile & satellite defence organizations (ISRO, NASA, DRDO, SpaceX, Roscosmos).</li><li> Manufacturers of UAVs (Drones), fighter jets, radars & military-grade avionics.</li></ul><b>2. Airports & Air Traffic Control (ATC) Systems.</b> <ul><li> Cybersecurity for airport IT systems, air navigation networks, and flight management systems.</li><li> Secure biometric authentication for passenger data privacy.</li><li> Cybersecurity risk management for air traffic control (ATC) operations.</li></ul><b>3. Aerospace Cybersecurity IT & Service Providers</b><ul><li> SCADA & ICS security providers for aerospace manufacturing plants. </li><li> Cloud computing & data protection services for aerospace IT systems. </li><li> Cybersecurity consulting firms working with aerospace defence contractors. </li></ul> <b> 4. Military & Government Aerospace Organizations</b> <ul><li> Indian Air Force (IAF), DRDO, ISRO & Ministry of Defence (MoD) cybersecurity agencies.</li><li>Cybersecurity compliance for defence procurement & classified aerospace projects.</li><li> Aerospace contractors supplying defence-grade IT systems for global partners.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes, compliance with cybersecurity standards is mandatory for aerospace & defence organizations that: <br><br> <ul><li>	Handle classified aerospace data or military defence contracts.</li><li>Operate critical aviation IT networks, airport control systems & defence communication systems. </li><li> 	Manufacture aircraft, UAVs, military radars & avionics software. </li><li> 	Supply components to defence aerospace firms in the U.S., EU, or allied nations.</li></ul><br> Failure to comply results in: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">❌</span>
        <div style="flex-grow: 1;">
            Loss of aerospace defence contracts – CMMC compliance is required for U.S. DoD suppliers.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">❌</span>
        <div style="flex-grow: 1;">
            Cybersecurity fines, penalties & operational shutdowns.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">❌</span>
        <div style="flex-grow: 1;">
            Increased vulnerability to cyber espionage & hacking threats.
        </div>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "📌 ISO/IEC 27001 (Aerospace IT Security Audits).<ul><li>Annual cybersecurity risk assessments for ISMS certification.</li> <li>External audits every 3 years for ISO/IEC 27001 compliance renewal. </li></ul>📌 ISO/IEC 62443 (ICS Security Audits for Aerospace Manufacturing) <ul><li> 	Regular vulnerability scans & penetration testing of industrial control systems. </li><li>	Real-time cybersecurity monitoring of manufacturing plants. </li></ul>📌 NIST SP 800-171 & CMMC (U.S. DoD Defence Contractors). <ul><li> 	Annual compliance reviews & risk assessments.</li><li>Third-party CMMC audits every 3 years.</li></ul>📌Privacy Compliance (ISO/IEC 27701 & GDPR)<ul><li> 	Annual data privacy impact assessments (DPIA) for passenger & aircraft data.</li><li> 	Breach notification testing for aerospace IT systems.</li></ul>" },
            { id: 6, title: " 	What are the key requirements?", description: "<ul><li> Cybersecurity Requirements for Aerospace & Defence Compliance:</li><li> ISO/IEC 27001 & 27002 – Implement Information Security Management Systems (ISMS) for aerospace IT.</li><li> ISO/IEC 27701 – Ensure compliance with aviation passenger data protection laws.</li><li>ISO/IEC 62443 – Secure ICS/SCADA networks used in aircraft manufacturing & avionics systems.</li><li> NIST SP 800-171 & CMMC – Apply cybersecurity best practices for aerospace defence contractors.</li></ul>" },
            { id: 7, title: "Where can I find the official standard documentation?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  ISO/IEC 27001 & 27701 – ISO Official Website.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  ISO/IEC 62443 (ICS Cybersecurity Standard) – IEC Official Website<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  NIST SP 800-171 / CMMC – NIST Cybersecurity Publications " },


        ],
        
        // tab2: [

        //     { id: 1, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Cybersecurity and IT system standards establish security controls to protect critical aerospace IT infrastructure, industrial control systems (ICS), and sensitive defence information. These standards help organizations: <br><br> ✅ Prevent cyber threats, including hacking, malware, data breaches, and espionage.<br> ✅ Comply with global aerospace cybersecurity regulations (ISO, NIST, IEC, CMMC). <br> ✅ Secure aviation IT systems, satellite communications, and aircraft control networks.<br> ✅ Implement cybersecurity frameworks for aerospace manufacturing & industrial automation. <br> <br> Key Cybersecurity Standards for Aerospace & Defence<br> 1️⃣ ISO/IEC 27001 – Information Security Management System (ISMS) for aerospace IT infrastructure security.<br> 2️⃣ ISO/IEC 27002 – Best practices & security controls for aerospace IT risk management. <br> 3️⃣ ISO/IEC 27701 – Privacy Information Management System (PIMS) for handling aerospace personal data & aviation information security. <br> 4️⃣ ISO/IEC 62443 – Cybersecurity framework for Industrial Automation & Control Systems (IACS) in aerospace manufacturing & aircraft maintenance. <br> 5️⃣ NIST SP 800-171 / CMMC (Cybersecurity Maturity Model Certification) – U.S. Department of Defence (DoD) cybersecurity standards for aerospace & defence contractors. <br>These standards protect aerospace operations from cyber risks, ensuring data integrity, security compliance, and protection of classified defence contracts." },
        //     { id: 2, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The enforcement of cybersecurity standards is managed by international, regional, and national regulatory bodies.<br><br>International Aerospace Cybersecurity Regulatory Bodies ISO (International Organization for Standardization) – Develops ISO/IEC cybersecurity standards. <br>EC (International Electrotechnical Commission) – Regulates cybersecurity for industrial control systems (ICS) in aerospace manufacturing (IEC 62443).<br> NIST (National Institute of Standards and Technology, USA) – Governs NIST SP 800-171 & CMMC compliance for U.S. defence aerospace contractors. <br>CMMC-AB (Cybersecurity Maturity Model Certification Accreditation Body, USA) – Enforces CMMC cybersecurity for defence suppliers. <br>ENISA (European Union Agency for Cybersecurity) – Oversees cybersecurity for EU aerospace organizations. <br> EASA (European Union Aviation Safety Agency) – Enforces aviation cybersecurity regulations in the European aerospace sector.<br>FAA (Federal Aviation Administration, USA) – Mandates aircraft cybersecurity & avionics software security compliance. <br><br> Indian Aerospace & Defence Cybersecurity Authorities .<br>NCIIPC (National Critical Information Infrastructure Protection Centre, India) – Protects Indian aerospace & defence IT infrastructure from cyber threats. <br>CERT-In (Indian Computer Emergency Response Team) – Issues cybersecurity advisories for Indian aerospace organizations.<br>DGCA (Directorate General of Civil Aviation, India) – Enforces aviation cybersecurity regulations for Indian airlines & aerospace firms.<br>DRDO (Defence Research & Development Organization, India) – Develops cyber defence strategies for military & aerospace security." },
        //     { id: 3, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These cybersecurity standards apply to all organizations involved in aerospace, aviation, and defence operations, including:<br><br>Aerospace & Defence Manufacturers<br>✔ Aircraft manufacturers (Airbus, Boeing, HAL, Dassault Aviation, Lockheed Martin).<br>✔ Missile & satellite defence organizations (ISRO, NASA, DRDO, SpaceX, Roscosmos).<br>✔ Manufacturers of UAVs (Drones), fighter jets, radars & military-grade avionics.<br><br>2. Airports & Air Traffic Control (ATC) Systems. <br>✔ Cybersecurity for airport IT systems, air navigation networks, and flight management systems.<br> ✔ Secure biometric authentication for passenger data privacy.<br>✔ Cybersecurity risk management for air traffic control (ATC) operations.<br><br> 3. Aerospace Cybersecurity IT & Service Providers ✔ SCADA & ICS security providers for aerospace manufacturing plants. <br> ✔ Cloud computing & data protection services for aerospace IT systems. <br>✔ Cybersecurity consulting firms working with aerospace defence contractors. <br><br> 4. Military & Government Aerospace Organizations<br>✔ Indian Air Force (IAF), DRDO, ISRO & Ministry of Defence (MoD) cybersecurity agencies.<br>✔ Cybersecurity compliance for defence procurement & classified aerospace projects.<br>✔ Aerospace contractors supplying defence-grade IT systems for global partners." },
        //     { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes, compliance with cybersecurity standards is mandatory for aerospace & defence organizations that: <br>•	Handle classified aerospace data or military defence contracts. •	Operate critical aviation IT networks, airport control systems & defence communication systems. <br> •	Manufacture aircraft, UAVs, military radars & avionics software. <br> •	Supply components to defence aerospace firms in the U.S., EU, or allied nations. <br><br> Failure to comply results in: <br> ❌ Loss of aerospace defence contracts (CMMC compliance is required for U.S. DoD suppliers). <br> ❌ Cybersecurity fines, penalties & operational shutdowns. <br> ❌ Increased vulnerability to cyber espionage & hacking threats." },
        //     { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> 📌 ISO/IEC 27001 (Aerospace IT Security Audits).<br>•	Annual cybersecurity risk assessments for ISMS certification.<br> •	External audits every 3 years for ISO/IEC 27001 compliance renewal. <br><br>📌 ISO/IEC 62443 (ICS Security Audits for Aerospace Manufacturing) <br> •	Regular vulnerability scans & penetration testing of industrial control systems. <br> •	Real-time cybersecurity monitoring of manufacturing plants. <br><br>📌 NIST SP 800-171 & CMMC (U.S. DoD Defence Contractors). <br>•	Annual compliance reviews & risk assessments.<br> •	Third-party CMMC audits every 3 years.<br>Privacy Compliance (ISO/IEC 27701 & GDPR)<br>•	Annual data privacy impact assessments (DPIA) for passenger & aircraft data.<br>•	Breach notification testing for aerospace IT systems." },
        //     { id: 6, title: " 	What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Cybersecurity Requirements for Aerospace & Defence Compliance:<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/IEC 27001 & 27002 – Implement Information Security Management Systems (ISMS) for aerospace IT.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/IEC 27701 – Ensure compliance with aviation passenger data protection laws.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/IEC 62443 – Secure ICS/SCADA networks used in aircraft manufacturing & avionics systems.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> NIST SP 800-171 & CMMC – Apply cybersecurity best practices for aerospace defence contractors." },
        //     { id: 7, title: "Where can I find the official standard documentation?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  ISO/IEC 27001 & 27701 – ISO Official Website.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  ISO/IEC 62443 (ICS Cybersecurity Standard) – IEC Official Website<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span>  NIST SP 800-171 / CMMC – NIST Cybersecurity Publications " },


        // ],


    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div style={{ marginTop: '100px' }}>

            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}>(ISO & PCI)    </span>Standards FAQ's
            </h1>
            <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }} className="aeroducoment-data">
                {/* Tab Navigation */}
                <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="nav-data-tab">
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab1" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab1")}
                        className="tab-button-width"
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
                        Cybersecurity & IT Systems in Aerospace
                    </button>
                    {/* 
  <button
    style={{
      ...styles.tabButton,
      ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
      ...(activeTab === "tab2" ? styles.activeTabButton : {}),
    }}
    onClick={() => handleTabClick("tab2")}
    className="tab-button-width"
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
    Aerospace Supply Chain & Risk Management Standards
  </button>
  */}
                </div>


                {/* Tab Content */}
                <div
                    style={{
                        ...styles.card,
                        ...(window.innerWidth <= 768 ? styles.mobileCard : {}),
                        // height: toggle ? "auto" : "450px", 
                        // maxHeight: toggle ? "870px" : "450px", 
                        transition: "max-height 0.3s ease", // Transition for smooth expansion
                        overflowY: "auto",
                        paddingTop: "20px", // Padding to prevent content from sticking to the top
                    }}
                    className="aero-card-data"
                >
                    <div className="list-tab data-list-tab" style={{ width: "100%", padding: 0, gap: "10px", flexWrap: "wrap" }}>
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                            <div
                                key={id}
                                className="mb-3"
                                style={{
                                    width: "100%",
                                    flexWrap: "wrap",
                                    //  marginTop:
                                    //      window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                                    //      (((toggle === 1 || toggle === 2) && (id === 1 || id === 2)) ||
                                    //          ((toggle === 3 || toggle === 4) && (id === 3 || id === 4)))
                                    //          ? "750px"
                                    //          : "0",
                                }}
                            >
                                {/* Clickable Title */}
                                <div
                                    className="p-3 rounded cursor-pointer d-flex justify-content-between align-items-center bg-light"
                                    onClick={() => updateToggle(id)}  // Enable toggle for all items, including id: 1
                                    style={{
                                        boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",  // Apply same box shadow to all items
                                        width: "100%",
                                        position: "relative",  // Set the title position to relative
                                        zIndex: 1,  // Ensure title stays on top of the expanded description
                                    }}
                                >
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontFamily: "Roboto",
                                            textAlign: "center",
                                            fontSize: "20px",
                                            color: "#000",  // Apply the same color to all items
                                            fontFamily: '"Helvetica Neue", Arial, sans-serif',
                                        }}
                                    >
                                        {title}
                                    </span>
                                    <span style={{ fontSize: "20px" }}>
                                        {toggle === id ? "-" : "+"} {/* Toggle + or - */}
                                    </span>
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

export default AerospaceDoceumentSEeconddata;
