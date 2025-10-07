import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Capture from "../../src/img/Capture.jpg"
const AerospaceDocumentDatatabs = () => {
    // const [activeTab, setActiveTab] = useState("tab1");
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialTab = queryParams.get("activeTab") || "tab1"; // Default to "tab1"

    const [activeTab, setActiveTab] = useState(initialTab);

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]); // Update when URL changes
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
            fontFamily: '"Helvetica Neue", Arial, sans-serif',
            // display: "flex",
            flexDirection: "row",
            width: "98%",
            margin: "50px auto",
            justifyContent: "space-between",
            // height:'450px'
        },
        tabNav: {
            // width: "400px",
            flexDirection: "column",
            borderRight: "1px solid #fff",
            //    height:"350px",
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
            // height: "408px",
            // overflow: "auto"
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

            { id: 1, title: "What is this regulation?", description: " <ul><li>The International Traffic in Arms Regulations (ITAR) is a set of U.S. government regulations that control the export, import, and transfer of defence-related articles, services, and technical data as outlined in the United States Munitions List (USML). ITAR is designed to ensure that sensitive military technologies and defence-related information do not fall into the hands of unauthorized foreign entities or individuals.</li> <li> ITAR applies to defence contractors, manufacturers, exporters, and brokers involved in military and defence-related technologies. It governs how these entities handle controlled items, ensuring that their transfer, storage, and distribution comply with national security interests and foreign policy objectives.<li> For companies in the Aerospace & Defence sector, ITAR compliance is essential to prevent unauthorized access to classified or controlled technical data, restrict the transfer of defence technology to foreign persons or nations, and ensure adherence to stringent security protocols.</li>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The U.S. Department of State’s Directorate of Defence Trade Controls (DDTC) is responsible for administering and enforcing ITAR compliance.</li><li> DDTC operates under the Bureau of Political-Military Affairs and has the authority to review export licenses, investigate violations, impose penalties, and update the United States Munitions List (USML) to reflect changes in defence and aerospace technologies.</li><li> In collaboration with other agencies, such as the Department of Defence (DoD), the Department of Commerce’s Bureau of Industry and Security (BIS), and the Federal Aviation Administration (FAA), the DDTC ensures strict oversight of defence-related trade and technology transfers.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <ul><li> U.S.-based companies and individuals involved in manufacturing, exporting, and brokering defence articles, technical data, or services listed on the United States Munitions List (USML).</li><li> Aerospace and defence contractors working on military projects that involve restricted technology or classified systems.</li><li>	Suppliers and subcontractors handling controlled defence-related components or technical data. </li><li>Foreign companies and individuals that interact with ITAR-regulated entities, including those who receive ITAR-controlled data, services, or products.</li><li>	Universities and research institutions engaged in projects that involve controlled technical data or defence-related research.</li><li> Companies dealing with defence aircraft, space technology, military satellites, avionics, and weapons systems are particularly affected by ITAR.</li><li> Even if a company does not directly export products, it must comply if it handles ITAR-controlled technical data, employs non-U.S. persons, or supplies parts to ITAR-regulated manufacturers.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: '<ul style="list-style: none; padding: 0; margin: 0;"><li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;"><span style="font-size: 24px; min-width: 24px;">✅</span> Yes, compliance with ITAR is mandatory for all entities dealing with controlled defence articles, services, or technical data.</li></ul><span > Non-compliance can result in severe penalties, <ul><li> Civil penalties up to $1.2 million per violation.tive; </li><li> Criminal penalties, including fines up to $1 million and/or imprisonment up to 20 years. </li><li> Debarment from government contracts and loss of export privilege. </li><li> Additionally, companies that fail to comply may face supply chain disruptions, reputational damage, and heightened scrutiny from regulators.</li><li>If an organization is engaged in Aerospace & Defence, it must register with the DDTC, conduct internal compliance audits, and implement robust controls to prevent unauthorized access to ITAR-controlled information.</li></ul>' },
            { id: 5, title: "How often is an audit required?", description: '<ul style={{ listStyleType: "disc", marginLeft: "20px" }}><li>ITAR does not mandate a specific audit frequency, but companies are expected to conduct regular internal audits and compliance checks to ensure ongoing adherence.</li><li  style={{ listStyleType: "none" }><b> Best practices include:</b></li><ul style={{listStyleType: "disc",marginLeft: "20px",paddingTop: "5px",}}><li>Annual ITAR compliance audits to identify potential risks and address violations.</li><li>Random internal checks and self-assessments to verify adherence to export control procedures.</li><li>DDTC-directed audits and investigations, which can occur at any time based on reported violations or compliance concerns.</li><li>Many companies also undergo third-party ITAR compliance assessments to strengthen internal policies and avoid penalties.</li></ul></ul>' },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> ITAR compliance involves several critical elements: </b><br><br>1.	Registration with DDTC.<br> <ul><li> Companies engaged in manufacturing, exporting, or brokering defence articles must register with DDTC annually.</li></ul>2.	Export Licensing & Approvals.<ul><li> 	ITAR-controlled items, including software and technical data, require export licenses before being transferred to foreign persons or entities.</li></ul> 3.Restricted Access to Controlled Data <ul><li> Only U.S. persons (citizens, lawful permanent residents, or those with special authorization) may access ITAR-controlled information.</li> 	<li>Foreign employees and international partners require State Department approval before gaining access to controlled materials.</li></ul> 4.Technical Data Protection & Security Controls.<ul> <li> Companies must implement secure IT systems and access controls to protect technical data from unauthorized exposure. </li><li> Encryption, cybersecurity measures, and restricted facilities play a key role.</li></ul> 5.	Recordkeeping & Documentation <ul><li> Companies must maintain export-related records for at least five years from the date of transaction or licensing.</li></ul> 6.	Training & Compliance Programs <ul><li> Employees involved in export control, supply chain management, and engineering should receive ITAR training.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<b>The official ITAR regulations are published in the U.S. Code of Federal Regulations (CFR), Title 22, Parts 120-130.</b><br><br>
                Key resources:<br><br>
                <ul><li> DDTC Website (U.S. Department of State) – https://www.pmddtc.state.gov </li>
                <li>ITAR Regulations (Electronic Code of Federal Regulations, eCFR) – https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M </li>
               <li> U.S. Munitions List (USML) – https://www.pmddtc.state.gov/ddtc_public?id=ddtc_kb_article_page&sys_id=be7b6d71dbb8d30044f9ff621f961941. </li>
                <li> Bureau of Industry and Security (BIS) – Export Control – https://www.bis.doc.gov </li></ul>
               
                `
            },
            {
                id: 8,
                title: "What are the implication for Indian Aerospace & Defence?",
                description: `
                Yes, while ITAR (International Traffic in Arms Regulations) is a U.S.-specific regulation, it has significant implications for the Indian Aerospace & Defence industry, particularly for companies that: 
                 <ul><li><strong>Work with U.S. defence contractors (e.g., Boeing, Lockheed Martin, Raytheon, Northrop Grumman) as suppliers or technology partners.</strong></li> 
                    <li><strong>Receive ITAR-controlled technical data, software, or equipment from U.S. companies.</strong></li>
                    <li><strong>Manufacture defence-related components that are exported to the U.S. or other ITAR-compliant markets.</strong> </li>
                    <li><strong>Engage in joint ventures, technology transfers, or offset agreements with U.S. defence firms.</strong> </li>
                 <li><strong> 	Conduct defence R&D or aerospace engineering that involves ITAR-restricted data.</strong></li></ul>
                <strong> Key Implications for Indian Aerospace & Defence Companies: </strong><br><br>
               <strong><ol><li> Restricted Access to ITAR-Controlled Data </li></strong> <ul><li> Indian companies cannot access ITAR-controlled technology or information unless they receive an export license from the U.S. Department of State.</li><li> who are Indian citizens may be considered foreign persons under ITAR, meaning they need approval to access certain data or technologies.</li></ul>
             <strong><li>ITAR Compliance for Indian Defence Contractors</li></strong> <ul><li> Companies supplying parts or services to U.S. defence firms must ensure ITAR compliance in their supply chains. </li><li>	Subcontractors may need to implement data security measures, restricted access protocols, and U.S.-approved documentation controls.</li></ul>
              <strong><li>ITAR’s Impact on India's Defence Exports</li></strong> <ul><li>If Indian firms export ITAR-controlled products, components, or software that contain U.S.-origin technology, they must comply with ITAR and may require re-export approvals from the U.S.</li></ul>
               <strong><li>Offsets and Joint Ventures with U.S. Defence Firms</li></strong> <ul><li> India’s Defence Procurement Policy (DPP) encourages foreign defence manufacturers to establish joint ventures or offset arrangements. </li><li> However, if these ventures involve ITAR-controlled materials, licenses, or designs, compliance with ITAR restrictions is mandatory.</li></ul>
                <strong><li>Risk of Penalties for Non-Compliance</li></strong> <ul><li>	Export Control Laws under the Directorate General of Foreign Trade (DGFT) </li><li>	Defence Procurement Procedure (DPP) and Defence Acquisition Procedure (DAP) </li><li>	Strategic Trade Controls under India’s Weapons of Mass Destruction and Their Delivery Systems (Prohibition of Unlawful Activities) Act, 2005 Indian Regulatory Framework & Alignment with ITAR </li></ul>
                
                <strong><li>While India does not have an exact equivalent to ITAR, its defence sector is governed by:</li></strong> 
                <ul><li>	Export Control Laws under the Directorate General of Foreign Trade (DGFT) </li><li>	Defence Procurement Procedure (DPP) and Defence Acquisition Procedure (DAP) </li><li>	Strategic Trade Controls under India’s Weapons of Mass Destruction and Their Delivery Systems (Prohibition of Unlawful Activities) Act, 2005 </li><li>	The SCOMET (Special Chemicals, Organisms, Materials, Equipment, and Technologies) List, which regulates exports of strategic defence and aerospace items</li></ul></ol>
                 <strong>Recommendations for Indian Aerospace & Defence Companies:</strong> 
                 <ul style="list-style: none; padding: 0; margin: 0;">
                    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
                        <span style="font-size: 18px; min-width: 24px;">✅ </span>Understand ITAR Compliance – If dealing with U.S. defence firms, implement export control protocols and restricted access measures.
                    </li>
                 
                    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 18px; min-width: 24px;">
                 ✅</span>Establish Internal ITAR Training – Employees handling defence-related projects should be trained on ITAR restrictions and best practices.</li>
            
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;"> 
                 ✅</span> Secure Technical Data – Use U.S.-approved encryption and cybersecurity to prevent unauthorized access to ITAR-controlled information.</li>
                 
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;"> 
                 ✅</span>  Partner with ITAR-Compliant Firms – If working with U.S. aerospace and defence companies, ensure supply chain partners are also ITAR-aware.</li>
                 
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">
                 ✅</span> Stay Updated on Regulatory Changes – Monitor updates in U.S. defence export policies that could impact Indian businesses.</li></ul>
              `
            }

        ],
        tab2: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The Cybersecurity Maturity Model Certification (CMMC) is a cybersecurity framework developed by the U.S. Department of Defence (DoD) to protect sensitive unclassified information shared with defence contractors and suppliers.</li><li> CMMC ensures that companies handling Federal Contract Information (FCI) and Controlled Unclassified Information (CUI) implement specific cybersecurity controls to safeguard data from cyber threats and unauthorized access.</li><li> This certification is particularly relevant for companies in the Aerospace & Defence sector, as they often work with sensitive U.S. military and government contracts that require robust cybersecurity standards.</li><li> CMMC is structured across five levels of cybersecurity maturity, ranging from basic cyber hygiene (Level 1) to advanced security practices (Level 5).</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The U.S. Department of Defence (DoD) oversees and enforces CMMC compliance through its Office of the Under Secretary of Defence for Acquisition & Sustainment (OUSD A&S).</li><li> CMMC compliance is managed under the Cybersecurity Maturity Model Certification Accreditation Body (CMMC-AB), which:   Sets cybersecurity assessment standards.<ul><li>	Accredits independent assessors </li><li> Monitors compliance within the Defence Industrial Base (DIB)</li></ul> <li>The framework aligns with National Institute of Standards and Technology (NIST) Special Publication 800-171, which sets cybersecurity standards for non-federal entities handling CUI.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <ul><li>CMMC applies to all U.S. Department of Defence (DoD) contractors and subcontractors, including:</li><ul><li>	Prime contractors working directly with the DoD on defence projects.</li><li>	Subcontractors & suppliers in the Aerospace & Defence supply chain handling DoD-related sensitive data. </li><li>	Manufacturers, IT service providers, and consultants supporting defence programs.</li><li>	Universities & research institutions involved in DoD-funded research.</li></ul><li> Additionally, foreign companies, including those in India, that work with U.S. defence firms or access DoD-sensitive data may also need CMMC  compliance.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: '<ul style="list-style: none; padding: 0; margin: 0;"><li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;"><span style="font-size: 18px; min-width: 24px;">✅</span> Yes, CMMC compliance is mandatory for any company bidding for DoD contracts that require cybersecurity controls.</ul><ul><li>	From 2025 onward, companies must be CMMC-certified before being awarded a DoD contract. </li><li>	Contracts involving Controlled Unclassified Information (CUI) require a minimum CMMC Level 3 certification.</li><li>	Higher security clearance contracts may demand CMMC Level 4 or Level 5 compliance.</li></ul><span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px">*</span><b> Failure to comply with CMMC requirements can result in: </b><ul><li> Disqualification from DoD contracts.</li><li> Loss of business with U.S. defence contractors. </li><li> Financial penalties and reputational risks</li></ul>' },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> CMMC Level 1 companies can self-attest annually to compliance.</li><li> CMMC Level 2 and above require third-party assessments every three years by a CMMC Third-Party Assessment Organization (C3PAO). </li><li> The DoD may conduct random spot checks and cybersecurity audits for high-risk contractors.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> CMMC compliance is based on five maturity levels, each with specific security requirements:<br><br> <b>CMM LEVEL  </b>  <b style='margin-left:280px'>  Description </b> <b style='margin-left:280px'> Key Requirements </b> <br>	Level 1 	<p style='margin-left:-200px; margin-top: -20px'>  Basic Cyber Hygiene</p>. <p style='margin-top:-110px;margin-left: 780px;width:100px; margin-top: -30px'>  Implement basic security practices (e.g., strong passwords, antivirus, firewall)</p><br>	Level 2 	<p style='margin-left:-180px; margin-top: -25px'> Intermediate Cyber Hygiene</p>. <p style='margin-top:-110px;margin-left: 780px;width:100px; margin-top: -25px'>  Align with some NIST 800-171 controls, establish cyber policies</p><br>	Level 3 	<p style='margin-left:-180px; margin-top: -25px'> Good Cyber Hygiene</p>. <p style='margin-top:-110px;margin-left: 780px;width:100px; margin-top: -25px'>  Align with some NIST 800-171 controls, establish cyber policies</p><br>	Level 4 	<p style='margin-left:-180px; margin-top: -25px'> Proactive Cybersecurity</p>. <p style='margin-top:-110px;margin-left: 780px;width:100px; margin-top: -25px'>  Protect against advanced persistent threats (APTs), continuous monitoring</p><br>	Level 5 	<p style='margin-left:-180px; margin-top: -25px'> Advanced Cybersecurity</p>. <p style='margin-top:-110px;margin-left: 780px;width:100px; margin-top: -25px'>  Protect against advanced persistent threats (APTs), Optimize cybersecurity resilience, advanced threat detection, incident response</p>" },
            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ol><li>CMMC Official Website: https://www.acq.osd.mil/cmmc/ </li>
                <li>CMMC Accreditation Body (CMMC-AB): https://cmmcab.org </li>
                <li>NIST 800-171 Cybersecurity Framework: https://csrc.nist.gov/publications/detail/sp/800-171/rev-2/final </li>
                <li>DoD Cybersecurity Requirements: https://dodcio.defence.gov/</li></ol>
                
                `
            },
            {
                id: 8,
                title: "What are the Implications for the Indian Aerospace & Defence Industry?",
                description: `
                While CMMC is a U.S. regulation, it affects Indian Aerospace & Defence companies that: 
                <br><br> <strong> <ol><li>Work with U.S. defence contractors </strong> <br> (e.g., Boeing, Lockheed Martin, Raytheon, Northrop Grumman, General Dynamics).</li> 
                <strong><li>Supply parts, software, or services for U.S. military projects.</li></strong> 
                <strong><li>Handle Controlled Unclassified Information (CUI) shared by U.S. firms.</li></strong>
                <strong><li>Participate in DoD-funded research or joint ventures with American defence organizations.</li></strong>
                <strong><li>Engage in U.S. defence offset programs requiring cybersecurity compliance.</li></ol></strong>
                <strong> Key Implications for Indian Aerospace & Defence Companies: </strong><br><br> 
               
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>CMMC Compliance May Become a Requirement –</strong> 
            Indian firms wanting to partner with U.S. defence primes may need CMMC Level 3+ certification.
        </div>
    </li>    
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Stronger Cybersecurity Regulations for Indian Defence Firms</strong> 
            India may align its cybersecurity policies with CMMC to improve defence collaboration.
        </div>
    </li>  
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Potential Supply Chain Restrictions –</strong> 
            Suppliers that fail to meet CMMC standards could lose business with U.S. defence companies.
        </div>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Cost of Compliance</strong> 
            Indian firms will need to invest in cybersecurity infrastructure, audits, and training to meet CMMC requirements.
        </div>
    </li>
</ul>


                 `
            }

        ],
        tab3: [

            { id: 1, title: "What is this regulation?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The International Civil Aviation Organization (ICAO) Cybersecurity Guidelines provide a comprehensive framework to strengthen cyber resilience in the global aviation sector. These guidelines help protect critical aviation infrastructure, aircraft systems, air traffic management, and airline operations from cyber threats such as hacking, ransomware, insider threats, and nation-state cyberattacks. <br><br> <strong> Key Implications for Indian Aerospace & Defence Companies: </strong><br>
                 <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Ensure safe and secure aviation operations globally.</strong>
        </div>
    </li> 
                        
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Address cyber threats to aircraft, airports, and air traffic control systems.</strong>
        </div>
    </li>
                           
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Promote cyber resilience through governance, policies, and incident response mechanisms.</strong>
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            <strong>Foster international collaboration to enhance cybersecurity intelligence sharing and best practices.</strong>
        </div>
    </li>
</ul>
 The ICAO Cybersecurity Framework applies to both civil aviation and military-defence aviation operations, given the interconnected nature of air traffic control, aerospace manufacturing, and air defence systems.`},

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The International Civil Aviation Organization (ICAO), a United Nations (UN) specialized agency, is responsible for developing cybersecurity guidelines for the aviation sector.</li><li> <b>ICAO collaborates with: </b></li> <ul> <li>National Civil Aviation Authorities (CAAs) such as the Directorate General of Civil Aviation (DGCA) India </li><li>	Sets cybersecurity assessment standards.</li><li> Airport authorities and Air Navigation Service Providers (ANSPs).</li><li> International and national security agencies </li><li> Cybersecurity agencies such as CERT-In (India) and other global cyber bodies</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<b> ICAO Cybersecurity Guidelines apply to all aviation-related entities operating within ICAO member states, including:</b> <br><br>1. Government Agencies and Regulatory Authorities<br><ul><li>	Civil Aviation Authorities (CAAs) like DGCA India (Directorate General of Civil Aviation) </li><li>	Ministry of Civil Aviation (MoCA) India</li><li>	Air Traffic Management (ATM) and Air Navigation Service Providers (ANSPs). </li></ul> 2.Airlines & Aircraft Operators. <ul><li>	Commercial airlines (IndiGo, Air India, Vistara, SpiceJet, etc.) </li><li>	Cargo airlines </li><li>	Private jet operators . </li></ul> 3.Aerospace & Defence Manufacturers.  <ul><li>	Aircraft manufacturers (Hindustan Aeronautics Limited (HAL), Boeing, Airbus, Lockheed Martin, etc.). </li><li> Defence aviation companies (Dassault, BAE Systems, Raytheon, DRDO, ISRO, etc.) </li><li>	Military aircraft production facilities. </li></ul> 4. Airports & Airport Operators <ul><li>	Major international airports (Delhi, Mumbai, Bengaluru, Hyderabad, Chennai) </li><li>	Regional airports and airstrips </li><li>	Private and military airbases </li></ul> 5.MRO (Maintenance, Repair & Overhaul) Organizations <ul><li>	Aircraft maintenance service providers </li><li>	Engine and avionics maintenance providers </li></ul> 6.Aviation IT & Cybersecurity Vendors <ul><li>	Cloud computing service providers for airlines </li><li>	Cybersecurity firms that manage aviation security infrastructure </li><li>	AI & IoT-based aviation security technology providers.</li></ul> 7.Military & Defence Aviation Agencies  <ul><li>	Indian Air Force (IAF) & Military Aviation Divisions </li><li>	Defence aircraft maintenance facilities </li><li>	DRDO (Defence Research & Development Organization) & HAL (Hindustan Aeronautics Ltd.)</li></ul><br>Since cyberattacks on civil aviation infrastructure can impact national security, military and aerospace defence organizations must also comply with ICAO guidelines to secure air traffic, defence aircraft, and aerospace research assets." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Yes, compliance is mandatory for ICAO member states, including India, but it is enforced through national-level aviation regulations.</li></ul><span > ICAO does not directly enforce cybersecurity regulations but expects national governments to:<span> <ul><li>	Adopt ICAO guidelines into national aviation regulations. </li><li>	Ensure aviation cybersecurity compliance through local laws </li><li>	Conduct regular cybersecurity audits & assessments. </li></ul><b>For India, this means:</b><ul><li>	The DGCA (Directorate General of Civil Aviation) and CERT-In oversee cybersecurity compliance for civil aviation. </li><li>	Indian airlines, airports, and aviation manufacturers must follow ICAO-aligned cyber policies. </li><li>	Defence organizations (IAF, HAL, DRDO, ISRO, etc.) must align with aviation cybersecurity best practices to ensure interoperability with global <span>aviation networks.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: '<span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px">*</span> <strong>Regular Cybersecurity Audits</strong><ul><li>	Annual cybersecurity assessments for airlines, airports, and aviation service providers.  </li><li>	Bi-annual security testing for critical aviation IT systems (e.g., Air Traffic Control networks).</li></ul><span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px">*</span> <strong>Periodic ICAO Compliance Reviews</strong><ul><li>	ICAO member states undergo security reviews every 3 to 5 years under ICAO’s Universal Security Audit Programme (USAP).</li></ul><span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px">*</span> <strong>Risk-Based Cybersecurity Assessments</strong><br> <ul><li> Entities handling sensitive aviation data (flight planning, passenger info, cargo records, etc.) must conduct real-time risk assessments and continuous monitoring.</li></ul>' },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The ICAO Cybersecurity Guidelines outline several cybersecurity requirements for aviation organizations:<br><ol><li> Cyber Risk Management </li> <ul><li>	Identify critical aviation systems vulnerable to cyber threats</li><li>	Develop cyber incident response plans </li></ul>	<li> Data Protection & Secure IT Infrastructure</li><li>	Encrypt sensitive passenger, flight, and cargo data</li><li>	Implement firewall, IDS, and cybersecurity monitoring systems </li></ul>	<li> Air Traffic Management (ATM) Cybersecurity </li><ul><li>	Protect Air Traffic Control (ATC) networks from cyberattacks </li><li>	Secure satellite-based communications, navigation, and surveillance (CNS) systems </li></ul> <li> Airport Cybersecurity</li> <ul><li>	Prevent cyber threats to airport IT systems (biometric check-ins, boarding systems, baggage tracking, etc.) </li><li>	Conduct penetration testing on airport networks </li></ul> <li> Aircraft Cybersecurity & Avionics Protection</li> <ul><li>	Secure onboard avionics & communication systems</li><li>	Prevent hacking of flight control systems </li></ul>	<li> Information Sharing & Collaboration</li> <ul><li>	Aviation authorities and companies must share cybersecurity intelligence to detect and mitigate threats quickly.</li></ul> " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `•	ICAO Cybersecurity Strategy (2020): https://www.icao.int/aviationcybersecurity/Pages/Aviation-Cybersecurity-Strategy.aspx <br> <br>
                  •	Cybersecurity Policy Guidance: https://www.icao.int/SAM/Documents/2022-CIBER/Cybersecurity_Policy_Guidance_en.pdf<br><br>
             •	ICAO Security & Facilitation Documents: https://www.icao.int/Security/Pages/default.aspx<br><br>
              
                `
            },
            {
                id: 8,
                title: " 	Implication to Indian Aerospace & Defence?",
                description: `
            
               <br><br> <strong> 1.	Indian Aviation Regulations Must Align with ICAO Cyber Guidelines </strong> <ul><li>	DGCA India and CERT-In will need to ensure that national cybersecurity frameworks align with ICAO standards.</li></ul><strong> 2.	Stronger Cybersecurity for Indian Airlines & Airports </strong> <ul><li>	Airlines like Air India, IndiGo, Vistara must implement stronger cybersecurity controls to prevent cyber incidents.</li></ul>3.	Aerospace & Defence Manufacturers Must Comply </b><ul><li>	HAL, DRDO, ISRO, and IAF must adopt ICAO-aligned cybersecurity frameworks to enhance defence aviation security.</li></ul><strong> 4.	International Collaboration & Military Interoperability</strong> <ul><li>	Indian defence aircraft manufacturers working with Boeing, Airbus, Lockheed Martin, etc. must ensure their cybersecurity measures align with ICAO standards. </li></ul> <strong>5.	Increased Cybersecurity Investments in Aviation & Defence</strong> <ul><li>	Indian aerospace firms will need more cybersecurity investments for compliance with global aviation security regulations.</li></ul>
                
                 `
            }

        ],
        tab4: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The EU General Data Protection Regulation (GDPR) is a comprehensive data privacy and protection law enacted by the European Union (EU) to safeguard the personal data of individuals within the EU and the European Economic Area (EEA). It also applies to businesses and organizations outside the EU that process or handle the personal data of EU residents. </li><li> <strong>For the Aerospace & Defence industry, GDPR compliance is critical due to the handling of sensitive personal data, including: </strong></li><ul><li> <strong>Employee data (pilots, engineers, technicians, military personnel)</strong> </li><li> <strong>	Passenger data (airlines, air traffic control)</strong></li><li> <strong>Supplier and contractor information.</strong></li><li><strong>Biometric and security-related data</strong></li><li><strong>Defence-related classified personal data</strong></li></ul><li> Non-compliance can lead to severe penalties, impacting operations, contracts, and reputations.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> GDPR is enforced by Data Protection Authorities (DPAs) of each EU member state under the oversight of the European Data Protection Board (EDPB).</li><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span><b> Key bodies include: </b><ul><li>	European Commission (EC) – Develops and updates GDPR policies.</li><li>	National Data Protection Authorities (DPAs) – Enforce GDPR at the country level (e.g., CNIL in France, ICO in the UK, BfDI in Germany).</li><li>	European Data Protection Supervisor (EDPS) – Ensures compliance within EU institutions.</li><li>	European Data Protection Board (EDPB) – Oversees uniform GDPR enforcement across EU member states. </li><li>If an Aerospace & Defence company operates in multiple EU countries, one DPA serves as the lead authority, while other DPAs coordinate investigations and compliance measures.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: ` GDPR applies to all organizations (inside and outside the EU) that::         <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span>Process personal data of EU citizens/residents (employees, contractors, suppliers, customers).</li> 
          <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Offer products, services, or defence contracts within the EU (even if based outside the EU).</li>
           <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Monitor activities of EU individuals (e.g., surveillance, cybersecurity monitoring, biometrics in airports, and defence sites).</li></ul><b> GDPR Applicability to Aerospace & Defence</b><br> <b>1.	Aerospace Manufacturers & Defence Contractors</b><ul><li>	Boeing, Airbus, Dassault, HAL, DRDO, ISRO, BAE Systems, Lockheed Martin, Raytheon, etc.</li><li>	Any supplier or contractor handling EU military or civilian aerospace projects. </li></ul> <b> 2.	Airlines & Aviation Operators</b> <ul><li>	Airlines operating flights to/from the EU (Lufthansa, Air France, Emirates, Air India, IndiGo, etc.).</li></ul><b> 3.Air Traffic Control & Airport Authorities</b> <ul><li> Organizations that collect, store, and process passenger and crew data. </li></ul> <b>4.	Cybersecurity & Surveillance Systems Providers</b> <ul><li>	Any company offering cybersecurity services for EU aerospace & defence.</li><li>	Providers of facial recognition, biometrics, drone surveillance, and AI-based defence monitoring. </li></ul> <b>5.	Military & Intelligence Operations (Limited Applicability) </b> <ul><li>	While GDPR does not apply to purely national security/military intelligence activities, it applies to defence contractors handling EU personnel data.</li></ul>`},
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Yes, GDPR compliance is mandatory for Aerospace & Defence organizations handling EU personal data.</li></ul><span ><b> Non-compliance can lead to:<span></b> <ul><li>	Fines up to €20 million or 4% of global revenue (whichever is higher).</li><li>	Operational restrictions, impacting contracts with EU defence and aerospace companies. </li><li>	Loss of business for non-compliant suppliers in defence supply chains.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> <strong> GDPR does not mandate a fixed audit frequency, but organizations must:</strong><ul><li>	Conduct annual internal GDPR compliance assessments. </li><li>	Perform Data Protection Impact Assessments (DPIAs) for high-risk processing activities.</li><li>	Undergo regulatory audits if investigated by EU authorities. </li><li>	Maintain real-time monitoring and reporting mechanisms for data breaches.</li><li> Defence contractors working on EU military projects may be subject to additional audits from EU government agencies and defence compliance bodies.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "GDPR compliance in Aerospace & Defence involves strict data protection measures, including:<br><b>1.Lawful Data Processing.</b><ul><li>	Personal data must be processed only for specific, legitimate, and lawful purposes.</li><li>	Organizations must obtain consent before collecting personal data, unless justified under contractual, legal, or security obligations.</li></ul> <b> 2. Data Minimization & Retention Policies</b> <ul><li>	Only necessary personal data should be collected (e.g., employee biometrics for air security).</li><li>	Data retention must be limited (e.g., flight crew data must be deleted when no longer needed).</li></ul> <strong>3.Secure Data Storage & Encryption</strong> <ul><li>Organizations must encrypt sensitive aerospace and defence personal data (e.g., pilot records, defence personnel information). </li><li>	Secure cloud storage & cybersecurity measures must be in place.</li></ul> <strong>4.Data Subject Rights & Consent Management</strong><br> <br> ✅ Access, correct, or delete their personal data.<br>✅ Object to automated processing or surveillance. <br>✅ Withdraw consent for data processing at any time.<br><br><b> 5.Mandatory Breach Notification</b><ul><li>Data breaches must be reported within 72 hours to authorities & affected individuals.</li><li>Organizations must implement real-time threat detection systems.</li></ul><b>6.Appointment of a Data Protection Officer (DPO) </b><ul><li>Aerospace & defence organizations handling large-scale EU data must appoint a DPO to oversee compliance. </li></ul><b>7.Cross-Border Data Transfers .</b> <ul><li>	Personal data transfers outside the EU (e.g., from Airbus to HAL in India) must comply with EU Standard Contractual Clauses (SCCs) or EU-India trade agreements.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `1.	Official GDPR Text (EU Regulation 2016/679): https://gdpr-info.eu/ <br> <br>
                  2.European Data Protection Board (EDPB) Guidance: https://edpb.europa.eu/ <br><br>
                3.	European Commission GDPR Website: https://ec.europa.eu/info/law/law-topic/data-protection_en <br><br>
              
                `
            },
            {
                id: 8,
                title: " 	Implication to Indian Aerospace & Defence?",
                description: `
               Since Indian aerospace & defence organizations work with EU companies, governments, and defence agencies, GDPR compliance is crucial for:<br>
                <strong> 1.	Indian Aerospace Suppliers & Exporters </strong> <ul><li>	Indian defence companies (HAL, BEL, L&T, Tata Aerospace, DRDO) exporting to Airbus, Dassault, BAE Systems must follow GDPR. </li><li> Aircraft component suppliers handling EU contractor data must meet EU cybersecurity & data protection standards.</li></ul><strong> 2.Indian Airlines & Airports </strong> <ul><li>	Indian defence companies (HAL, BEL, L&T, Tata Aerospace, DRDO) exporting to Airbus, Dassault, BAE Systems must follow GDPR. </li><li>	Aircraft component suppliers handling EU contractor data must meet EU cybersecurity & data protection standards.</li></ul><strong> 3.Indian Cybersecurity & Surveillance Firms </strong> <ul><li> 	Indian AI-based defence cybersecurity firms working with EU defence agencies must follow GDPR rules for biometric and surveillance data. </li><li>	Indian military contractors using EU cyber tools must adhere to GDPR encryption and privacy laws.</li></ul>
                <strong>4. Defence Offsets & EU-India Military Collaborations</strong>
               <ul><li>	Joint ventures (e.g., HAL-Dassault Rafale, DRDO-Airbus projects) must implement GDPR-compliant data handling.</li>
               <li>	EU suppliers may refuse contracts with non-GDPR-compliant Indian firms.</li>
               
               
                 `
            }

        ],
        tab5: [

            { id: 1, title: "What is this regulation?", description: "<ul><li>The SWIFT Customer Security Controls Framework (CSCF) is a set of security controls established by the Society for Worldwide Interbank Financial Telecommunication (SWIFT) to enhance the cybersecurity posture of its users. The framework comprises both mandatory and advisory controls designed to safeguard the integrity and confidentiality of financial transactions conducted over the SWIFT network. These controls are structured around three primary objectives:  </li><b>1.	Secure Your Environment: </b> </strong><ul><li> Implement measures to protect systems and data from unauthorized access and cyber threats. </li></ul><b> 2.	Know and Limit Access</b><ul><li> Ensure that access to critical systems and data is restricted to authorized personnel only.</li></ul><b> 3.Detect and Respond: </b> <ul><li>Establish capabilities to detect anomalous activities and respond effectively to security incidents.</li></ul><li> The CSCF is an integral component of SWIFT's Customer Security Programme (CSP), which aims to bolster the overall security of the global financial community. </li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> SWIFT, a member-owned cooperative headquartered in Belgium, is the regulatory body responsible for the CSCF. While SWIFT does not function as a regulatory authority in the traditional sense, it mandates that all institutions utilizing its messaging services adhere to the security controls outlined in the CSCF. Compliance is enforced through annual self-attestation and, in some cases, independent assessments. </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "The CSCF applies to all institutions that are part of the SWIFT network, including:<ul><li>	Financial Institutions: Banks, investment firms, and other entities engaged in financial transactions via SWIFT.</li><li>	Market Infrastructures: Clearinghouses, exchanges, and payment systems that utilize SWIFT messaging services. </li><li>	Service Bureaus: Third-party providers offering SWIFT connectivity and related services to other institutions.</li></ul> While the primary focus of the CSCF is on financial institutions, any organization that directly connects to the SWIFT network is required to comply with the framework. " },
            { id: 4, title: "Is compliance mandatory?", description: ` <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Yes, compliance with the CSCF is mandatory for all SWIFT users. Institutions are required to implement all mandatory controls and are encouraged to adopt advisory controls as best practices. Non-compliance can lead to increased scrutiny from SWIFT and may impact an institution's ability to participate in the SWIFT network. Additionally, SWIFT reserves the right to report non-compliant institutions to relevant supervisory authorities.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> SWIFT mandates that all users submit an annual self-attestation of their compliance with the CSCF. Starting from 2021, SWIFT has required that these attestations be supported by an independent assessment, which can be conducted by internal audit functions or external assessors. The attestation process typically follows an annual cycle, with specific deadlines set by SWIFT for submission. </li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> The CSCF outlines 32 security controls, of which 25 are mandatory and 7 are advisory. Key requirements include:</li><li>Restrict Internet Access and Protect Critical Systems: Ensure that SWIFT systems are isolated from the general IT environment and have no direct internet access. </li><li>	Reduce Attack Surface and Vulnerabilities: Implement security updates promptly, harden systems, and conduct regular vulnerability assessments.</li><li>Physically Secure the Environment: Control physical access to sensitive areas and protect hardware from unauthorized access.</li><li>Prevent Compromise of Credentials: Enforce strong password policies, use multi-factor authentication, and manage credential lifecycle securely.</li><li>Detect Anomalous Activity: Monitor systems for unusual activities and establish mechanisms to detect potential security incidents.</li><li>Plan for Incident Response and Information Sharing: Develop and maintain an incident response plan, and participate in information-sharing initiatives to stay informed about emerging threats.</li></ul> These controls are designed to establish a robust security baseline and promote best practices within the SWIFT community. " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official documentation for the SWIFT Customer Security Controls Framework can be accessed on SWIFT's official website: <br>
                  <ul><li>SWIFT Customer Security Controls Framework:</li></ul>
                Additionally, detailed information and guidance are available in the CSCF v2024 document: <br>
               <ul><li> CSCF v2024 Document:</li></ul> These resources provide comprehensive information on the framework's objectives, principles, and controls.
              
                `
            },
            {
                id: 8,
                title: " 	What's the implication to Indian Aerospace & Defence?",
                description: `
               For the Indian Aerospace & Defence sector, the direct implications of the SWIFT CSCF are limited, as the framework is primarily tailored for financial institutions engaged in international transactions via the SWIFT network. However, there are indirect considerations:
                <br><br> <strong> 1.	Financial Transactions: </strong> <br><ul><li> Aerospace and defence companies that engage in international trade may utilize financial institutions that are part of the SWIFT network. Ensuring that these financial partners comply with the CSCF can enhance the security of financial transactions.</li></ul><strong> 2.	Adoption of Best Practices:  </strong> <ul><li> The security controls outlined in the CSCF represent industry best practices in cybersecurity. Aerospace and defence organizations can benefit from adopting similar controls to protect their own critical systems and data.</li></ul>
          
               
                 `
            }

        ],
        tab6: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> DO-326A, titled  is an aviation industry standard developed to address the cybersecurity of aircraft systems. It provides guidance on identifying and mitigating risks associated with intentional unauthorized electronic interactions (IUEI), ensuring that aircraft systems remain secure against malicious threats throughout their lifecycle.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> DO-326A was collaboratively developed by the Radio Technical Commission for Aeronautics (RTCA) in the United States and the European Organisation for Civil Aviation Equipment (EUROCAE) in Europe. While these organizations are not regulatory authorities, their standards are widely adopted and recognized by aviation regulatory bodies such as the Federal Aviation Administration (FAA) and the European Union Aviation Safety Agency (EASA) as acceptable means of compliance for airworthiness certification.  </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <ul><li>	Aircraft Manufacturers: Entities involved in the design and production of aircraft, engines, rotorcraft, and propellers. </li><li>	Avionics and System Suppliers: Suppliers providing electronic systems and components integrated into aircraft.</li><li>	Maintenance, Repair, and Overhaul (MRO) Organizations: Organizations responsible for the upkeep and repair of aircraft systems.</li><li>	Aircraft Operators: Airlines and other entities that operate aircraft and are responsible for their continued airworthiness. </li><li> The standard encompasses various phases of the aircraft lifecycle, including development, operation, and maintenance. </li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: ` <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> While DO-326A itself is not a regulatory mandate, compliance with its guidelines is often required to satisfy the cybersecurity aspects of airworthiness certification by regulatory authorities such as the FAA and EASA. These agencies recognize DO-326A as an acceptable means of compliance for demonstrating that aircraft systems are protected against cybersecurity threats.</li></ul> ` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> DO-326A does not specify a fixed frequency for audits. However, organizations are expected to implement continuous processes for identifying, assessing, and mitigating cybersecurity risks throughout the aircraft's lifecycle. Regular reviews and updates to security assessments and controls should be conducted, especially when significant changes are made to the aircraft systems or when new threats emerge. The specific frequency of audits and reviews may be determined by organizational policies and regulatory requirements.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> DO-326A outlines a comprehensive process for ensuring the cybersecurity of aircraft systems, which includes: </li><ul><li>Planning for Security Aspects of Certification: Developing a plan that outlines how security will be addressed during the certification process.</li><li>Security Scope Definition: Identifying the systems and components that require security considerations.</li><li>Security Risk Assessment: Evaluating potential threats and vulnerabilities to determine security risks. </li><li>	Risk Acceptability Determination: Deciding whether identified risks are acceptable or require mitigation.</li><li>Security Development: Implementing security measures to mitigate identified risks.</li><li>Security Effectiveness Assurance: Verifying that the implemented security measures are effective.</li><li>Communication of Evidence: Documenting and providing evidence of compliance with security requirements.</li></ul><li>These steps are designed to ensure a systematic approach to identifying and mitigating cybersecurity risks in aircraft systems. </li>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official DO-326A document can be obtained from the RTCA's official website: <br> <br>
                  <span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 7px;margin-left:20px;'>*</span>  <b>	RTCA DO-326A Product Page: </b>  <br><br>
               Additionally, EUROCAE provides the equivalent standard, ED-202A, which can be accessed through their platform.<br><br>
               
                `
            },
            {
                id: 8,
                title: " 	What's the implication to Indian Aerospace & Defence?",
                description: `
               For the Indian Aerospace and Defence sector, adherence to DO-326A has significant implications:
                <br><br> <strong><ul><li>	Global Market Access: </li></strong> <ul><li>Compliance with DO-326A is often a prerequisite for exporting aircraft and related systems to international markets, particularly in the U.S. and Europe.</li></ul><strong><li> Partnerships with Global OEMs </li></strong><ul><li> Indian companies aiming to collaborate with global aerospace manufacturers must align with DO-326A standards to ensure seamless integration and acceptance. </li></ul><li><b>Enhancing Cybersecurity Posture: </b></li> <ul><li> Implementing the processes outlined in DO-326A will strengthen the cybersecurity framework of Indian aerospace and defence organizations, ensuring the safety and integrity of aircraft systems against emerging cyber threats.</li></ul>
            
               
                 `
            }

        ],
        tab7: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> Industrial Control Systems (ICS) Security Guidelines are a set of standards, best practices, and recommendations designed to protect industrial control systems (ICS) from cyber threats. These systems control critical infrastructure operations, including those in the Aerospace & Defence sector, such as:<ul><li>	Supervisory Control and Data Acquisition (SCADA) systems </li><li> 	Distributed Control Systems (DCS) </li><li>	Programmable Logic Controllers (PLC) </li><li> 	Weapon control, radar systems, and defence communication networks </li><li>  Aircraft manufacturing and maintenance systems </li></ul><li>Since ICS systems were traditionally designed for safety and operational efficiency, they often lack built-in cybersecurity measures. This makes them a prime target for cyberattacks, including ransomware, malware, insider threats, and nation-state attacks.</li></ul> <b>ICS security guidelines provide a framework to: <br> <br><b>✅ Identify and mitigate cyber risks <br> ✅ Ensure the security of defence & aerospace manufacturing systems <br> ✅ Protect sensitive military and government-controlled infrastructure " },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> ICS security compliance is governed by multiple international and national regulatory bodies, including:  <b><ul><li> 	NIST (National Institute of Standards and Technology)  </b>  Publishes NIST SP 800-82, a widely used framework for ICS security.</li><li> <b>ISA/IEC 62443 (International Society of Automation / International Electrotechnical Commission) – </b>  – Provides an international framework for ICS cybersecurity.</li> <li> <b>	CISA (Cybersecurity and Infrastructure Security Agency, USA) –  </b> Issues security alerts and recommendations for protecting ICS from cyber threats. </li> <b><li>	ENISA (European Union Agency for Cybersecurity) –  </b> Provides cybersecurity guidelines for European ICS/SCADA systems.</li><li> <b>	DHS (Department of Homeland Security, USA) –  </b>Offers guidance on ICS risk management.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "ICS security compliance applies to organizations that operate industrial control systems in critical sectors, including: <br><br> Aerospace & Defence Industry. <br> ✔ Defence contractors (e.g., DRDO, HAL, BEL, L&T Defence, Tata Aerospace)<br>✔ Military facilities & defence weapon control systems.<br> ✔ Airports, air traffic control (ATC), and aerospace research centers. <br> ✔ Manufacturers of aircraft, drones, missiles, radars, and satellites. <br> ✔ Cybersecurity firms offering ICS security solutions to defence organizations. <br><br> <b>Other Critical Infrastructure Sectors</b><br>✔ Power generation plants (nuclear, thermal, hydro, solar, wind energy) <br>✔ Oil & Gas refineries and pipelines.<br> ✔ Transportation (railway signaling, metro, smart city infrastructure) <br> ✔ Water treatment & public utility management systems. <br><br> Any Aerospace & Defence organization that operates automated, industrial, or mission-critical systems must comply with ICS security frameworks. " },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'>✅</span>Yes, compliance is mandatory for Aerospace & Defence organizations that: <br><br> ✅ Work with government and military agencies. <br>✅ Develop or operate defence-critical ICS and SCADA systems. <br> ✅ Export defence technologies to countries that require ICS security compliance. <br> ✅ Are part of global aerospace supply chains (e.g., Boeing, Airbus, Lockheed Martin, Dassault Aviation). <br><br> <b>Failure to comply can lead to:</b> <ul><li> Cybersecurity breaches & ransomware attacks.</li><li>Loss of government contracts & operational bans</li><li>Reputational damage & financial penalties</li><li>National security risks & espionage threats .</li></ul>Countries like the USA, UK, EU, and India require ICS security compliance for defence suppliers under regulations such as NIST SP 800-82, IEC 62443, and NCIIPC guidelines. " },
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ICS security audits are required regularly to ensure compliance with cybersecurity standards. The frequency of audits depends on the organization’s risk profile, sector regulations, and government mandates. <br> <br> <b>Recommended Audit Frequency: </b><ul><li> Internal Security Audits – Every 6 months to identify vulnerabilities and update security controls.</li><li>External Compliance Audits – Annually (by independent third-party auditors) for government contracts & certifications.</li><li>Risk-Based Audits – Continuous monitoring for high-risk ICS environments (e.g., military bases, air defence systems).</li><li>Regulatory Audits – As required by NCIIPC, DRDO, DGCA, or defence procurement agencies. </li></ul> For high-security defence ICS environments, real-time security monitoring is recommended using AI-driven intrusion detection systems (IDS) and SIEM solutions." },
            { id: 6, title: "What are the key requirements?", description: "<b><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Key Requirements for ICS Security in Aerospace & Defence <br>1. Risk Management & Security Assessments.</b><ul><li> 	Conduct risk assessments on ICS components (SCADA, DCS, PLCs).</li><li> Identify potential threat actors (nation-state hackers, insiders, cybercriminals). </li><li> 	Implement real-time monitoring for anomalous activities.</li></ul> <b>2. Access Control & Authentication</b> <ul><li>Restrict ICS access to authorized defence personnel only.</li><li>Implement Multi-Factor Authentication (MFA) & biometric controls.</li><li>Use Zero Trust Architecture (ZTA) & Role-Based Access Control (RBAC).</li></ul><b>3. Network Security & Isolation</b> <ul><li>Air-gap military ICS networks from public internet. </li> <li>Implement firewalls, IDS, IPS, and network segmentation. </li> <li> 	Use encrypted VPNs & secure communication channels for remote access. </li></ul> <b> 4. Patch Management & Software Security.</b><ul><li>Regularly update ICS software & firmware to mitigate vulnerabilities. </li><li>	Apply industrial-grade intrusion detection systems (IDS).</li><li>Remove hardcoded passwords & default admin credentials.</li></ul> <b>5. Incident Response & Disaster Recovery.</b><ul><li>	Develop an ICS-specific Cyber Incident Response Plan (CIRP). </li><li> 	Implement automated cybersecurity forensics for attack detection. </li><li>	Ensure secure backup & rapid recovery for ICS disruptions. </li></ul> <b>6. Supply Chain Security. </b><ul><li>Ensure that defence subcontractors comply with ICS security standards. </li><li>	Audit vendors & supply chain partners for security risks.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `📌 NIST SP 800-82 (ICS Security Guidelines) – https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-82r2.pdf <br> 📌 IEC 62443 (International ICS Security Standard) – https://www.iec.ch/basecamp/iec-62443 <br> 📌 CISA ICS Security Resources – https://www.cisa.gov/topics/industrial-control-systems <br> 📌 NCIIPC India (National ICS Security Guidelines) – https://nciipc.gov.in/
                `
            },
            {
                id: 8,
                title: " 	What's the implication to Indian Aerospace & Defence?",
                description: `
               For India’s Aerospace & Defence sector, ICS security compliance is critical to:
                <br><br> ✅ Protect military aircraft, missile, and radar control systems from cyberattacks. <br> ✅ Secure defence production facilities & SCADA-operated infrastructure. <br>✅ Meet international defence trade compliance (e.g., EU, USA, Israel, Russia). <br> ✅ Enhance India’s cyber defence posture against nation-state adversaries.
                
               
                 `
            }

        ],
        tab8: [

            { id: 1, title: " 	What is ISO/SAE 21434?", description: `<ul><li> ISO/SAE 21434 is an international standard that provides a structured approach to cybersecurity risk management in automotive systems throughout the entire vehicle lifecycle. It was developed jointly by: </li><ul><li>International Organization for Standardization (ISO)</li><li>SAE International (Society of Automotive Engineers)</li></ul></ul>This standard ensures that cybersecurity threats and vulnerabilities in vehicles, including connected, autonomous, electric, and software-defined vehicles, are identified and mitigated at every stage, including:       <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Concept & Design – Cybersecurity risk analysis before vehicle production.</li>       
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Development & Integration – Secure coding, penetration testing, and supplier compliance.</li>       
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Production & Deployment – Ensuring cybersecurity in manufacturing and supply chains.</li>      
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Operations & Maintenance – Protecting against cyber threats during vehicle use. </li>       <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 18px; min-width: 24px;">✅</span> Decommissioning & Disposal – Secure handling of vehicle end-of-life cybersecurity concerns.</li></ul> <b> Why is this important? </b> <br><br> Modern vehicles are software-defined, interconnected, and vulnerable to cyber threats such as: <ul><li> Remote hacking of vehicle control systems (brakes, steering, acceleration). </li><li>Unauthorized access to vehicle data (GPS, user credentials, payment data).</li><li>Compromise of Vehicle-to-Everything (V2X) communication networks.</li><li>Supply chain cyberattacks on automotive components (ECUs, sensors, IoT).</li></ul>ISO/SAE 21434 ensures that automotive manufacturers and suppliers integrate cybersecurity best practices to prevent such threats. ` },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> ISO/SAE 21434 is a voluntary global standard, but it is increasingly recognized as a compliance requirement by regional and international regulatory bodies:  </li><li><b> Key Global Regulatory Bodies</b> </li><ul><li>UNECE WP.29 R155 & R156 (UN Economic Commission for Europe) </b>  Mandates ISO/SAE 21434 compliance for vehicles sold in 54 countries.</li><li> <b>European Union (EU) Regulations – Requires Cybersecurity Management Systems (CSMS)   </b> based on ISO/SAE 21434 for vehicle certification. </li><li> <b>	National Highway Traffic Safety Administration (NHTSA, USA) –   </b>– Enforces automotive cybersecurity requirements in the US market. </li></ul><li><b>Indian Regulatory Authorities</b><ul><li>Automotive Research Association of India (ARAI) – Working towards adopting ISO/SAE 21434 for cybersecurity certification of Indian automotive manufacturers. </li><li>Bureau of Indian Standards (BIS) – Aligning Indian automotive cybersecurity regulations with global ISO standards.</li><li>CERT-In (Indian Computer Emergency Response Team) – Issues cybersecurity advisories for connected vehicles and automotive IoT security.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "ISO/SAE 21434 applies to any organization involved in automotive system development: <br><br><b> 1. Vehicle Manufacturers (OEMs)</b> <ul><li>Automobile companies (Tata Motors, Mahindra, Maruti Suzuki, Ashok Leyland).</li><li>Electric vehicle (EV) manufacturers (Ola Electric, Ather, Tesla). </li><li>Autonomous vehicle developers & R&D labs. </li></ul> <b>2. Automotive Suppliers & Vendors</b> <ul><li>Tier 1 & Tier 2 Suppliers (Bosch, Continental, Valeo, Delphi, Bharat Forge).</li><li>Manufacturers of electronic control units (ECUs), sensors, and vehicle software.</li><li>Automotive cybersecurity solution providers.</li></ul><b>3. Aerospace & Defence </b><ul><li>Defence vehicle manufacturers (Armored trucks, military UAVs, aircraft cybersecurity).</li><li>Indian Space Research Organization (ISRO) & Defence Research and Development Organization (DRDO).</li><li>Aviation cybersecurity providers for aircraft systems. </li></ul>ISO/SAE 21434 is particularly relevant for military vehicles, autonomous defence systems, and aircraft cybersecurity, where threat detection and cybersecurity resilience are mission-critical. " },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">Yes & No – It depends on jurisdiction and market requirements.</div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Mandatory for automotive manufacturers selling in Europe, Japan, and China 
            (UNECE WP.29 R155 compliance requires ISO/SAE 21434 alignment).
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Required for cybersecurity certification of connected and autonomous vehicles.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Strongly recommended for defence & aerospace suppliers working with international partners 
            (Boeing, Airbus, Lockheed Martin, etc.).
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Contractually required by automotive OEMs for suppliers and software developers.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">❌</span>
        <div style="flex-grow: 1;">
            Not yet legally enforced in India, but expected to become mandatory as part of the National 
            Automotive Cybersecurity Policy.
        </div>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The audit frequency depends on regulatory, contract, and industry requirements: <br> <br> <b>Recommended Audit Frequency: </b><ul><li> Annual Cybersecurity Management System (CSMS) Audits – Required for automotive manufacturers under UNECE WP.29.</li><li>Project-Based Risk Assessments – Conducted whenever new vehicle models, ECUs, or software updates are developed.</li><li>Supply Chain Cybersecurity Audits – Required for Tier 1 & Tier 2 suppliers to ensure cybersecurity compliance.</li><li>Penetration Testing & Vulnerability Assessments – Quarterly or as per risk assessment to detect potential cyber threats.</li></ul>For high-security defence ICS environments, real-time security monitoring is recommended using AI-driven intrusion detection systems (IDS) and SIEM solutions." },
            { id: 6, title: "What are the key requirements?", description: "<b><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> ISO/SAE 21434 defines cybersecurity best practices across the vehicle lifecycle: </b><br><br><b>1. Cybersecurity Risk Management</b> <ul><li>Conduct Threat Analysis and Risk Assessment (TARA) for vehicle systems.</li><li>Identify potential cyber risks (malware, remote hacking, data breaches).</li><li>Define mitigation strategies and security controls.</li></ul> <b>2. Secure System Development</b><ul><li>Implement secure coding & cybersecurity testing during software development.</li><li>Use secure communication protocols (TLS, encryption, authentication).</li><li>Perform penetration testing on ECUs, firmware, & cloud platforms.</li></ul> <b>3. Supply Chain Security & Compliance</b> <ul><li> Ensure all suppliers meet ISO/SAE 21434 requirements.</li><li>Conduct regular cybersecurity audits for vendors.</li><li>Verify third-party software & open-source security vulnerabilities. </li></ul><b>4. Incident Response & Cybersecurity Monitoring </b><ul><li>Develop incident response plans for automotive cyber threats.</li><li>Implement real-time monitoring for vehicle cybersecurity threats.</li><li>Ensure secure Over-The-Air (OTA) software updates & patch management.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `📌 ISO/SAE 21434 Official Standard – https://www.iso.org/standard/70918.html <br> 📌 UNECE WP.29 R155 & R156 Cybersecurity Regulations – https://unece.org/transport/vehicle-regulations <br> 📌 SAE Automotive Cybersecurity Resources – https://www.sae.org/standards 
                `
            },
            {
                id: 8,
                title: " 	What's the implication to Indian Aerospace & Defence?",
                description: `
              The Indian Aerospace & Defence sector can adopt ISO/SAE 21434 principles for::
              <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Military Vehicle Cybersecurity – Protecting defence vehicles, tanks, UAVs, and autonomous systems from cyber threats.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Secure defence production facilities & SCADA-operated infrastructure.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Secure Communications & Data Protection – Ensuring end-to-end encryption & intrusion detection in aircraft and defence control systems.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Aviation Cybersecurity Standards – Aligning Indian aviation cybersecurity policies with ISO/SAE 21434 for avionics security.
        </div>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 18px; min-width: 24px;">✅</span>
        <div style="flex-grow: 1;">
            Supply Chain Compliance for Global Contracts – Indian defence suppliers (HAL, BEL, DRDO, Tata Aerospace, L&T Defence) working with global OEMs (Boeing, Airbus) must follow ISO 21434-like standards.
        </div>
    </li>
     BEL, DRDO, Tata Aerospace, L&T Defence) working with global OEMs (Boeing, Airbus) must follow ISO 21434-like standards.
</ul>
                 `
            }

        ],
    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div><div style={{ background: "rgb(236 115 34)", marginTop: "-25px", height: "60px" }} className="aero-title-card">
            <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}> AEROSPACE & DEFENSE INDUSTRY</h1>
        </div>
            <div style={{ marginTop: '100px' }}>
                <h1 style={{ textAlign: "center" }}>
                    <span style={{ color: "rgb(236 115 34)" }}>Regulatory </span>Compliance FAQ's
                </h1>

                <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }}
                    className="document-aerospace-data"
                >
                    {/* Tab Navigation */}
                    <div
                        style={{
                            ...styles.tabNav,
                            ...(window.innerWidth <= 768 ? styles.mobileTabNav : {})
                        }}
                        className="aero-document-data-tab"
                    >
                        {[
                            { id: "tab1", label: "ITAR (International Traffic in Arms Regulations)" },
                            { id: "tab2", label: "Cybersecurity Maturity Model Certification (CMMC)" },
                            { id: "tab3", label: "ICAO Cybersecurity Guidelines" },
                            { id: "tab4", label: "EU GDPR (General Data Protection Regulation) compliance" },
                            { id: "tab5", label: "SWIFT Customer Security Controls Framework (CSCF) compliance" },
                            { id: "tab6", label: "DO-326A (Airworthiness Security Process for Aircraft Systems) compliance" },
                            { id: "tab7", label: "Industrial Control Systems (ICS) Security Guidelines compliance" },
                            { id: "tab8", label: "ISO/SAE 21434 (Cybersecurity for Automotive/Aerospace Systems) compliance" },
                        ].map(({ id, label }) => (
                            <button
                                key={id}
                                style={{
                                    ...styles.tabButton,
                                    ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                                    ...(activeTab === id
                                        ? { backgroundColor: "rgb(236 115 34)", color: "#fff" }  // Active tab styling
                                        : {}
                                    ),
                                    transition: "background-color 0.3s ease, color 0.3s ease",
                                }}
                                onClick={() => handleTabClick(id)}
                                className="tab-button-width"
                                onMouseEnter={(e) => {
                                    if (activeTab !== id) {  // Change color only if not active
                                        e.currentTarget.style.backgroundColor = "#333";
                                        e.currentTarget.style.color = "#fff";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (activeTab !== id) {  // Revert only if not active
                                        e.currentTarget.style.backgroundColor = "";
                                        e.currentTarget.style.color = "";
                                    }
                                }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>


                    {/* Tab Content */}
                    <div
                        style={{
                            ...styles.card,
                            ...(window.innerWidth <= 768 ? styles.mobileCard : {}),
                            // height: toggle ? "auto" : "500px",
                            // maxHeight: toggle ? "850px" : "450px",
                            transition: "max-height 0.3s ease",
                            overflowY: "auto",
                            paddingTop: "20px",
                        }}
                        className="aero-card-data"
                    >
                        <div
                            className="list-tab data-list-tab-aero"
                            style={{
                                width: "100%",
                                padding: 0,
                                gap: "10px",
                                flexWrap: "wrap",
                                display: "flex",
                                flexDirection: "column", // Ensures each title is on a new row
                            }}
                        >
                            {tabContent[activeTab].map(({ id, title, description }) => (
                                <div
                                    key={id}
                                    className="mb-3"
                                    style={{
                                        fontFamily: '"Helvetica Neue", Arial, sans-serif',
                                        width: "100%",
                                        flex: "1 1 100%", // Ensures each title takes full width
                                        paddingBottom: "10px",
                                    }}
                                >
                                    {/* Clickable Title */}
                                    <div
                                        className="p-3 rounded cursor-pointer d-flex justify-content-between align-items-center bg-light"
                                        onClick={() => updateToggle(id)}
                                        style={{
                                            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
                                            width: "100%",
                                            position: "relative",
                                            zIndex: 1,
                                            textAlign: "justify",
                                            fontFamily: '"Helvetica Neue", Arial, sans-serif',
                                        }}
                                    >
                                        <span
                                            className="fw-bold"
                                            style={{
                                                fontFamily: "Roboto",
                                                textAlign: "center",
                                                fontSize: "20px",
                                                color: "#000",
                                                fontFamily: '"Helvetica Neue", Arial, sans-serif',
                                            }}
                                        >
                                            {title}
                                        </span>
                                        <span style={{ fontSize: "20px" }}>
                                            {toggle === id ? "-" : "+"}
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

export default AerospaceDocumentDatatabs;
