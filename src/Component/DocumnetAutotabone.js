import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const DocumnetAutotabone = () => {
    // const [activeTab, setActiveTab] = useState("tab1");

    const handleTabClick = (tab) => setActiveTab(tab);
    const navigate = useNavigate();
 const location = useLocation();
    
    // Extract active tab from URL
    const queryParams = new URLSearchParams(location.search);
    const initialTab = queryParams.get("activeTab") || "tab1"; 
    const [activeTab, setActiveTab] = useState(initialTab);
   
   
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
            // height:"450px",
        },
        tabNav: {
            // width:"400px",
            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "450px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
        },
        // Apply mobile-specific styles for tabNav

        tabButton: {
            padding: "15px",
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
    //    height: "350px",
    //         overflow: "auto"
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

            { id: 1, title: "What is this regulation?", description: "<ul><li> UNECE WP.29 (UN Regulation No. 155) establishes cybersecurity requirements for connected vehicles, mandating the implementation of a Cybersecurity Management System (CSMS). It ensures vehicle manufacturers follow structured risk assessments, cybersecurity controls, and lifecycle security management to mitigate cyber threats This regulation is crucial for ensuring cybersecurity in modern vehicles, particularly those integrating V2X (Vehicle-to-Everything), ADAS (Advanced Driver Assistance Systems), EV infrastructure, and telematics.</ul></li>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> United Nations Economic Commission for Europe (UNECE), specifically WP.29 (World Forum for Harmonization of Vehicle Regulations), sets the UN R155 standard. </li><li> Indian regulators like ARAI (Automotive Research Association of India) and MoRTH (Ministry of Road Transport and Highways) oversee compliance for Indian vehicle manufacturers exporting to UNECE countries. </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <b>The regulation applies to:</b><ul><li>  OEMs (Original Equipment Manufacturers) – Car, truck, and two-wheeler manufacturers exporting to UNECE member states.</li><li> EV & Connected Vehicle Manufacturers – Companies producing autonomous, electric, and software-defined vehicles (SDVs). </li><li> Automotive Suppliers – Tier-1 and Tier-2 component makers, especially for ECUs, telematics, V2X, and ADAS systems.</li><li> Fleet & Mobility Service Providers – Companies offering vehicle fleets, rental services, and smart mobility solutions. </li><li> Although focused on automobiles, the principles of CSMS also influence next-gen mobility solutions, including rail and autonomous transport systems.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 24px; min-width: 30px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Yes, compliance is mandatory</strong> for vehicle manufacturers exporting to UNECE member countries, including the EU, Japan, South Korea, and others.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 24px; min-width: 30px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            Vehicles must obtain type approval for cybersecurity readiness before being allowed on the market.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 24px; min-width: 30px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            Non-compliance can result in vehicle recalls, fines, or bans on selling vehicles in UNECE markets.
        </div>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Mandatory annual cybersecurity audits are required for vehicle manufacturers to maintain compliance.</li><li> The CSMS must be reviewed and updated throughout the vehicle lifecycle. </li><li> Incident reporting and cybersecurity risk assessments must be conducted regularly and whenever new vulnerabilities are discovered.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<b><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> UNECE WP.29 (UN R155) mandates a Cybersecurity Management System (CSMS) covering:</b> <br><br><b>A. Cyber Risk Management & Threat Assessment</b><ul><li> Identifying and mitigating risks to V2X, ADAS, infotainment, telematics, and connected vehicle systems.</li><li>Conducting regular penetration testing and risk assessments.</li></ul><b> B. Incident Detection & Response</b> <ul><li>Implementing real-time monitoring and rapid incident response for vehicle cyber threats.</li><li>Establishing a framework for cybersecurity incident reporting and mitigation. </li></ul><b> C. Secure Vehicle Lifecycle Management</b> <ul><li>Ensuring cybersecurity is integrated into vehicle design, development, and post-sale updates. </li><li>Over-the-air (OTA) updates and security patching mechanisms must be in place.</li></ul><b> D. Secure Software & Hardware Supply Chain</b><ul><li>Securing ECUs, communication modules, and third-party software components. </li><li>Conducting supplier security assessments and ensuring cybersecurity compliance.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li>UNECE WP.29 Official Website: https://unece.org/transport/vehicle-regulations.</li>
              <li> UN R155 (Cybersecurity and CSMS) Documentation: Available through UNECE WP.29 repository.</li>
               <li> MORTH & ARAI Guidelines for India: https://morth.nic.in | https://www.araiindia.com </li>
               <li> Indian automotive exporters must coordinate with ARAI and MoRTH for compliance requirements and type approvals.</li></ul>
                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Mandatory for Indian Vehicle Exporters –</strong> Ensures Indian-made connected and EV vehicles comply with UNECE cybersecurity standards.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Cybersecurity-Embedded Vehicle Development –</strong> OEMs must integrate security-by-design in software-defined vehicles (SDVs).
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Rail & Mobility Operators Benefit –</strong> While focused on automotive, the CSMS approach can improve cybersecurity in smart rail and autonomous transport.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Impact on Supply Chain & Tier-1 Suppliers –</strong> Component manufacturers (ECUs, ADAS, telematics, infotainment, etc.) must align with cybersecurity regulations.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Higher R&D & Compliance Costs for OEMs –</strong> Indian automotive firms must invest in cybersecurity training, incident response, and secure development practices.
        </div>
    </li>
</ul>

                <strong> Conclusion:</strong>
               <ul><li>UNECE WP.29 (UN R155) is a game-changer for Indian automotive manufacturers exporting to global markets. Compliance ensures vehicle cybersecurity, reduces risks, and future-proofs next-gen mobility solutions.</li></ul>

            
                 `
            }

        ],
        tab2: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> ISO/SAE 21434 is an international standard that establishes cybersecurity risk management practices for road vehicles. It provides a structured framework for identifying, assessing, and mitigating cybersecurity threats across the entire vehicle lifecycle, from design and development to production, operation, maintenance, and decommissioning. This standard ensures that connected, electric, and autonomous vehicles (EVs, ADAS, V2X systems, and telematics) are secured against cyber threats, preventing unauthorized access, data breaches, and system failures.</li></ul>" },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> <b>The standard is developed and maintained by:</b></li> <ul><li>  International Organization for Standardization (ISO) </li><li>  Society of Automotive Engineers (SAE International)</li></ul><li> <b>In India, cybersecurity for road vehicles is overseen by: </li><ul><li>Ministry of Road Transport and Highways (MoRTH) </li><li>Automotive Research Association of India (ARAI)</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <b>ISO/SAE 21434 applies to:</b><ul><li>  Automobile OEMs (Original Equipment Manufacturers) – Passenger cars, commercial vehicles, and EV manufacturers.</li><li> Tier-1 & Tier-2 Automotive Suppliers – Manufacturers of ECUs, telematics systems, infotainment, and ADAS components. </li><li>  Software Developers & Automotive IT Providers – Companies developing secure vehicle operating systems, V2X communication software, and autonomous driving algorithms.</li><li>  Fleet Operators & Mobility Service Providers – Firms offering connected fleet management, ride-sharing, and autonomous vehicle services. </li><li>  Rail & Next-Gen Mobility – Applies to autonomous rail transport, smart mobility infrastructure, and EV charging networks.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
    <div style="flex-grow: 1;">
        Yes, ISO/SAE 21434 is not legally mandatory, but compliance is critical for global market access, especially in the EU, US, Japan, and other regulated markets.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
    <div style="flex-grow: 1;">
        It aligns with UNECE WP.29 (UN R155), which requires automotive manufacturers exporting to UNECE member countries to implement a certified cybersecurity framework (CSMS).
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span style="font-size: 18px; min-width: 24px; text-align: center;">✅</span>
    <div style="flex-grow: 1;">
        Many OEMs and Tier-1 suppliers now require ISO/SAE 21434 compliance as part of their supply chain cybersecurity policies.
    </div>
</div>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>  Annual cybersecurity audits are recommended to ensure compliance with ISO/SAE 21434 and UNECE WP.29 (UN R155).</li><li>  Threat analysis and risk assessments (TARA) must be conducted regularly to detect emerging cyber threats.</li><li> Compliance reviews and penetration testing must be performed before launching new vehicle models or major software updates. </li><li>  Continuous monitoring of cybersecurity threats is required throughout the vehicle’s operational lifecycle.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> ISO/SAE 21434 mandates a structured cybersecurity engineering process covering:</b><br><br><b>A. Cyber Risk Management & Threat Assessment</b><ul><li>Conduct Threat Analysis and Risk Assessments (TARA) for V2X, ADAS, infotainment, and telematics systems.</li><li>Implement secure software and hardware design principles to prevent cyber vulnerabilities.</li></ul><b> B. Secure Development & Testing </b><ul><li>  Apply secure coding practices in vehicle software development.</li><li>  Perform penetration testing, vulnerability assessments, and security validation at every stage.</li></ul><b>C. Incident Detection & Response.</b><ul><li>  Establish real-time monitoring for cybersecurity threats in vehicle networks. </li><li>  Develop an incident response and mitigation framework for cyberattacks. </li></ul> <b>D. Secure Supply Chain & Lifecycle Management</b> <ul><li>  Ensure third-party components meet cybersecurity standards. </li><li> Implement continuous security updates and OTA (Over-The-Air) patching for connected vehicles.</li></ul> " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<b>The official ISO/SAE 21434 standard can be obtained from:</b>
             <ul><li> ISO Website: https://www.iso.org</li>
              <li>  SAE International Website: https://www.sae.org </li>
             <li> UNECE WP.29 Cybersecurity Guidelines: https://unece.org/transport/vehicle-regulations.</li></ul>
               
                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
              <div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Mandatory for Indian Automotive Exports –</strong> OEMs exporting to UNECE markets must integrate ISO/SAE 21434 for type approvals.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Cybersecurity-Embedded Vehicle Development –</strong> Ensures secure design for SDVs (Software-Defined Vehicles), EVs, and connected fleets.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Smart Rail & Next-Gen Mobility Security –</strong> Applies to autonomous rail systems, electric buses, and intelligent transport infrastructure.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Impact on Supply Chain & Tier-1 Suppliers –</strong> Component manufacturers (ECUs, ADAS, telematics, infotainment, etc.) must align with cybersecurity regulations.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Higher R&D & Compliance Costs for OEMs –</strong> Indian automotive firms must invest in cybersecurity training, incident response, and secure development practices.
    </div>
</div>
 <strong> Conclusion:</strong>
               <ul><li>  UNECE WP.29 (UN R155) is a game-changer for Indian automotive manufacturers exporting to global markets. Compliance ensures vehicle cybersecurity, reduces risks, and future-proofs next-gen mobility solutions.</li></ul>

            
                 `
            }

        ],
        tab3: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The NHTSA (National Highway Traffic Safety Administration) Cybersecurity Best Practices for Modern Vehicles is a voluntary guidance framework aimed at improving the cyber resilience of connected and automated vehicles. It provides recommendations for OEMs, suppliers, and software developers to integrate cybersecurity risk management, secure software development, threat detection, and response throughout a vehicle's lifecycle. The guidelines focus on protecting ECUs, V2X communications, telematics, ADAS, and other digital automotive systems from cyber threats.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The National Highway Traffic Safety Administration (NHTSA), a part of the U.S. Department of Transportation (DOT), is responsible for developing and issuing these guidelines. While NHTSA does not mandate cybersecurity regulations, its best practices are widely followed by automakers exporting to the United States.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <b>The guidelines apply to:</b><ul><li>  OEMs (Original Equipment Manufacturers) – Passenger, commercial, and autonomous vehicle manufacturers.</li><li> Tier-1 & Tier-2 Automotive Suppliers – Manufacturers of ECUs, telematics systems, infotainment, and ADAS components. </li><li>  Software Developers & Automotive IT Providers – Companies developing secure vehicle operating systems, V2X communication software, and autonomous driving algorithms.</li><li>  Fleet Operators & Mobility Service Providers – Firms offering connected fleet management, ride-sharing, and autonomous vehicle services. </li><li>  Rail & Next-Gen Mobility – Applies to autonomous rail transport, smart mobility infrastructure, and EV charging networks.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description:`<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>❌</span>
    <div style="flex-grow: 1;">
        <strong>No, compliance is voluntary, but highly recommended for automakers selling vehicles in the U.S. market.</strong>
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        <strong>Many OEMs and Tier-1 suppliers voluntarily follow these best practices to:</strong>
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span>✅</span>
    <div style="flex-grow: 1;">
        Avoid cybersecurity liabilities, vehicle recalls, and safety concerns.
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span style="margin-left: 20px;">*</span>
    <div style="flex-grow: 1;">
        Align with global cybersecurity standards like ISO/SAE 21434 and UNECE WP.29 (UN R155).
    </div>
</div>

<div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
    <span style="margin-left: 20px;">*</span>
    <div style="flex-grow: 1;">
        Enhance consumer trust in connected and autonomous vehicle security.
    </div>
</div>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>  While NHTSA does not require formal audits, it recommends continuous cybersecurity assessments.</li><li>  OEMs and suppliers should conduct security audits annually to detect vulnerabilities. </li><li>  Penetration testing and threat modelling should be performed before launching new vehicle models or software updates. </li><li>  Ongoing monitoring and incident response planning are essential to detect and mitigate cyber threats in real time.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> NHTSA’s best practices emphasize a layered cybersecurity approach, including:</b><br><br><b>A. Risk Management & Secure Software Development</b><ul><li>  Implement Threat Analysis and Risk Assessment (TARA) for V2X, ADAS, and telematics systems. </li><li>  Apply secure coding, encryption, and secure boot mechanisms to prevent cyber exploits.</li></ul><b> B. Threat Detection & Incident Response</b> <ul><li>  Develop real-time monitoring for cyber threats and rapid incident response protocols.</li><li>  Encourage collaboration between automakers, cybersecurity researchers, and regulators to detect and report vulnerabilities. </li></ul> <b>C. Secure Supply Chain & Over-the-Air (OTA) Updates</b><ul><li>  Ensure third-party components and suppliers comply with cybersecurity standards. </li><li>  Implement secure OTA updates for continuous patching of software vulnerabilities. </li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li> NHTSA Official Website: https://www.nhtsa.gov</li>
            <li>NHTSA Cybersecurity Best Practices: https://www.nhtsa.gov/technology-innovation/vehicle-cybersecurity</li>
             <li>Global Automotive Cybersecurity Standards:</li>
             <li>ISO/SAE 21434: https://www.iso.org </li><li> UNECE WP.29 (UN R155): https://unece.org/transport/vehicle-regulations</li></ul>
               
                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Key for Indian OEMs Exporting to the U.S. – Adopting NHTSA best practices ensures market access and reduces cybersecurity risks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Alignment with Global Standards – Helps Indian automakers comply with ISO/SAE 21434, WP.29 (UN R155), and CERT-In mandates.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Stronger Security for Smart Vehicles & EVs – Enhances cybersecurity in connected, autonomous, and electric vehicle ecosystems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Rail & Smart Mobility Applications – Principles apply to autonomous rail, electric buses, and intelligent transport systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Supply Chain Readiness – Tier-1 and Tier-2 suppliers must strengthen cybersecurity in ECUs, V2X, and software-defined vehicles.</span>
    </li>
</ul>

               <strong> Conclusion:</strong><br>
              While NHTSA’s cybersecurity best practices are voluntary, they provide a critical framework for securing modern vehicles. Indian automakers, EV manufacturers, and next-gen mobility providers can leverage these guidelines to enhance cybersecurity resilience, meet global compliance expectations, and ensure a safer automotive future
            
                 `
            }

        ],
        tab4: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> IEC 62443 is an international cybersecurity standard that establishes best practices for securing Industrial Automation and Control Systems (IACS), including SCADA, IoT-enabled infrastructure, and OT (Operational Technology) networks. It provides a structured risk-based approach to protecting industrial communication networks from cyber threats, unauthorized access, and system disruptions. The standard defines security policies, system architecture, access control, and incident response to ensure cyber resilience in critical infrastructure.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> International Electrotechnical Commission (IEC) develops and maintains the IEC 62443 standard. </li><li>  National Critical Information Infrastructure Protection Centre (NCIIPC), CERT-In, and the Central Electricity Authority (CEA) oversee cybersecurity for industrial control systems in India.</li><li>  Bureau of Indian Standards (BIS) may incorporate IEC 62443 into national cybersecurity guidelines.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li>  IEC 62443 applies to organizations operating industrial networks and critical infrastructure, including: </li><li>  Energy & Power Utilities – Smart grids, power generation plants, and substations. </li><li>  Rail & Intelligent Transport Systems – Automated metro networks, smart railways, and infrastructure control centers. </li><li>  Automotive & Industrial Manufacturing – Factories, robotic automation, and supply chain systems. </li><li>  Oil & Gas, Process Industries – Refineries, pipelines, and petrochemical plants. </li><li>  IoT & Smart Cities – Industrial IoT, cloud-based automation, and AI-driven operations.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li>  IEC 62443 is not legally mandatory, but it is widely adopted as a global best practice for securing industrial networks. </li><li>  In India, compliance may be required for power, transportation, and critical infrastructure operators under CERT-In, NCIIPC, and CEA cybersecurity guidelines. </li><li>  Many OEMs, system integrators, and industrial service providers require compliance as part of supply chain security assessments. </li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>  Annual cybersecurity audits are recommended to ensure compliance with IEC 62443. </li><li>  Continuous monitoring and real-time security assessments should be implemented for SCADA, IoT, and OT networks. </li><li>  Vulnerability testing and penetration testing should be conducted before deploying new systems or major upgrades. </li><li>  Organizations should perform incident response drills regularly to test resilience and disaster recovery.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> IEC 62443 defines a multi-layered security approach to protect industrial control systems:</b> <br><br> <b> A. Network & System Security Architecture</b><ul><li>  Implement segmented industrial networks (IT-OT separation) to reduce cyber risks.  </li><li>  Secure SCADA, IoT, and industrial automation systems with firewalls and intrusion detection systems (IDS). </li></ul><b> B. Secure Access Control & Identity Management </b><ul><li>  Role-based access control (RBAC) and multi-factor authentication (MFA) for industrial systems. </li><li>  Secure remote access to critical OT systems. </li></ul><b> C. Cyber Threat Monitoring & Incident Response </b><ul><li>  Implement real-time monitoring of industrial networks for cyber threats. </li><li>  Define an incident response and disaster recovery (DR) strategy. </li></ul><b> D. Secure Supply Chain & Vendor Risk Management </b><ul><li>  Ensure that third-party vendors and contractors follow cybersecurity standards. </li><li>  Conduct security audits on equipment suppliers and software vendors.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li><b>The official IEC 62443 standard can be accessed from:</b></li>
            <ul><li> IEC Official Website: https://www.iec.ch </li>
            <li>  NCIIPC Critical Infrastructure Protection: https://nciipc.gov.in</li>
            <li>  BIS (Bureau of Indian Standards) for Indian Industry Adoption: https://www.bis.gov.in </li></ul>
            <li> Organizations handling critical infrastructure and industrial networks should consult IEC-certified cybersecurity experts for compliance implementation.</ul>
               
                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
            <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Essential for Smart Rail & Metro Systems – Protects automated metro, signaling, and rail control networks from cyberattacks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Key for Securing Connected & Autonomous Vehicles – Helps OEMs and Tier-1 suppliers secure automotive manufacturing and connected vehicle networks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Improves Industrial & Supply Chain Security – Strengthens cybersecurity for automotive factories, EV charging networks, and logistics infrastructure.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Reduces Cyber Risks in Power & Transport Systems – Enhances resilience against ransomware, industrial espionage, and supply chain attacks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Future-Proofing Indian Critical Infrastructure – Aligns railways, energy utilities, and industrial automation with global cybersecurity standards.</span>
    </li>
</ul>
  <strong> Conclusion:</strong><br>
             IEC 62443 is crucial for securing industrial networks in India's energy, rail, and automotive sectors. By adopting network segmentation, real-time monitoring, and supply chain security, Indian industries can enhance resilience, meet global compliance standards, and future-proof next-gen mobility and infrastructure.
            
                 `
            }

        ],
        tab5: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The General Data Protection Regulation (GDPR) is a European Union (EU) law designed to protect personal data and privacy of individuals within the EU. It establishes strict data security, privacy rights, and compliance requirements for organizations that collect, store, process, or transfer personal data of EU citizens. </li><li>  For automotive, rail, and next-gen mobility sectors, GDPR applies to connected vehicles, smart rail systems, and digital mobility services that handle GPS tracking, in-vehicle infotainment data, biometric authentication, telematics, and autonomous vehicle sensor data. It ensures user privacy, transparency, and security, preventing unauthorized data collection, cyber risks, and privacy violations. </li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>  European Commission & European Data Protection Board (EDPB) oversee GDPR enforcement.</li><li>  Supervisory Authorities (SAs) in each EU country monitor compliance. </li><li>  India’s Data Protection Board (DPB) under the Digital Personal Data Protection (DPDP) Act, 2023 aligns with GDPR principles for domestic applications. </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <b>GDPR applies to: </b><ul><li>  Automotive OEMs & Tier-1 Suppliers – Companies manufacturing connected vehicles, infotainment systems, telematics, and ADAS. </li><li>  Railway & Metro Operators – Smart ticketing, passenger data collection, and real-time monitoring systems. </li><li>  Mobility-as-a-Service (MaaS) Providers – Ride-sharing, fleet management, and autonomous transport platforms handling user profiles, payment information, and location tracking. </li><li>  EV Charging Networks & Smart Transport Infrastructure – Collecting driver authentication and transaction records. </li><li> Even if an Indian company is based outside the EU, GDPR applies if it processes data of EU citizens.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Yes, compliance is mandatory for any organization that handles personal data of EU residents, even if it operates from outside the EU.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Non-compliance can result in penalties up to €20 million or 4% of global annual revenue, whichever is higher.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Indian companies dealing with EU-based customers, suppliers, or business partners must ensure GDPR compliance.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>  Annual GDPR compliance audits are recommended for companies processing large volumes of personal data. </li><li>  Data Protection Impact Assessments (DPIA) are required for high-risk data processing activities, such as autonomous driving systems and real-time passenger tracking. </li><li>  Continuous monitoring and breach reporting must be maintained, with 72-hour mandatory reporting for any data breach.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b> GDPR mandates Privacy by Design and Default principles across:</b> <br><br><b> A. Data Collection & Processing Transparency </b><ul><li>  Obtain explicit user consent before collecting personal data.  </li><li>  Clearly define how, why, and where data is used and stored.</li></ul><b> B. Data Security & Protection</b> <ul><li>  Implement end-to-end encryption, anonymization, and role-based access controls for user data. </li><li>  Secure IoT-enabled transport networks, vehicle telematics, and smart infrastructure from cyber threats.</li></ul><b> C. User Rights & Consent Management </b><ul><li>  Provide users with rights to access, modify, delete, or restrict their data usage. </li></ul><b> D. Breach Notification & Data Governance </b><ul><li>  Report data breaches within 72 hours to regulatory authorities. </li><li>  Maintain comprehensive audit logs and conduct periodic risk assessments.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li><b>Official GDPR Website (European Commission): https://gdpr.eu</b></li>
             <ul><li>  European Data Protection Board (EDPB) Guidelines: https://edpb.europa.eu</li>
             <li> India’s Digital Personal Data Protection (DPDP) Act, 2023 (Aligned with GDPR Principles): https://www.meity.gov.in</li>
             <li>  Companies should also work with legal advisors or GDPR compliance specialists to ensure full implementation. </li></ul>
               
                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
                    <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>
          <span><strong>Essential for Automotive & Mobility Exports to the EU</strong> – Indian OEMs, Tier-1 suppliers, 
          and transport companies dealing with EU customers must comply.</span>
        </li>
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>
          <span><strong>Enhanced Cybersecurity for Connected & Autonomous Vehicles</strong> – GDPR ensures data privacy in telematics, V2X, and in-vehicle analytics.</span>
        </li>
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>
          <span><strong>Stronger Passenger Data Protection for Smart Rail & Metro Systems</strong> – Protects real-time monitoring, ticketing, and location tracking data.</span>
        </li>
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>
          <span><strong>Impact on EV Charging & Mobility-as-a-Service (MaaS)</strong> – Companies must secure driver authentication, payment processing, and ride-tracking systems.</span>
        </li>
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>
          <span><strong>Alignment with India’s DPDP Act</strong> – Indian regulations are influenced by GDPR, so early adoption helps future-proof compliance.</span>
        </li>
      </ul><strong> Conclusion:</strong><br><br>
             GDPR is critical for Indian automakers, rail operators, and mobility providers operating in EU markets. By adopting Privacy by Design, 
                strong encryption, and transparent data processing, Indian companies can ensure regulatory compliance, enhance customer trust, and enable seamless global market access
                 `
            }

        ],
        tab6: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The emerging U.S. regulations on foreign technology in connected vehicles focus on restricting the use of foreign-made hardware, software, and digital infrastructure in automated, connected, electric, and smart vehicles due to national security concerns. These regulations aim to prevent cybersecurity risks, unauthorized data access, and potential espionage by controlling the use of foreign-built telematics, GPS modules, AI-driven vehicle control units, V2X communication systems, and cloud-based platforms.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li><b> Several U.S. government agencies oversee these regulations:</b></li>  <ul><li>	National Highway Traffic Safety Administration (NHTSA) – Oversees automotive cybersecurity and safety standards. </li><li>	Department of Commerce (DoC) – Implements foreign technology trade restrictions and supply chain regulations. </li><li>	Federal Communications Commission (FCC) – Regulates telecom and data transmission security in connected vehicles. </li><li> 	Committee on Foreign Investment in the United States (CFIUS) – Reviews foreign technology risks in critical infrastructure.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "These regulations apply to:<br><ul><li>	Automobile OEMs (Original Equipment Manufacturers) – U.S. and foreign manufacturers selling vehicles in the U.S. market. </li><li> Tier-1 & Tier-2 Automotive Suppliers – Companies producing ECUs, telematics, infotainment, ADAS, and mobility AI software.</li><li> 	EV & Smart Mobility Solution Providers – Firms handling EV charging, autonomous fleet management, and cloud-based vehicle services.</li><li> 	Foreign Technology Companies – Manufacturers supplying critical vehicle software, chips, and telecommunication modules. </li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Yes, compliance is becoming mandatory for all OEMs and suppliers selling connected vehicles in the U.S.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Vehicles using restricted foreign components may face import restrictions, higher tariffs, or outright bans.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Non-compliance could lead to cybersecurity risks, recalls, and blocked access to the U.S. market.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> 	Annual cybersecurity audits may be required for OEMs and suppliers. </li><li> 	Supply chain security reviews must be conducted before vehicle approvals. </li><li> 	Penetration testing and vulnerability assessments should be conducted before deploying foreign-sourced vehicle components.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The regulations focus on securing the automotive supply chain and removing foreign cybersecurity threats:<br> <br> <b>A. Supply Chain Transparency & Secure Sourcing </b><br><ul><li>  Restrict use of components from high-risk foreign entities (e.g., Chinese telematics, AI processors, and communication chips). </li><li>  Implement secure sourcing and alternative U.S.-approved components.</li></ul><b> B. Cybersecurity & Risk Mitigation </b><ul><li>  Follow NHTSA’s cybersecurity best practices for vehicle data protection and software integrity. </li><li>  Conduct penetration testing and vulnerability assessments on imported vehicle technologies </li></ul><b> C. Secure Communication & Data Privacy </b><ul><li>  Ensure V2X (Vehicle-to-Everything) communication and infotainment systems comply with FCC telecom security policies. </li><li>  Encrypt data transfers and prevent unauthorized access to connected vehicle networks. </li></ul> " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li> 	NHTSA Cybersecurity Framework: https://www.nhtsa.gov </li>
                  <li> Department of Commerce – Foreign Technology Regulations: https://www.commerce.gov </li>
                <li> 	FCC Automotive Communication & Cybersecurity: https://www.fcc.gov </li>
               <li> 	CFIUS Review of Foreign Technology Risks: https://home.treasury.gov/policy-issues/international/the-committee-on-foreign-investment-in-the-united-states-cfius</li></ul>

                `
            },
            {
                id: 8,
                title: " 	What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
            <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Increased Scrutiny for Indian Automotive Exports – Indian manufacturers must remove restricted foreign components and enhance cybersecurity.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Supply Chain Restructuring – OEMs and Tier-1 suppliers must identify alternative sources for chips, telematics, and V2X technologies.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Enhanced Cybersecurity for Smart Mobility – Indian firms developing connected cars, EVs, and rail automation systems must comply with U.S. security protocols.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Stronger Market Positioning – Compliance with U.S. regulations ensures Indian automotive firms gain a competitive edge by meeting global cybersecurity standards.</span>
    </li>
</ul>

              <strong>Conclusion:</strong> <br> Emerging U.S. regulations on foreign technology in connected vehicles require Indian automakers to strengthen supply chain security, implement advanced cybersecurity measures, and align with U.S. compliance frameworks. Ensuring secure sourcing, penetration testing, and data protection will enable Indian firms to maintain market access and leadership in secure automotive technology.
                
               
                 `
            }

        ],
        tab7: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> EV Charging Infrastructure Security regulations are a combination of cybersecurity frameworks and compliance standards designed to protect EV charging stations, vehicle-to-grid (V2G) networks, and smart grid integrations from cyber threats. These regulations ensure secure data transmission, user authentication, payment processing, and firmware updates to prevent hacking, unauthorized access, and operational disruptions in EV charging ecosystems.  </li><li> <b>Key global cybersecurity standards that apply to EV charging security include:</b></li> <ul><li>	ISO 15118 – Secure vehicle-to-grid (V2G) communication protocol for EVs and charging stations. </li><li> 	IEC 62443 – Industrial network security for protecting EV charging stations and smart grids. </li><li> 	ISO 27001 – Data security framework for securing user credentials and payment information. </li><li> 	NIST Cybersecurity Framework – Guidelines for securing EV software, cloud networks, and remote access control. </li><li> 	OCPP (Open Charge Point Protocol) Security Guidelines – Best practices for ensuring secure communications between charging stations and central management systems.</li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li><b> Regulatory oversight varies by region: </b></li> <ul><li> 	International Standards: ISO, IEC, NIST (for industrial cybersecurity, payment security, and network protection).</li><li> 	U.S.: National Institute of Standards and Technology (NIST), Department of Energy (DOE), and Federal Energy Regulatory Commission (FERC) oversee cybersecurity in EV infrastructure. </li><li> 	Europe: EU Cybersecurity Act, ENISA (European Union Agency for Cybersecurity), and ISO 15118 compliance for secure EV-V2G communication. </li><li> 	India: Bureau of Indian Standards (BIS), Ministry of Power, and CERT-In oversee cybersecurity compliance for EV charging networks.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<ul><li><b>These regulations apply to</b> </li><ul><li> 	EV Charging Network Operators – Companies deploying public and private EV chargers must follow security guidelines to prevent cyberattacks. </li><li> Automakers & EV Manufacturers – OEMs must ensure secure vehicle communication with charging stations (ISO 15118 compliance).</li><li>	Utility Companies & Grid Operators – Entities managing smart grids, V2G, and renewable energy must secure energy transactions and grid interactions.</li><li>  	Payment & Cloud Service Providers – Firms handling EV charging payments, cloud storage, and real-time monitoring must implement data protection policies. </li><li> 	Rail & Smart Mobility Providers – Metro, high-speed rail, and electric bus fleets using EV charging stations must ensure cybersecurity compliance. </li></ul></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Yes, compliance is mandatory for Aerospace & Defence organizations that:</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Work with government and military agencies.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Develop or operate defence-critical ICS and SCADA systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Export defence technologies to countries that require ICS security compliance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Are part of global aerospace supply chains (e.g., Boeing, Airbus, Lockheed Martin, Dassault Aviation).</span>
    </li>
</ul>

<b>Failure to comply can lead to:</b>
<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>❌</span>
        <span>Cybersecurity breaches & ransomware attacks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>❌</span>
        <span>Loss of government contracts & operational bans.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>❌</span>
        <span>Reputational damage & financial penalties.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>❌</span>
        <span>National security risks & espionage threats.</span>
    </li>
</ul>
Countries like the USA, UK, EU, and India require ICS security compliance for defence suppliers under regulations such as NIST SP 800-82, IEC 62443, and NCIIPC guidelines.`},
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ICS security audits are required regularly to ensure compliance with cybersecurity standards. The frequency of audits depends on the organization’s risk profile, sector regulations, and government mandates. <br> <br> <b>Recommended Audit Frequency: </b><ul><li> Internal Security Audits – Every 6 months to identify vulnerabilities and update security controls.</li><li>External Compliance Audits – Annually (by independent third-party auditors) for government contracts & certifications.</li><li>Risk-Based Audits – Continuous monitoring for high-risk ICS environments (e.g., military bases, air defence systems).</li><li>Regulatory Audits – As required by NCIIPC, DRDO, DGCA, or defence procurement agencies.</li></ul>For high-security defence ICS environments, real-time security monitoring is recommended using AI-driven intrusion detection systems (IDS) and SIEM solutions." },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Key Requirements for ICS Security in Aerospace & Defence<br> <br> <b>1. Risk Management & Security Assessments.</b><ul><li> 	Conduct risk assessments on ICS components (SCADA, DCS, PLCs).</li><li>Identify potential threat actors (nation-state hackers, insiders, cybercriminals). </li><li> 	Implement real-time monitoring for anomalous activities.</li></ul> <b>2. Access Control & Authentication</b><ul><li>Restrict ICS access to authorized defence personnel only.</li><li>	Implement Multi-Factor Authentication (MFA) & biometric controls.</li><li>Use Zero Trust Architecture (ZTA) & Role-Based Access Control (RBAC).</li></ul> <b>3. Network Security & Isolation</b> <ul><li>	Air-gap military ICS networks from public internet. </li><li>	Implement firewalls, IDS, IPS, and network segmentation. </li><li>	Use encrypted VPNs & secure communication channels for remote access. </li></ul> <b>4. Patch Management & Software Security.</b><ul><li> 	Regularly update ICS software & firmware to mitigate vulnerabilities. </li><li> 	Apply industrial-grade intrusion detection systems (IDS). </li><li> Remove hardcoded passwords & default admin credentials. </li></ul><b> 5. Incident Response & Disaster Recovery. </b><ul><li> 	Develop an ICS-specific Cyber Incident Response Plan (CIRP). </li><li> 	Implement automated cybersecurity forensics for attack detection. </li><li>	Ensure secure backup & rapid recovery for ICS disruptions. </li></ul> <b>6. Supply Chain Security.</b> <ul><li>Ensure that defence subcontractors comply with ICS security standards. </li><li> 	Audit vendors & supply chain partners for security risks.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `📌 NIST SP 800-82 (ICS Security Guidelines) – https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-82r2.pdf <br> 📌 IEC 62443 (International ICS Security Standard) – https://www.iec.ch/basecamp/iec-62443 <br> 📌 CISA ICS Security Resources – https://www.cisa.gov/topics/industrial-control-systems <br> 📌 NCIIPC India (National ICS Security Guidelines) – https://nciipc.gov.in/
                `
            },
            {
                id: 8,
                title: " What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
               <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Essential for Securing India’s EV Charging Networks – Ensures public and private charging stations are protected from cyberattacks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Mandatory for Global Market Access – Indian EV manufacturers exporting to the U.S. and EU must comply with ISO 15118, IEC 62443, and OCPP security protocols.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Secure Metro & Rail Electrification Projects – High-speed rail, metro, and e-bus fleets must implement secure charging infrastructure.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Impact on EV Payment & Smart Grid Integration – Utility providers and charging operators must secure digital payments, grid interactions, and user authentication.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Stronger Cybersecurity Investments for EV OEMs – Indian EV automakers and charging station providers must invest in AI-driven threat detection and secure cloud-based charging networks.</span>
    </li>
</ul>
 Conclusion:<br>With the rapid expansion of EV adoption, smart charging infrastructure, and V2G integration, cybersecurity is a critical concern for the Indian automotive and next-gen mobility sectors. Ensuring secure data exchange, encrypted communications, and regulatory compliance will protect charging networks, prevent cyber threats, and strengthen India's position as a leader in secure EV infrastructure development
                
               
                 `
            }

        ],
        tab8: [

            { id: 1, title: "  	What is this regulation?", description: "<ul><li> EV Data Protection Compliance refers to cybersecurity and privacy regulations that govern the collection, processing, storage, and sharing of personal and operational data in electric vehicles (EVs), charging networks, and smart mobility ecosystems. These regulations ensure that user information, payment transactions, GPS tracking, and V2G (Vehicle-to-Grid) communication are secured against cyber threats, unauthorized access, and data breaches. </li><li><b> Key global and Indian regulations include:</b></li><ul><li>General Data Protection Regulation (GDPR - EU) – Covers personal data privacy, encryption, and cross-border data transfer compliance. </li><li>  California Consumer Privacy Act (CCPA - U.S.) – Ensures data transparency, opt-out rights, and breach notification protocols. </li><li>  Digital Personal Data Protection (DPDP) Act, 2023 (India) – Governs data collection, processing, and user consent mechanisms. </li><li>  ISO 27001 (Information Security Management) – Best practices for data encryption, access control, and cyber risk management. </li><li>  ISO 15118 (Secure V2G Communication) – Defines security standards for EV-to-charger data exchange. </li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>  EU: European Data Protection Board (EDPB) oversees GDPR compliance.   </li><li>  U.S.: Federal Trade Commission (FTC) and California Privacy Protection Agency (CPPA) enforce CCPA. </li><li> India: Ministry of Electronics and Information Technology (MeitY) and Data Protection Board of India oversee DPDP Act compliance. </li><li>  ISO & IEC: International Organization for Standardization (ISO) and International Electrotechnical Commission (IEC) maintain global cybersecurity and data protection frameworks.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<b>These regulations apply to:</b>  <ul><li>  EV Manufacturers & Automotive OEMs – Companies collecting vehicle performance, driver behavior, and telematics data. </li><li>  EV Charging Operators & Smart Grid Providers – Firms managing payment processing, energy transactions, and V2G networks. </li><li>  Telematics & Cloud Service Providers – Companies handling real-time vehicle tracking, cloud storage, and connected fleet analytics. </li><li>  Metro Rail & Smart Mobility Operators – Entities managing data-driven public EV fleets, ride-sharing, and smart transport infrastructure.  </li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Yes, compliance is mandatory for companies operating in regions with data protection laws like GDPR, CCPA, and DPDP Act.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Non-compliance can result in hefty fines (e.g., GDPR fines up to €20 million or 4% of global revenue).</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Required for cybersecurity certification of connected and autonomous vehicles.</span>
    </li>
</ul>
` },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Key Requirements for ICS Security in Aerospace & Defence <br><br><b>1. Risk Management & Security Assessments.</b><ul><li> 	Conduct risk assessments on ICS components (SCADA, DCS, PLCs).</li><li> 	Identify potential threat actors (nation-state hackers, insiders, cybercriminals). </li><li>	Implement real-time monitoring for anomalous activities.</li></ul> <b>2. Access Control & Authentication</b> <ul><li>Restrict ICS access to authorized defence personnel only.</li><li>Implement Multi-Factor Authentication (MFA) & biometric controls.</li><li> 	Use Zero Trust Architecture (ZTA) & Role-Based Access Control (RBAC).</li></ul> <b>3. Network Security & Isolation</b> <ul><li>Air-gap military ICS networks from public internet. </li><li> 	Implement firewalls, IDS, IPS, and network segmentation. </li><li> 	Use encrypted VPNs & secure communication channels for remote access. </li></ul> <b> 4. Patch Management & Software Security.</b><ul><li> 	Regularly update ICS software & firmware to mitigate vulnerabilities. </li><li> 	Apply industrial-grade intrusion detection systems (IDS). </li><li>  Remove hardcoded passwords & default admin credentials. </li></ul> <b> 5. Incident Response & Disaster Recovery. </b><ul><li> 	Develop an ICS-specific Cyber Incident Response Plan (CIRP). </li><li> 	Implement automated cybersecurity forensics for attack detection. </li><li>	Ensure secure backup & rapid recovery for ICS disruptions. </li></ul> <b>6. Supply Chain Security. </b> <ul><li> 	Ensure that defence subcontractors comply with ICS security standards. </li><li> 	Audit vendors & supply chain partners for security risks.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li> GDPR (EU Data Protection Law): https://gdpr.eu </li><li>  CCPA (U.S. Data Privacy Law): https://oag.ca.gov/privacy/ccpa  </li><li>  DPDP Act (India’s Data Protection Law): https://www.meity.gov.in </li><li>  ISO 27001 (Information Security Standard): https://www.iso.org </li><li>  ISO 15118 (Secure EV Communication): https://www.iso.org </li><li> PCI DSS (Payment Security Standard): https://www.pcisecuritystandards.org</li></ul>
                `
            },
            {
                id: 8,
                title: "What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
             <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Mandatory for EV & Smart Mobility Expansion – As EV adoption grows in India, compliance with DPDP Act, GDPR, and PCI DSS is essential for secure data handling.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Stronger Cybersecurity for Metro & Rail Electrification – Smart rail and EV-powered transport systems must ensure data encryption and privacy compliance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Impact on Cross-Border EV Exports – Indian EV manufacturers must follow global data protection laws (GDPR, CCPA) to enter international markets.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>EV Charging Payment Security – Charging station operators must implement secure payment gateways and fraud detection systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Increased Investment in Data Protection & AI-Driven Cybersecurity – Indian EV firms, fleet operators, and smart city planners must invest in real-time threat detection, privacy-by-design, and regulatory compliance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Supply Chain Compliance for Global Contracts – Indian defence suppliers (HAL, BEL, DRDO, Tata Aerospace, L&T Defence) working with global OEMs (Boeing, Airbus) must follow ISO 21434-like standards.</span>
    </li>
</ul>
<strong>Conclusion:</strong> <br><br> With EVs becoming highly data-driven, cybersecurity and data protection compliance are essential for safeguarding user privacy, securing payment transactions, and ensuring regulatory compliance. Indian automotive, rail, and next-gen mobility providers must strengthen data security frameworks, align with global privacy standards, and invest in AI-powered cybersecurity to build a resilient, privacy-focused EV ecosystem
               
                 `
            }

        ],
        tab9: [

            { id: 1, title: "  	What is this regulation?", description: "<ul><li> The EV Smart Grid Protection regulation consists of cybersecurity frameworks and compliance standards that secure EV charging networks, vehicle-to-grid (V2G) communication, and smart grid infrastructure from cyber threats. These regulations help prevent cyberattacks on power grids, charging stations, and energy management systems, ensuring the stability, reliability, and security of EV-integrated power systems. </li><li><b> Key international cybersecurity standards that apply to EV smart grid protection include:</b></li><ul><li> 	ISO 15118 – Secure vehicle-to-grid (V2G) communication protocol for EV charging networks. </li><li> 	IEC 62443 – Industrial network security framework for power grids, SCADA systems, and charging infrastructure. </li><li> 	NIST Smart Grid Cybersecurity Guidelines – Best practices for securing power grids and EV integration. </li><li> 	IEEE 2030.5 (SEP 2.0) – Secure communication protocol for distributed energy resources, including EVs. </li><li> 	CERT-In & NCIIPC Guidelines (India) – Cybersecurity directives for power utilities and critical infrastructure protection.</li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> Regulatory oversight varies by region:</b><br> <br><b>	International Bodies:</b>  <ul><li> 	International Electrotechnical Commission (IEC) – Manages IEC 62443 (industrial cybersecurity). </li><li> 	International Organization for Standardization (ISO) – Maintains ISO 15118 for EV-to-grid security.  </li><li> 	National Institute of Standards and Technology (NIST, U.S.) – Provides Smart Grid Cybersecurity Frameworks. </li></ul> <b> 	India-Specific Regulatory Bodies: </b><ul><li> 	Ministry of Power (MoP) – Oversees EV grid integration and power grid security policies. </li><li> 	Central Electricity Authority (CEA) – Implements cybersecurity standards for power utilities. </li><li> 	CERT-In & NCIIPC – Ensure cyber resilience for smart grid networks and critical EV infrastructure. </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<b>These regulations apply to:</b>  <ul><li> 	EV Charging Infrastructure Providers – Companies deploying public and private EV charging stations.  </li><li> 	Automotive OEMs & EV Manufacturers – Required to ensure secure integration of vehicles with smart grids. </li><li> 	Power Utilities & Grid Operators – Entities managing electric grids, energy storage, and V2G infrastructure. </li><li> 	Renewable Energy & Distributed Energy Resource (DER) Providers – Firms supplying solar, wind, and grid-balancing solutions for EVs.</li><li> 	Metro Rail & Next-Gen Mobility Providers – Electrified transport systems integrating smart grid solutions. </li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Yes, compliance is becoming mandatory in many regions due to the rising cybersecurity threats in EV-grid integration.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>In India, the U.S., and the EU, regulatory bodies require smart grid cybersecurity measures to protect power grids, prevent cyberattacks, and ensure energy stability.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Non-compliance could lead to operational failures, financial losses, cybersecurity breaches, and regulatory penalties.</span>
    </li>
</ul>
` },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Cybersecurity for EV smart grid protection focuses on securing power grids, energy transactions, and V2G communication: <br><br><b> A. Secure V2G & Grid Communication </b><ul><li>  ISO 15118-based encryption for secure EV-to-grid data exchange. </li><li>  IEC 62443 network segmentation to prevent cyber intrusions in smart grids.  </li></ul><b> B. Grid Security & Cyber Threat Monitoring </b><ul><li>  Real-time monitoring of cyber threats targeting EV grid systems.</li><li>  AI-driven anomaly detection to prevent grid manipulation and data breaches. </li></ul><b> C. Data Privacy & Payment Security</b> <ul><li>  PCI DSS compliance for secure billing transactions at EV charging stations. </li><li>  ISO 27001 and NIST security controls for protecting user credentials and grid data.</li></ul> <b>D. Secure Energy Management & Supply Chain  </b><ul><li>  Ensuring third-party energy providers follow cybersecurity standards. </li><li>  Implementing multi-factor authentication (MFA) and role-based access control (RBAC) for grid management systems. </li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li> 	ISO 15118 (EV-to-Grid Security Standards): https://www.iso.org  </li><li> 	IEC 62443 (Industrial Cybersecurity for Smart Grids & Charging Networks): https://www.iec.ch   </li><li> 	NIST Smart Grid Cybersecurity Guidelines: https://www.nist.gov  </li><li> 	IEEE 2030.5 (Secure Energy Communication for EVs): https://standards.ieee.org  </li><li> 	CERT-In Cybersecurity Guidelines for India’s Power Sector: https://www.cert-in.org.in</li></ul>
                `
            },
            {
                id: 8,
                title: " What is the implication for the Indian Automotive, Rail & Next-Gen Mobility sector?",
                description: `
             <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Critical for India’s Smart Grid & EV Expansion – Ensures secure and stable EV-grid interactions as India scales EV adoption.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Mandatory for Global EV Market Compliance – Indian EV manufacturers exporting to the U.S. and EU must follow ISO 15118, IEC 62443, and NIST standards.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Secure Metro & Rail Electrification – Protects high-speed rail, metro, and electric bus grids from cyberattacks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Impact on EV Charging & Renewable Energy – Utility providers and grid operators must secure energy transactions, data privacy, and smart charging networks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span>✅</span>
        <span>Stronger Cybersecurity Investment for Indian EV OEMs – EV automakers, grid operators, and smart city planners must implement AI-driven cybersecurity, threat monitoring, and compliance automation.</span>
    </li>
</ul>

                 <br><br><strong>Conclusion:</strong><br><br> With India’s rapid expansion of EV charging, V2G networks, and smart grid adoption, cybersecurity is crucial for protecting energy distribution, grid stability, and connected vehicle infrastructure. Strengthening secure communication, data protection, and compliance with international cybersecurity standards will help Indian automakers, power utilities, and mobility providers build a cyber-resilient, globally competitive EV ecosystem
               
                 `
            }

        ],
    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div><div style={{ background: "rgb(236 115 34)", marginTop: "-25px", height: "60px", }} className="auto-title-card">
            <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}>AUTOMOTIVE , RAIL & NEXT-GEN MOBILITY INDUSTRY</h1>
        </div>
        <div style={{ marginTop: '100px' }}>
            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}> Regulatory</span>  Compliance FAQ's
            </h1>

            <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }}  className="document-aerospace-data">
                {/* Tab Navigation */}
                <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="auto-nav-data-tab">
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
                        UNECE WP.29 (UN R155) – Cybersecurity and Cyber Security Management System (CSMS)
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
                        ISO/SAE 21434 – Road Vehicles Cybersecurity Engineering
                    </button>
                    <button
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
                        NHTSA Cybersecurity Best Practices for Modern Vehicles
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
                        IEC 62443 – Industrial Network and System Security for Automotive Plants
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab5" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab5")}
                        className="tab-button-width"
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab5") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab5") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        GDPR – General Data Protection Regulation
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab6" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab6")}
                        className="tab-button-width"
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab6") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab6") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        Emerging U.S. Regulations on Foreign Technology in Connected Vehicles
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab7" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab7")}
                        className="tab-button-width"
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab7") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab7") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        EV Cybersecurity – Charging Infrastructure Security
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab8" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab8")}
                        className="tab-button-width"
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab8") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab8") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        EV Cybersecurity – Data Protection Compliance
                    </button>
                    <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab9" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab9")}
                        className="tab-button-width"
                        onMouseEnter={(e) => {
                            if (activeTab !== "tab9") {
                                e.currentTarget.style.backgroundColor = "#000"; // Change background to black
                                e.currentTarget.style.color = "#fff"; // Change text to white
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== "tab9") {
                                e.currentTarget.style.backgroundColor = ""; // Revert background
                                e.currentTarget.style.color = ""; // Revert text color
                            }
                        }}
                    >
                        EV Cybersecurty – Smart Grid Protection
                    </button>

                </div>

                {/* Tab Content */}
                <div
                    style={{
                        ...styles.card,
                        ...(window.innerWidth <= 768 ? styles.mobileCard : {}),
                        // height: toggle ? "auto" : "450px",
                        // maxHeight: toggle ? "870px" : "450px", 
                        transition: "max-height 0.3s ease", 
                        overflowY: "auto",
                        paddingTop: "20px", 
                    }}
                    className="aero-card-data"
                  >
                    <div
                        className="list-tab data-list-tab"
                        style={{
                            width: "100%",
                            padding: 0,
                            gap: "20px",
                            flexWrap: "wrap",
                        }}
                    >
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                          <div
                          key={id}
                          className="mb-3"
                          style={{
                              width: "100%",
                              flexWrap: "wrap",
                            //   flex: "1 1 calc(50% - 10px)",
                            //   marginTop:
                            //       window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                            //       (((toggle === 1 || toggle === 2) && (id === 1 || id === 2)) ||
                            //           ((toggle === 3 || toggle === 4) && (id === 3 || id === 4)))
                            //           ? "230px"
                            //           : "0",
                          }}
                      >
                        
                                {/* Clickable Title */}
                                <div
                                    className="p-3 rounded cursor-pointer d-flex justify-content-between align-items-center bg-light"
                                    onClick={() => updateToggle(id)} // Toggle for all items
                                    style={{
                                        boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Apply box shadow to all items
                                        width: "100%",
                                        position: "relative", // Set the title position to relative
                                        zIndex: 1, // Ensure title stays on top of the expanded description
                                        textAlign: "justify",
                                    }}
                                >
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontFamily: "Roboto",
                                            textAlign: "center",
                                            fontSize: "20px",
                                            color: "#000", // Apply the same color to all items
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
                                    <div
                                        className="p-3 mt-2 bg-light rounded"
                                        style={{
                                            width: "100%",
                                            boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
                                              textAlign: "justify"
                                        }}
                                    >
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
        </div>
    );
};

export default DocumnetAutotabone;
