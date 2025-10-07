import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const DocumnetComunicationTabtwo = () => {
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
            // height:'500px'
        },
        tabNav: {
            // width:"400px",
            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "650px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
            // height:'400px'
        },
        // Apply mobile-specific styles for tabNav

        tabButton: {
            padding: "20px",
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
            // height:"350px",
            overflowY:"auto",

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
            { id: 1, title: " 	What are these standards?", description: "The listed ISO/IEC standards are internationally recognized frameworks for managing information security, privacy, and cybersecurity risks, particularly in cloud services, telecommunications, and critical communication infrastructure.<ul><li>ISO/IEC 27001 – Information Security Management System (ISMS)</li><li>A globally recognized standard for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS). It provides a risk-based approach to protect confidentiality, integrity, and availability of information.</li><li>ISO/IEC 27701 – Privacy Information Management System (PIMS)</li><li>An extension to ISO/IEC 27001, focusing on privacy data protection and compliance with data protection laws such as the GDPR (Europe), DPDP Act (India), and CCPA (USA).</li><li>ISO/IEC 27017 – Security Controls for Cloud-based Communication Services </li><li>A standard providing cloud-specific information security controls for organizations that offer or use cloud services.</li><li>ISO/IEC 27019 – Cybersecurity for Critical Communication Infrastructure </li></ul> A security framework designed for critical communication and energy infrastructure, ensuring cybersecurity measures for telecom networks, smart grids, and industrial automation." },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> These standards are published by the International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC).</li><br> In India, various government bodies oversee compliance and enforcement:<br><ul><li>Bureau of Indian Standards (BIS) – Adopts ISO standards for national implementation.</li><li>Ministry of Electronics and Information Technology (MeitY) – Implements data security and privacy policies.</li><li>CERT-In (Indian Computer Emergency Response Team) – Provides cybersecurity guidelines and incident response mandates.</li><li>Telecom Regulatory Authority of India (TRAI) & Department of Telecommunications (DoT) – Oversee cybersecurity compliance for telecom providers.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li>These standards apply to a wide range of organizations handling sensitive information, cloud-based services, and critical communication infrastructure, including: </li><b>Telecom Operators & Internet Service Providers (ISPs) - </b><ul><li>(Reliance Jio, Airtel, Vodafone-Idea, BSNL, etc.)</li></ul><b>Cloud Service Providers (CSPs)</b><ul><li>(AWS, Microsoft Azure, Google Cloud, IBM Cloud)</li></ul><b> Critical Infrastructure Operators</b><ul><li>(Energy, Utilities, Railways, Healthcare, Defense Communications)</li></ul><b> Government & Public Sector Entities </b><ul><li>(E-Governance, Aadhaar Data Management, Digital India initiatives)</li></ul><b>Large Enterprises & IT Companies</b><ul><li>(Banks, Insurance, IT outsourcing firms, Data Centers)</li></ul><b>Software-as-a-Service (SaaS) Providers</b><ul><li>(Enterprise applications, cloud security platforms)</li></ul> " },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li> Yes and No.</li>ISO 27001 & 27701 are voluntary but often required by businesses to demonstrate security and privacy compliance.<ul><li>ISO 27017 is strongly recommended for cloud service providers and cloud-based telecom operators.</li><li>ISO 27019 is mandatory for organizations operating in critical communication sectors (e.g., telecom, energy, smart grids).</li></ul><b>In India:</b><ul><li>CERT-In mandates ISO 27001 compliance for organizations handling critical information infrastructure.</li><li>Government contracts & corporate policies often require companies to be ISO-certified.</li><li>Data protection laws (DPDP Act, 2023) enforce privacy controls that align with ISO 27701.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual IT security audits are recommended to ensure continuous compliance. </li><ul><li>ISO/IEC 27001 certification audits are required every 3 years, with annual surveillance audits.</li><li>For critical infrastructure (ISO 27019), cybersecurity audits are typically conducted every year.</li><li>Organizations handling financial transactions, personal data, or cloud services must perform regular risk assessments and vulnerability testing.</li></ul></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> Each standard has unique compliance requirements: </li><li>ISO/IEC 27001 – ISMS</li><li>Risk-based security approach to protect information assets.</li><li>Access controls & authentication mechanisms to prevent unauthorized access.</li><ul><li>Incident response & data breach management procedures.</li><li>Continuous monitoring & improvement of security controls.</li></ul><li>ISO/IEC 27701 – Privacy Information Management</li><ul><li>User data protection measures to comply with GDPR, DPDP Act, and CCPA.</li><li>Privacy impact assessment to mitigate data risks.</li><li>Roles & responsibilities for Data Protection Officers (DPOs).</li></ul><li>ISO/IEC 27017 – Cloud Security</li><ul><li>Cloud-specific security controls for data encryption and storage.</li><li>Shared security responsibility model between cloud service providers and customers.</li><li>Secure API access, multi-factor authentication, and data isolation for cloud users.</li></ul><li>ISO/IEC 27019 – Cybersecurity for Critical Infrastructure </li><ul><li>Industrial cybersecurity controls for telecom, energy, and SCADA systems.</li><li>Cyber resilience strategies to protect against network failures and cyberattacks.</li><li>Regular threat monitoring & incident reporting to government agencies.</li></ul></ul>" },
            { id: 7, title: " 	Where can I find the official standard documentation?", description: "<ul><li>You can purchase or access official ISO/IEC standards through: </li><ul><li>ISO Official Website</li><li>IEC Standards Portal</li><li>Bureau of Indian Standards (BIS) for Indian versions – https://www.services.bis.gov.in</li><li>Industry-specific compliance bodies (MeitY, CERT-In, TRAI, DoT)</li><li>Many organizations use third-party cybersecurity consultants for ISO audits, implementation, and compliance.</li></ul></ul>" },
            { id: 8, title: "  	What are the implications for the Indian Communications sector?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span>The adoption of these standards has major implications for India's telecommunications and IT sectors: <ul><li>Strengthened Cybersecurity Framework </li><ul><li>ISO 27019 compliance ensures that India's critical telecom infrastructure is resilient against cyber threats.</li><li>Cloud service providers and telecom firms must implement ISO 27017 security controls to protect sensitive user data.</li></ul><li>Compliance with Data Privacy Laws (DPDP Act, 2023 & GDPR)</li><ul><li>Telecom operators & cloud service providers must align with ISO 27701 for user data privacy compliance.</li><li>Companies that process financial transactions, mobile payments, or personal data must ensure privacy-by-design frameworks.</li></ul><li> Mandatory Audits & Vendor Certifications </li><ul><li>Government & enterprises require vendors to be ISO 27001-certified before granting contracts.</li><li>Public sector telecom initiatives (BharatNet, 5G rollout) must comply with security assurance requirements.</li></ul><li>Global Trust & Business Growth </li><ul><li>ISO certification helps Indian IT & telecom companies gain credibility in global markets.</li><li>Telecom firms handling cross-border data transfers must demonstrate compliance with global cybersecurity standards.</li></ul><li>National Security & Telecom Resilience</li><ul><li> Cybersecurity threats to telecom networks (5G, IoT, Smart Cities) require strict adherence to ISO 27019.</li><li> India’s critical communication infrastructure (government networks, emergency services, defense communication) is safeguarded through standardized security practices.</li></ul></li></ul> Final Takeaway<br> The implementation of ISO 27001, 27701, 27017, and 27019 is critical for Indian telecom, IT, and cloud service providers to enhance cyber resilience, data protection, and regulatory compliance." },
           

        ],
        tab2: [
            { id: 1, title: " What are these standards?", description: "The listed ISO/IEC standards are internationally recognized frameworks for securing network and communication systems, particularly in industrial automation, critical infrastructure, and identity & access management (IAM) for communication platforms. <ul><li> ISO/IEC 62443 – Industrial Automation & Communication System Security</li><li>A cybersecurity standard specifically designed for Industrial Control Systems (ICS) and Operational Technology (OT).</li><li>It provides security guidelines for critical infrastructure, manufacturing, energy, utilities, and telecom networks to protect against cyber threats.</li><li>ISO/IEC 24760 – Identity & Access Management (IAM) for Communication Platforms </li><li>Defines the security framework for managing identity and access control in digital communication platforms.</li><li>Ensures secure authentication, user identity verification, and access management for networked applications and cloud-based communication services.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>These standards are published by the International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC).</li><li>In India, the following government bodies oversee implementation and compliance:</li><ul><li> Bureau of Indian Standards (BIS) – Adopts ISO standards for national regulatory implementation.</li><li>Ministry of Electronics and Information Technology (MeitY) – Enforces cybersecurity policies for network security and identity management.</li><li>CERT-In (Indian Computer Emergency Response Team) – Mandates cybersecurity controls for critical infrastructure. </li><li>National Critical Information Infrastructure Protection Centre (NCIIPC) – Protects telecom, energy, and industrial automation sectors from cyberattacks.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li>These standards apply to organizations managing industrial networks, critical communications, and identity & access control in telecom infrastructure.</li><b> Industries & Sectors Impacted:</b><ul><li>Telecom Operators & Internet Service Providers (ISPs) </li><li>(Jio, Airtel, Vodafone-Idea, BSNL, etc.)</li><li>Industrial Automation & Critical Infrastructure </li><li>(Smart grids, energy utilities, SCADA systems, oil & gas networks)</li><li>Cloud Service Providers & IAM Platforms </li><li>(Microsoft Azure, AWS, Google Cloud, IBM Cloud Security)</li><li>Banking, Finance & E-Governance Platforms </li><li>(Handling secure identity verification for transactions)</li><li>Defense & Government Communications </li><li>(Military-grade secure networks, mission-critical operations)</li><li>IoT & Smart Cities Infrastructure</li><li>(Connected transport, public safety, and IoT-based services)</li></ul></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes and No.<ul><li>ISO/IEC 62443 is mandatory for companies operating critical infrastructure (energy, utilities, rail, telecom, manufacturing).</li><li>ISO/IEC 24760 is recommended but not mandatory for organizations implementing IAM solutions for secure communication platforms.</li><b>In India:</b><li>CERT-In requires telecom, energy, and industrial automation companies to implement ISO 62443 controls to protect against cyber threats.</li><li>Government contracts for telecom and cloud services often require compliance with IAM security frameworks.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual IT security audits are required to validate compliance. </li><ul><li>ISO 62443-certified companies must undergo cybersecurity assessments every year.</li><li>ISO 24760-compliant IAM systems must be regularly tested for access control security.</li></ul>Organizations handling critical infrastructure (telecom, energy, utilities) must conduct security audits at least once a year.</ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> Each standard has unique compliance requirements:</li><li>ISO/IEC 27001 – ISMS</li><li>Risk-based security approach to protect information assets.</li><li>Access controls & authentication mechanisms to prevent unauthorized access.</li><ul><li>Incident response & data breach management procedures.</li><li>Continuous monitoring & improvement of security controls.</li></ul><li> ISO/IEC 27701 – Privacy Information Management</li><ul><li>User data protection measures to comply with GDPR, DPDP Act, and CCPA.</li><li>Privacy impact assessment to mitigate data risks.</li><li>Roles & responsibilities for Data Protection Officers (DPOs).</li></ul><li>ISO/IEC 27017 – Cloud Security</li><ul><li>Cloud-specific security controls for data encryption and storage.</li><li>Shared security responsibility model between cloud service providers and customers.</li><li>Secure API access, multi-factor authentication, and data isolation for cloud users.</li></ul><li> ISO/IEC 27019 – Cybersecurity for Critical Infrastructure</li><ul><li>Industrial cybersecurity controls for telecom, energy, and SCADA systems.</li><li>Cyber resilience strategies to protect against network failures and cyberattacks.</li><li>	Regular threat monitoring & incident reporting to government agencies.</li></ul></ul>" },

            { id: 7, title: " 	Where can I find the official standard documentation?", description: "<ul><li> You can purchase or access official ISO/IEC standards through:</li><li>ISO Official Website </li><ul><li>Bureau of Indian Standards (BIS) for Indian versions </li><li>Industry regulatory bodies such as MeitY, CERT-In, TRAI, and NCIIPC </li><li>For implementation guidelines, many cybersecurity consultants provide ISO 62443 & 24760 compliance assessment services.</li></ul></ul>" },

            { id: 8, title: " 	What are the implications for the Indian Communications sector?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> The adoption of ISO/IEC 62443 & 24760 has major implications for India's telecom, industrial automation, and cloud-based identity management sectors. <br><br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> Strengthened Security for Critical Telecom Infrastructure <ul><li>  ISO 62443 ensures industrial automation & telecom networks are protected from cyberattacks.</li><ul><li>Telecom providers must enhance security for 5G, IoT, and cloud networks.</li><li>Prevents ransomware attacks & network disruptions for critical infrastructure.</li></ul></li><li> Compliance with Government & Industrial Cybersecurity Frameworks</li><ul><li>CERT-In requires industrial & telecom firms to implement cybersecurity measures aligned with ISO 62443.</li><li>IAM-based security models (ISO 24760) help protect telecom subscriber data, authentication, and access control. </li></ul></li><li> Secure IAM Implementation for Cloud-Based Telecom Services </li><ul><li>Telecom & IT companies implementing IAM solutions (identity verification, user authentication, access management) must comply with ISO 24760.</li></ul></li><li>Risk Mitigation for IoT & Smart Cities Infrastructure</li><ul><li>ISO 62443 is essential for IoT security in smart grids, connected transport, and government networks.</li></ul></li><li>Improved National Security & Resilience </li><ul><li>India’s telecom & critical communication infrastructure must be protected from cyberattacks by foreign adversaries.</li><li>ISO compliance strengthens national cybersecurity resilience for industrial automation & telecom networks.</li></ul></li></ul>Final Takeaway <br> The ISO/IEC 62443 and 24760 standards are critical for India’s telecom, IT, industrial automation, and cybersecurity sectors. These frameworks help secure network infrastructure, protect telecom identity management, and mitigate cyber risks for critical communication systems. " },

        ],
        // tab3: [
        //     { id: 1, title: "Business Continuity & Risk Management Audits", description: "An overview of the industrial revolutions and their influence on society." },
        //     { id: 2, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These standards ensure business continuity, risk mitigation, and resilience planning for telecom infrastructure and communication networks." },
        //     { id: 3, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> International Organization for Standardization (ISO) & ITU-T (Telecommunication Standardization Sector) (Global).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> National Critical Information Infrastructure Protection Centre (NCIIPC), Government of India." },
        //     { id: 4, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Telecom operators, data center providers, and communication service platforms." },
        //     { id: 5, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes – NCIIPC mandates business continuity and disaster recovery planning for critical communication infrastructure." },
        //     { id: 6, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Annual risk management and business continuity audits." },
        //     { id: 7, title: "What are the key standards under this category?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 22301 – Business Continuity Management System (BCMS).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO 31000 – Risk Management Framework." },
        //     { id: 8, title: "What are the key standards under this category", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (India): NCIIPC Guidelines.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (Global): ISO 22301 – Business Continuity." },


        // ],
        // tab4: [
        //     { id: 1, title: "PCI Standards for Telecom & Communication Payments", description: "An overview of the industrial revolutions and their influence on society." },
        //     { id: 2, title: "What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The Payment Card Industry Data Security Standard (PCI DSS) ensures secure digital transactions for telecom payments, online bill processing, mobile wallets, and communication service subscriptions." },
        //     { id: 3, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Payment Card Industry Security Standards Council (PCI SSC) (Global).<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Reserve Bank of India (RBI) Digital Payment Security Guidelines (India)." },
        //     { id: 4, title: "Who does this apply to?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Automotive dealerships, public transport operators, fuel station networks, and mobility payment providers." },
        //     { id: 5, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span> Yes – RBI mandates PCI DSS compliance for all telecom payment transactions and digital wallet services." },
        //     { id: 6, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Annual PCI DSS compliance audits and risk assessments." },
        //     { id: 7, title: "What are the key standards under this category?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI DSS v4.0 – Security framework for telecom payment processing.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI PTS – Secure PIN transaction systems for mobile recharge, bill payments, and ISP billing.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI PA-DSS – Secure software applications for telecom financial transactions.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI SSF (Software Security Framework) – Security standards for custom telecom billing and subscription payment solutions" },
        //     { id: 8, title: "What are the key standards under this category", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (India): RBI Guidelines on Payment Security.<br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>📌</span> Reference (Global): PCI DSS Compliance" },


        // ],


    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div style={{ marginTop: '100px' }}>

            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}>(ISO & PCI)  </span>Standards FAQ's
            </h1>
            <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }} className="aeroducoment-data">
                {/* Tab Navigation */}
                <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="bfsa-nav-data-tab">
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
                        Information Security & Cybersecurity Audits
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
                       Network & Communication System Audits
                    </button>
                    {/* <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab3" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab3")}
                     className="tab-button-width"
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
                        Business Continuity & Risk Management Audits
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab4" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab4")}
                     className="tab-button-width"
                     onMouseEnter={(e) => {
                        if (activeTab !== "tab4") {
                            e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                            e.currentTarget.style.color = "#fff"; // Change text to white
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (activeTab !== "tab4") {
                            e.currentTarget.style.backgroundColor = ""; // Revert background
                            e.currentTarget.style.color = ""; // Revert text color
                        }
                    }}
                   >
                       PCI Standards for Telecom & Communication Payments
                    </button> */}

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
                    <div className="list-tab data-list-tab" style={{ width: "100%", padding: 0,  gap: "10px", flexWrap: "wrap" }}>
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                            <div
                            key={id}
                            className="mb-3"
                            style={{
                                width: "100%",
                                flexWrap: "wrap",
                                // marginTop:
                                //     window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                                //     (((toggle === 1 || toggle === 2) && (id === 1 || id === 2))
                                //         )
                                //         ? "580px"
                                //         : "0",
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

export default DocumnetComunicationTabtwo;
