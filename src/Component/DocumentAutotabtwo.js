import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const DocumentAutotabtwo = () => {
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
            // height: "500px"
        },
        tabNav: {
            // width: '400px',
            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "650px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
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
            // height:'400px'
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

            { id: 1, title: "What is this standard?", description: "<ul><li> The listed standards focus on cybersecurity in different transportation and industrial automation sectors: </li><ul><li> 	ISO/SAE 21434: Cybersecurity engineering standard for road vehicles, particularly for connected and autonomous vehicles. </li><li> 	ISO/IEC 27001: An international standard for information security management systems (ISMS), applicable across various industries, including automotive, rail, and transportation. </li><li> 	ISO/IEC 62443: A cybersecurity standard for industrial automation and control systems (IACS), used in smart factories, transportation infrastructure, and critical industries. </li><li> 	EN 50159: A European standard specifying cybersecurity measures for communication in railway applications. </li></ul>" },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> Each standard is published by different international standardization bodies: </li><ul><li> 	ISO (International Organization for Standardization) and IEC (International Electrotechnical Commission) are responsible for ISO/IEC 27001 and ISO/IEC 62443. </li><li> 	ISO and SAE International jointly developed ISO/SAE 21434. </li><li> 	CENELEC (European Committee for Electrotechnical Standardization) published EN 50159. </li><li>  However, national and regional regulatory authorities may adopt these standards or make compliance mandatory. In India, the Bureau of Indian Standards (BIS) may adopt ISO standards, while Ministry of Road Transport & Highways (MoRTH), Indian Railways, and CERT-In oversee cybersecurity regulations.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li><b> These standards apply to various stakeholders in the automotive, rail, and industrial automation sectors:  </b></li><ul><li> 	ISO/SAE 21434: Vehicle manufacturers (OEMs), Tier 1 and Tier 2 suppliers, software developers, and cybersecurity professionals in the automotive industry. </li><li> 	ISO/IEC 27001: Any organization handling sensitive IT infrastructure, including transportation companies, OEMs, suppliers, and railway operators. </li><li> 	ISO/IEC 62443: Manufacturers and operators of industrial automation and control systems (IACS), including smart transportation infrastructure. </li><li>EN 50159: Railway operators, signaling system providers, and cybersecurity teams managing railway communication networks.</li></ul></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li>	ISO/SAE 21434: Not legally mandatory but increasingly required by automotive regulators, OEMs, and suppliers as part of homologation and safety requirements. </li><li> 	ISO/IEC 27001: Voluntary but often required for cybersecurity compliance in contracts, especially in IT-driven transportation sectors. </li><li> 	ISO/IEC 62443: Not mandatory but widely adopted in critical infrastructure projects to comply with global cybersecurity best practices. </li><li> 	EN 50159: Mandatory for railway communication security in European railway networks and recommended globally.  </li><li>  In India, MoRTH, Automotive Research Association of India (ARAI), and Indian Railways may introduce regulatory frameworks enforcing compliance.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> 	ISO/IEC 27001: Requires internal audits annually and external certification audits every three years. </li><li> 	ISO/SAE 21434: Typically audited at major vehicle development stages (concept, development, production, and operation). </li><li> 	ISO/IEC 62443: Audit frequency depends on organizational risk management policies but is generally recommended annually. </li><li> 	EN 50159: Audits are required during system development and operational phases to ensure cybersecurity measures remain effective.</li></ul>" },
            { id: 6, title: "What are the key standards under this category?", description: "<ul><li> ISO/SAE 21434 – Cybersecurity engineering for road vehicles, crucial for connected and autonomous vehicles.</li><li> ISO/IEC 27001 – Information security management for automotive IT systems, rail networks, and transportation companies.</li><li> ISO/IEC 62443 – Cybersecurity for industrial automation and control systems, applicable in smart factories and transportation infrastructure.</li><li> EN 50159 – Cybersecurity for communication in railway systems.</li></ul>" },
            { id: 7, title: "What are the key requirments?", description: "<ul><li> <b>	ISO/SAE 21434: </b></li><ul><li>Risk assessment for connected vehicles.</li><li>Secure software development and updates. </li><li>Threat analysis and penetration testing. </li><li>  Incident response and cybersecurity monitoring. </li></ul><li><b>ISO/IEC 27001:</b></li><ul><li>Establishing an Information Security Management System (ISMS). </li><li> 	Risk-based security controls. </li><li> 	Continuous monitoring and improvement. </li><li> 	Compliance with legal and regulatory requirements. </li></ul><li><b>ISO/IEC 62443: </b></li><ul><li>Secure network architecture for industrial control systems.</li><li> 	Threat detection and incident response. </li><li> 	Secure access control and authentication. </li><li>Risk-based cybersecurity implementation. </li></ul><li> <b>	EN 50159:</b></li><ul><li>Secure communication protocols for railway systems. </li><li>Mitigation of cyber threats in railway signaling. </li><li>	Security assurance in safety-critical systems.</li></ul></ul>" },
            { id: 8, title: "Where can I find the official standard documentation?", description: "<ul><li>	ISO/SAE 21434: Available for purchase at ISO.org and SAE.org. </li><li>ISO/IEC 27001: Available at ISO.org. </li><li> 	ISO/IEC 62443: Available at IEC.ch. </li><li> 	EN 50159: Available at CENELEC.eu.</li></ul> Some national standardization bodies (e.g., BIS in India) may provide localized versions or guidelines." },
            { id: 9, title: "Implications for the Indian Automobile, Rail & Next-Gen Mobility Sector?", description: "<ul><li><b>Automobile Industry: </b></li><ul><li>ISO/SAE 21434 compliance is crucial for India's push towards connected and autonomous vehicles.</li> <li> 	Automakers and Tier 1/2 suppliers in India will need to implement cybersecurity risk assessments.</li><li> 	Government policies under MoRTH and AIS (Automotive Industry Standards) may enforce cybersecurity measures for vehicle homologation.</li></ul><li> <b>	Rail Sector:</b></li><ul><li> Indian Railways is undergoing digital transformation with modern signaling systems and communication-based train control (CBTC). EN 50159 is critical for securing railway communication networks. </li><li> 	ISO/IEC 27001 and ISO/IEC 62443 are relevant for IT systems and operational technology (OT) security in rail infrastructure. </li></ul><li> <b>Next-Gen Mobility:</b></li><ul><li>India’s EV and smart transportation sectors require compliance with ISO/IEC 27001 for secure data management. </li><li>Smart factories producing EV batteries, charging infrastructure, and intelligent transport systems must adopt ISO/IEC 62443 for cybersecurity</li></ul></ul>" },


        ],
        tab2: [

            { id: 1, title: "What is this standard?", description: "<ul><li> The listed standards focus on risk management, business continuity, and supply chain security within transportation and manufacturing industries: </li><ul><li> 	ISO 31000 – A framework for risk management applicable to automotive, transportation, and infrastructure projects. </li><li> 	ISO 22301 – Business continuity management system (BCMS) standard to ensure resilience in manufacturing plants, railways, and transportation networks. </li><li> 	ISO 28000 – A security management system standard for supply chains, particularly important for automotive and rail manufacturing supply chains.</li></ul></ul>  " },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> These standards are published by ISO (International Organization for Standardization). In India, the Bureau of Indian Standards (BIS) may adopt these standards, and sector-specific regulatory bodies like: </li><ul><li> 	Ministry of Road Transport & Highways (MoRTH)</li><li>  Indian Railways </li><li> 	Automotive Research Association of India (ARAI) </li><li> 	Ministry of Heavy Industries </li><li> 	National Disaster Management Authority (NDMA) (for ISO 22301 on business continuity)</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li> These standards apply to various entities within transportation and manufacturing: </li><ul><li> 	ISO 31000: Automakers, rail operators, infrastructure developers, and logistics providers managing risks in large-scale transportation and infrastructure projects. </li><li> 	ISO 22301: Manufacturing plants, railway operators, suppliers, and logistics companies requiring robust business continuity plans.  </li><li> 	ISO 28000: Suppliers, manufacturers, logistics firms, and regulatory bodies managing secure supply chains for automotive and railway industries. </li></ul></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li>	ISO 31000: Not mandatory but widely recommended for risk management best practices. </li><li> 	ISO 22301: Voluntary but often required in tenders and contracts to ensure business continuity.  </li><li> 	ISO 28000: Not legally required but becoming a de facto standard for supply chain security, especially in regulated industries.</li></ul> In India, organizations in critical infrastructure, transportation, and manufacturing sectors may be required to align with these standards under national policies." },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>ISO 31000: No formal certification exists, but risk assessments should be conducted regularly or as part of project evaluations. </li><li> 	ISO 22301: Organizations typically undergo annual internal audits and external certification audits every three years. </li><li> 	ISO 28000: Audits depend on industry-specific compliance policies but generally require periodic supply chain security reviews.</li></ul>" },
       
            { id: 6, title: "What are the key requirments?", description: "<ul><li> <b>ISO 31000:</b></li><ul><li>Establishing a risk management framework.</li><li>Identifying, assessing, and mitigating risks in transportation projects.</li><li>Embedding risk management into decision-making processes.</li></ul> <li><b> 	ISO 22301: </b></li><ul><li>Developing a Business Continuity Management System (BCMS). </li><li>Risk assessment and impact analysis for business disruptions.</li><li>Emergency response, crisis management, and recovery planning. </li><li>	Periodic testing and drills.</li></ul><li><b>ISO 28000: </b></li><ul><li>Security risk assessment for supply chains.</li><li> 	Implementation of security measures across supply chain operations.  </li><li> 	Monitoring and compliance verification. </li><li> 	Incident management and response planning.</li></ul></ul> " },
            { id: 8, title: "Implications for the Indian Automobile, Rail & Next-Gen Mobility Sector?", description: "<ul><li> <b>Automobile Industry:</b></li><ul><li>ISO 31000: Helps EV manufacturers and suppliers manage risks related to vehicle safety, cybersecurity, and infrastructure projects (charging stations).   </li><li> 	ISO 22301: Essential for OEMs and suppliers to ensure operational continuity in case of disruptions (e.g., semiconductor shortages, supply chain crises).</li><li> 	ISO 28000: Strengthens automotive supply chains, reducing risks related to component shortages, cyber threats, and logistics delays.</li></ul><li><b> Rail Sector:</b></li><ul><li>ISO 31000: Supports Indian Railways' risk assessment for high-speed rail, metro projects, and digital transformation initiatives.</li><li>ISO 22301: Ensures business continuity in railway operations, ticketing systems, and signaling infrastructure.</li><li>ISO 28000: Improves railway supply chain security, preventing disruptions due to cyber threats or geopolitical risks.</li></ul><li><b> Next-Gen Mobility: </b></li><ul><li>ISO 31000: Risk management is crucial for AI-driven, autonomous vehicle deployments and smart transportation systems.</li><li>ISO 22301: Business continuity planning is critical for EV charging networks, shared mobility services, and smart city transport solutions.</li><li>ISO 28000: Secure supply chains are vital for battery manufacturing, charging infrastructure, and next-gen automotive components</li></ul></ul>Additionally, national standardization bodies (such as BIS India) may provide localized versions or industry-specific guidelines." },
        

        ],
        tab3: [

            { id: 1, title: "What is this standard?", description: "<ul><li> The listed Payment Card Industry (PCI) security standards focus on securing financial transactions in the automotive, public transport, and mobility sectors: </li><ul><li> 	PCI DSS v4.0 (Payment Card Industry Data Security Standard v4.0): Ensures secure card transactions for vehicle purchases, online bookings, and public transport payments. </li><li> 	PCI PTS (PIN Transaction Security): Establishes security requirements for PIN-based transaction systems used in ticketing kiosks, vehicle dealerships, and retail points.</li><li> 	PCI PA-DSS (Payment Application Data Security Standard): Defines security requirements for software applications used in automotive dealerships and transport services for payment processing.</li><li>	PCI SSF (Software Security Framework): A security framework for custom payment solutions, including mobile wallets, payment apps, and in-vehicle payment systems.</li></ul> " },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Payment Card Industry Security Standards Council (PCI SSC) is the global regulatory body responsible for maintaining PCI standards. PCI SSC is an independent body founded by major card brands, including: </li><ul><li>Visa </li><li>MasterCard </li><li>American Express</li><li>Discover</li><li>JCB</li></ul><li>In India, PCI standards are not legally enforced but are widely required by financial institutions and regulators like: </li><ul><li> 	Reserve Bank of India (RBI)</li><li>National Payments Corporation of India (NPCI) </li><li>CERT-In (for cybersecurity compliance related to digital payments)</li></ul></ul>"},
            { id: 3, title: "Who does this apply to?", description: "<ul><li>  These PCI standards apply to all organizations processing, storing, or transmitting payment card data, including: </li><li>	Automotive dealerships (for vehicle financing and card-based transactions).  </li><li> 	Public transport operators (metro, bus, and smart mobility services accepting card payments). </li><li> 	EV charging infrastructure (with integrated card payment options).</li><li> 	Retailers & service centers (accepting card payments for vehicle services, fuel stations, and spare parts). </li><li>Online vehicle rental & booking platforms.</li><li>Ride-hailing & mobility platforms (Uber, Ola, electric scooters, shared mobility apps). </li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> Yes, for organizations handling card transactions. While PCI compliance is not a law, it is a contractual requirement imposed by payment processors, banks, and credit card networks.<ul><li>PCI DSS v4.0: Required for businesses handling card payments.</li><ul><li>PCI PTS: Mandatory for businesses using POS terminals and PIN-based transaction systems. </li><li>PCI PA-DSS: Required for payment software developers serving automotive and mobility companies.</li><li>PCI SSF: Critical for developers of custom payment solutions in mobility, smart transport, and EV infrastructure.</li></ul></ul>Failure to comply can result in fines, higher transaction fees, and potential bans from processing payments." },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> The audit frequency depends on transaction volume:</li>Merchant Level	Annual Transaction Volume<br><br> <b>Level 1  </b>  <b style='margin-left:280px'> > 6 million transactions </b> <b style='margin-left:280px'> External audit & penetration testing </b> <br><b>Level 2  </b>  <b style='margin-left:280px'> 1M – 6M transactions </b> <b style='margin-left:280px'> Annual self-assessment + quarterly scans </b><br><b>Level 3  </b>  <b style='margin-left:280px'> 20K – 1M transactions </b> <b style='margin-left:300px'> Self-assessment & quarterly scans </b> <br><b>Level 4  </b>  <b style='margin-left:300px'> < 20K transactions </b> <b style='margin-left:300px'> Annual self-assessment </b>  <br> <br> Larger enterprises (e.g., OEMs, mobility aggregators, and large dealerships) require independent PCI certification audits. " },
            { id: 6, title: "What are the key requirments?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> Each PCI standard has specific security mandates: <ul><li> PCI DSS v4.0 </li><ul><li>Encrypt cardholder data and protect it from unauthorized access.</li><li>Implement strong authentication measures (MFA, secure login).</li><li>	Regular security testing, penetration testing, and vulnerability scans.</li><li>Monitor and log all payment transactions to detect fraud.</li><li>Secure payment interfaces (e.g., online booking portals and dealership POS systems).</li></ul><li>PCI PTS</li><ul><li>Physical security of payment terminals (against skimming and tampering).</li><li> Secure PIN entry devices and encryption of transactions </li><li>Certification for POS manufacturers and terminal providers.</li></ul><li> PCI PA-DSS</li><ul><li>Secure payment applications used by dealerships, ride-hailing services, and transport networks.</li><li>Ensure no cardholder data is stored after authorization.</li><li>software validation by PCI-certified assessors.</li></ul><li> PCI SSF</li><ul><li>	Secure in-app payment systems used in ride-sharing, vehicle subscription models, and smart mobility.</li><li>Implement fraud detection algorithms in digital payments.</li><li>Strengthen API security for connected car payments and fleet management apps.</li></ul></ul> " },
            { id: 7, title: "Where can I find the official standard documentation? ", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span>You can access official PCI documentation at: <ul><li>PCI SSC Website</li> <li>PCI DSS v4.0 Documentation </li><li> 	Indian Banks & RBI Guidelines: NPCI and RBI publish guidelines for digital payments aligned with PCI DSS.</li></ul>" },
            { id: 8, title: "Implications for the Indian Automobile, Rail & Next-Gen Mobility Sector?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b>Automobile Industry:</b> <ul><li>Dealerships & Car Rentals: Need PCI DSS & PA-DSS compliance for card-based purchases and financing.</li> <li>EV Charging Infrastructure: PCI compliance is critical for secure payments at charging stations.</li><li>	Automakers offering connected car payments (e.g., Tesla, MG, Hyundai) must comply with PCI SSF.</li></ul><b> Rail Sector:</b> <ul><li>Metro ticketing kiosks and online booking portals must follow PCI DSS & PCI PTS. </li><li>Indian Railways (IRCTC) must ensure end-to-end PCI compliance for digital ticketing and card-based payments.</li></ul><b> Next-Gen Mobility:</b> <ul><li>Ride-hailing & mobility platforms (Ola, Uber, Rapido, Yulu) must ensure PCI DSS & PCI SSF compliance for in-app transactions.</li><li>Autonomous & connected vehicle payments require PCI SSF for secure, in-vehicle payment integrations.</li><li>Subscription-based transport models (e.g., self-drive rental services like Zoomcar, Revv) need robust payment security frameworks</li></ul>" },
         

        ],


    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div style={{ marginTop: '100px' }}>

            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}> (ISO & PCI)   </span>Standards  FAQ's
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
                        Cybersecurity & IT Systems Standards
                    </button>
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
                        Risk Management & Business Continuity Standards
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab3" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab3")}
                         className="tab-button-width"
                    >
                        PCI Standards (Payment Security in Automotive & Transportation)
                    </button>

                </div>

                {/* Tab Content */}
                <div
                       style={{
                        ...styles.card,
                        ...(window.innerWidth <= 768 ? styles.mobileCard : {}),
                        // height: toggle ? "auto" : "450px", 
                        // maxHeight: toggle ? "870px" : "450px",
                        transition: "max-height 0.3s ease", // Transition for smooth expansion
                        overflowY: "auto", // Enable vertical scrolling when content overflows
                        paddingTop: "20px", // Padding to prevent content from sticking to the top
                    }}
                     className="aero-card-data"
                  >
                    <div className="list-tab data-list-tab" style={{ width: "100%", padding: 0, gap: "20px", flexWrap: "wrap" }}>
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                           <div
                           key={id}
                           className="mb-3"
                           style={{
                               width: "100%",
                            //    flex: "1 1 calc(50% - 10px)",
                            flexWrap: "wrap",
                            //    marginTop:
                            //        window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                            //        (((toggle === 1 || toggle === 2) && (id === 1 || id === 2)) ||
                            //            ((toggle === 3 || toggle === 4) && (id === 3 || id === 4)))
                            //            ? "290px"
                            //            : "0",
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
                                    <div className="p-3 mt-2 bg-light rounded" style={{ width: "100%", boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",  textAlign: "justify" }}>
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

export default DocumentAutotabtwo;
