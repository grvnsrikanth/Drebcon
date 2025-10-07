import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Documentmanufactsecnodtabs = () => {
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
            // width:"400px",
            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "400px",
            overflowY: "auto", // Ensure only vertical scrolling
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#ccc transparent", // For Firefox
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

            { id: 1, title: " 	What are these standards?", description: "<ul><li> The Payment Card Industry (PCI) standards are global security guidelines designed to protect payment transactions, prevent fraud, and secure financial applications. These standards are enforced to ensure secure payment processing, software development, and hardware encryption across financial ecosystems.</li> <br><br> The key PCI standards mentioned in the image include:<br> <br><ul><li>PCI DSS v4.0 (Payment Card Industry Data Security Standard) – The latest version of PCI DSS, providing security standards for card transactions, fraud prevention, and data protection.</li><li>PCI PTS (PIN Transaction Security) – Defines security for PIN-based transactions in ATMs, POS terminals, and payment devices.</li><li>PCI PA-DSS (Payment Application Data Security Standard) – Establishes security for financial software development to prevent data breaches. (Being replaced by PCI SSF).</li><li>PCI SSF (Software Security Framework) – A modern security framework for financial applications, replacing PA-DSS to cover both traditional and cloud-based payment software. </li></ul> These standards ensure that payment processing systems, financial software, and transaction security meet global security benchmarks.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The PCI Security Standards Council (PCI SSC) is the global regulatory body responsible for developing and maintaining PCI standards.</li><ul><li>PCI SSC is an independent body formed by major payment card brands, including Visa, Mastercard, American Express, Discover, and JCB. </li><li>Governments and financial regulators worldwide align their payment security policies with PCI standards.</li><li>Compliance is enforced by financial institutions, payment processors, and regulatory authorities.</li><li>In India, the Reserve Bank of India (RBI) and NPCI (National Payments Corporation of India) align payment security requirements with PCI DSS for digital transactions, card payments, and banking security.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "PCI standards apply to any organization handling, processing, or storing payment card transactions, including:<ul><li> Banks & Financial Institutions – Card issuers, payment processors, and digital banking platforms.</li><li> Retailers & E-Commerce Businesses – Merchants accepting credit/debit card payments through POS, online gateways, or mobile apps. </li><li> Payment Service Providers (PSPs) & FinTech Companies – Companies offering UPI, wallets, and payment processing services. </li><li> ATM & POS Manufacturers – Companies developing hardware and software for ATMs, POS terminals, and payment kiosks. </li><li> Software Developers for Financial Applications – Organizations creating banking, fintech, and financial transaction software.</li></ul> Data Centers & Cloud Service Providers (CSPs) – Hosting financial and payment data processing environments." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>Yes, PCI DSS compliance is mandatory for any business processing, storing, or transmitting payment card data.</span>
    </li>
</ul> <ul><li> Failure to comply can result in fines, increased transaction fees, and potential loss of payment processing privileges.</li><li> In India, RBI requires banks, payment gateways, and digital wallets to meet PCI DSS compliance for securing transactions. </li><li> Merchants working with global payment networks (Visa, Mastercard, etc.) must adhere to PCI security standards. </li></ul> Non-compliance can lead to financial losses, reputational damage, and legal actions in case of data breaches.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual PCI DSS audits are required for large enterprises, banks, and financial institutions.</li> <ul><li> Quarterly vulnerability scans and penetration testing (VAPT) are mandated for organizations handling sensitive cardholder data.</li><li>Regular security monitoring and compliance assessments ensure ongoing protection.</li><li>Self-assessment questionnaires (SAQs) are available for small and medium businesses (SMBs) handling low transaction volumes.</li></ul>For Indian manufacturers involved in financial technology, payment software, and ATM/POS production, periodic audits ensure continued compliance with PCI security frameworks." },
            { id: 6, title: " 	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> PCI DSS and related standards establish security controls across payment ecosystems. <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Multi-Factor Authentication (MFA) – Secure access to industrial control systems.</span>
    </li>
</ul>

<strong>Key Security Controls Under PCI Standards:</strong>

<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Secure Network Architecture & Encryption – Protect cardholder data with firewalls, encryption, and secure data storage.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Access Control & Multi-Factor Authentication (MFA) – Implement role-based access and MFA for financial applications.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Real-Time Fraud Detection & Monitoring – Deploy AI-driven anomaly detection and continuous monitoring.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Vulnerability Management & Secure Software Development – Regularly patch security flaws, conduct penetration testing, and follow secure coding practices.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Incident Response & Cyber Resilience – Develop a real-time fraud response plan and ensure disaster recovery capabilities.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Vendor & Third-Party Compliance – Ensure that partners, cloud providers, and payment processors follow PCI security frameworks.</span>
    </li>
</ul>
For Indian manufacturers producing ATMs, POS devices, or financial software, integrating PCI-compliant security measures is critical for regulatory approval and global market acceptance.` },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official PCI Security Standards and compliance documentation are available at: <br><br>
              📌 Official Source:

                <ul><li>  PCI Security Standards Council (PCI SSC) Official Website – https://www.pcisecuritystandards.org/</li>
                <li> PCI DSS v4.0 Documentation – https://www.pcisecuritystandards.org/document_library</li>
                <li>  RBI & NPCI Payment Security Guidelines (India) – https://www.rbi.org.in/ & https://www.npci.org.in/</li>
                <li> ISO 27001 & ISO 27701 (For PCI DSS Alignment) – https://www.iso.org/Manufacturers and financial service providers must refer to PCI standards for security implementations, audits, and certification requirements.</li></ul>

        
                `
            },
            {
                id: 8,
                title: " 	What’s the implication to the Indian manufacturing sector?",
                description: `<ul><li>For Indian manufacturers producing ATMs, POS terminals, and payment security solutions, compliance with PCI DSS and related standards is crucial for global competitiveness and regulatory approval. </li>
                <li>Secure Payment Processing in Digital Transactions – Manufacturers of financial technology (FinTech) hardware and software must integrate PCI security features.</li>
                <li>Compliance for Exporting ATMs & POS Devices – Companies producing ATMs and POS systems for international markets must meet PCI PTS and PCI DSS security standards.</li>
                <li>Cybersecurity Assurance in Financial Supply Chains – Manufacturers developing banking software must comply with PCI SSF to ensure transaction security.</li>
                <li>Reducing Fraud & Enhancing Customer Trust – PCI-compliant products enable secure card transactions, minimizing fraud risks for Indian retailers and e-commerce platforms.</li>
                <li> Global Trade & Payment Network Partnerships – Indian firms partnering with Visa, Mastercard, or PayPal must align with PCI DSS for seamless financial integration.</li>
                <li> By adopting PCI security standards, Indian manufacturers can enhance product security, meet global regulatory requirements, and expand market opportunities in payment technology sectors.</li></ul>
                `
            },


        ],
        tab2: [

            { id: 1, title: " 	What are these standards?", description: "<ul><li>The below ISO standards are global benchmarks for quality, environmental sustainability, occupational safety, risk management, and regulatory compliance in manufacturing. These standards help organizations improve operational efficiency, worker safety, and supply chain integrity while ensuring compliance with international regulations. </li><b> Overview of the ISO Standards:</b><li>ISO 9001 – Quality Management System (QMS)<ul><li>Ensures consistent product quality, operational efficiency, and customer satisfaction in manufacturing.</li></ul></li> <li> ISO 14001 – Environmental Management System (EMS) <ul><li> Helps manufacturers minimize environmental impact, reduce waste, and improve energy efficiency.</li></ul></li><li>ISO 45001 – Occupational Health & Safety Management (OHS) <ul><li> Ensures worker health and safety, accident prevention, and compliance with labor laws.</li></ul></li><li> ISO 31000 – Risk Management Framework <ul><li> Establishes risk assessment methodologies for supply chains and industrial operations.</li></ul></li>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The International Organization for Standardization (ISO) is the global regulatory body that develops and maintains these standards.</li><ul><li> ISO is an independent international organization headquartered in Geneva, Switzerland.</li><li>ISO standards are implemented worldwide and adopted by national standards bodies.</li><li>In India, the Bureau of Indian Standards (BIS) aligns with ISO to enforce these regulations.</li><li>Government agencies like the Ministry of Environment (for ISO 14001) and labor safety authorities (for ISO 45001) oversee compliance in specific domains.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "These ISO standards apply to all manufacturing industries that need to ensure quality control, sustainability, worker safety, and regulatory compliance. <ul><li> Automotive & Aerospace Manufacturing – ISO 9001, ISO 14001, ISO 31000 for quality, sustainability, and risk management.</li><li> Pharmaceutical & Medical Device Manufacturing – ISO 9001 for quality, ISO 45001 for worker safety, ISO 37301 for regulatory compliance. </li><li> Electronics & Semiconductor Industry – ISO 9001 for quality management, ISO 14001 for waste reduction. </li><li> Textile & Chemical Manufacturing – ISO 14001 for environmental impact control, ISO 45001 for worker safety. </li><li> Defense & Heavy Engineering – ISO 31000 for risk assessment, ISO 37301 for compliance with government regulations.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> ISO standards are not legally mandatory, but many industries require certification for regulatory approval and international trade. <ul><li>Governments, trade associations, and corporate buyers often mandate ISO compliance as a contractual requirement.</li><li>In India, ISO 14001 is enforced for environmental compliance, and ISO 45001 is required for workplace safety in many industries.</li><li>ISO 9001 is widely required in automotive, pharmaceutical, and electronics sectors to ensure product quality.</li><li>For Indian manufacturers, obtaining ISO certifications is essential for securing contracts, maintaining compliance, and meeting customer expectations.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> ISO certification audits are conducted every three years by accredited certification bodies.</li><ul><li>Annual surveillance audits ensure continuous compliance and improvement.</li><li>Internal audits and periodic risk assessments are recommended for industries with high regulatory scrutiny.</li><li>Organizations must conduct regular process evaluations to maintain ISO certification.</li><li>For manufacturers in critical industries (automotive, pharmaceuticals, energy, defense), regular audits ensure operational efficiency, risk mitigation, and regulatory adherence.</li></ul>" },
            { id: 6, title: "  	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> The key requirements of these ISO standards vary, but they generally focus on: <br><ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start; position: relative; top: 5px;">✅</span>
        <span>ISO 9001 (Quality Management)</span>
    </li>
</ul>
Process standardization, quality control, defect reduction, and customer satisfaction monitoring.<br> <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>ISO 14001 (Environmental Management) </span>
    </li>
</ul>
 Waste reduction, pollution control, energy efficiency, and environmental sustainability measures.  <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>ISO 45001 (Occupational Health & Safety)</span>
    </li>
</ul>
Workplace safety measures, employee health programs, and risk assessments for hazardous environments.` },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official ISO standards and certification guidelines can be accessed at: <br><br>
              📌 Official Source:

                <ul><li>ISO Official Website – https://www.iso.org/</li>
                <li>  Bureau of Indian Standards (BIS) – India’s ISO Implementation Body – https://www.bis.gov.in/</li>
        
                <li>International Accreditation Forum (IAF) – ISO Certification Bodies – https://www.iaf.nu/</li>
                <li> ISO Standards for Manufacturing – Sector-Specific Guidelines – Available via industry regulatory bodies and certification agencies.</li> 
                <li> Manufacturers seeking ISO certification must apply through accredited certification bodies recognized by BIS and IAF.</li></ul>

        
                `
            },
            {
                id: 8,
                title: " 	What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, ISO certification is critical for global trade, regulatory compliance, and supply chain resilience.  <br><br>
         Key Implications for Indian Manufacturing:
          <ul><li> Enhancing Product Quality & Market Competitiveness – ISO 9001 ensures high-quality manufacturing and better customer satisfaction.</li>

          <li> Meeting Environmental Regulations & Sustainability Goals – ISO 14001 helps reduce carbon footprint and comply with environmental policies.</li>
           <li> Ensuring Worker Safety & Operational Efficiency – ISO 45001 reduces workplace accidents and ensures compliance with labor laws.</li>
           <li> Mitigating Supply Chain & Cybersecurity Risks – ISO 31000 protects manufacturers from financial, operational, and cybersecurity risks.</li>
           <li>  Improving Compliance & Expanding International Trade – ISO 37301 ensures adherence to regulations, allowing smoother exports and trade relationships.</li>
           <li>  By adopting ISO standards, Indian manufacturers can strengthen their reputation, improve efficiency, and secure international contracts.</li></ul>
                `
            },


        ],
        tab3: [

            { id: 1, title: " 	What are these standards?", description: "<ul><li> The listed ISO/IEC standards focus on cybersecurity, IT service management, and data protection for smart manufacturing, industrial automation, and IT-OT (Information Technology & Operational Technology) integration. These standards help manufacturers secure factory networks, industrial control systems (ICS), customer data, and IT infrastructure against cyber threats. </li><b> Overview of the ISO Standards:</b><li> ISO/IEC 27001 – Information Security Management System (ISMS) <ul><li> Establishes a framework for securing IT and OT networks in manufacturing plants.</li></ul></li> <li> ISO/IEC 27701 – Data Privacy Management System (DPMS) <ul><li> Extends ISO 27001 to include data privacy management for customer, employee, and supplier data.</li></ul></li> <li> ISO/IEC 62443 – Cybersecurity for Industrial Automation & Control Systems (IACS) <ul><li> Ensures worker health and safety, accident prevention, and compliance with labor laws.</li></ul></li><li> ISO/IEC 20000-1 – IT Service Management System (ITSM) <ul><li> Establishes risk assessment methodologies for supply chains and industrial operations.</li></ul></li></ul>" },
            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC) jointly regulate these standards.</li><ul><li>ISO is responsible for global standardization, while IEC focuses on electrical, electronic, and industrial cybersecurity standards.</li><li>National bodies like the Bureau of Indian Standards (BIS) enforce these standards in India.</li><li>CERT-In (Indian Computer Emergency Response Team) references ISO 27001 & ISO 62443 for cybersecurity best practices.</li><li>The Data Protection Board of India (under the Digital Personal Data Protection Act, 2023) enforces data privacy compliance aligned with ISO 27701.</li></ul>For Indian manufacturers handling customer data, industrial automation, and IT-OT integration, compliance with these standards is critical for cybersecurity and regulatory adherence." },
            { id: 3, title: "Who does this apply to?", description: "These cybersecurity and IT system standards apply to manufacturers, IT service providers, and industrial automation companies that manage:  <ul><li> Smart Factories & Industry 4.0 – Companies using AI, IoT, and cloud-based industrial automation. </li><li> Automotive, Aerospace & Electronics Manufacturing – Industries that store and process sensitive customer, supplier, and employee data.  </li><li> Pharmaceutical & Medical Device Manufacturers – Ensuring data protection and secure industrial control systems. </li><li> Textile & Chemical Manufacturing – ISO 14001 for environmental impact control, ISO 45001 for worker safety. </li><li> Defense & Heavy Engineering – ISO 31000 for risk assessment, ISO 37301 for compliance with government regulations.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li> ISO/IEC 27001 is required for manufacturers handling sensitive industrial or personal data. </li><li>ISO/IEC 62443 compliance is essential for defense, energy, and critical infrastructure industries.</li><li>ISO/IEC 27701 compliance is necessary for companies handling customer and employee data (aligned with GDPR and India’s PDPB Act).</li><li>ISO/IEC 20000-1 is recommended but not legally enforced for IT service management in smart factories.</li><li>For Indian manufacturers, obtaining ISO certifications is essential for securing contracts, maintaining compliance, and meeting customer expectations.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> ISO/IEC 27001 audits are required every three years, with annual surveillance audits.</li><li>ISO/IEC 27701 privacy audits depend on national and international data protection laws.</li><li>Internal audits and periodic risk assessments are recommended for industries with high regulatory scrutiny.</li><li>Organizations must conduct regular process evaluations to maintain ISO certification.</li><li>For manufacturers in critical industries (automotive, pharmaceuticals, energy, defense), regular audits ensure operational efficiency, risk mitigation, and regulatory adherence.</li></ul>" },
            { id: 6, title: "  	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> Each ISO/IEC standard has specific cybersecurity, data protection, and IT service management requirements.
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>ISO/IEC 27001 (Information Security Management System - ISMS) </span>
    </li></ul>   Access control, multi-factor authentication (MFA), encryption, and network security for IT & OT environments. 
     
     <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>ISO/IEC 27701 (Data Privacy Management System - DPMS)</span>
    </li>
      Waste reduction, pollution control, energy efficiency, and environmental sustainability measures. 
     
     <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items:flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>ISO/IEC 27701 (Data Privacy Management System - DPMS)</span>
    </li>
      Workplace safety measures, employee health programs, and risk assessments for hazardous environments.
      
      <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style=" display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>ISO/IEC 62443 (Industrial Control System Cybersecurity - ICS)</span>
    </li></ul>
       Security architecture for SCADA, PLCs, industrial IoT (IIoT), and smart manufacturing devices.
       
       <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span  display: inline-block; text-align: flex-start;>✅</span>
        <span>ISO/IEC 20000-1 (IT Service Management - ITSM </span>
    </li></ul>
        For Indian manufacturers implementing Industry 4.0 and digital transformation, compliance with these ISO standards enhances cybersecurity, data privacy, and operational efficiency.` },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official ISO/IEC standards and compliance documentation can be accessed at: <br><br>
              📌 Official Source:

                <ul><li> ISO Official Website – https://www.iso.org/</li>
 
                <li>  IEC Official Website – https://www.iec.ch/</li>
           
                <li>  Bureau of Indian Standards (BIS) – India’s Standardization Body – https://www.bis.gov.in/</li>
                <li> CERT-In Guidelines for Cybersecurity in Manufacturing – https://www.cert-in.org.in/</li>
                <li> India’s Data Protection Board (for ISO 27701 Compliance with PDPB) – https://www.meity.gov.in/</li>
                <li> Manufacturers must consult ISO-certified auditors or cybersecurity consultants for implementation and certification.</li></ul>
        
                `
            },
            {
                id: 8,
                title: " 	What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, compliance with cybersecurity and IT service management standards is critical for protecting data, securing industrial automation, and preventing cyber threats.  <br><br>
                Key Implications for Indian Manufacturing:
                <ul><li>  Cybersecurity for Smart Factories & Industry 4.0 – ISO 27001 & ISO 62443 protect IoT-enabled manufacturing from cyber threats.</li>
 
                <li>  Data Protection & GDPR/PDPB Compliance – ISO 27701 ensures compliance with data privacy regulations for customer and employee data.</li>
                <li> Industrial Automation & ICS Security – ISO 62443 safeguards SCADA, PLCs, and IIoT devices from ransomware and cyberattacks.</li>
                <li> Global Trade & Regulatory Compliance – ISO certification enhances credibility for manufacturers exporting to Europe, the US, and other global markets.</li>
                <li>  IT Resilience & Business Continuity – ISO 20000-1 ensures IT infrastructure reliability in manufacturing operations.</li>
                <li> By adopting ISO/IEC cybersecurity and IT management standards, Indian manufacturers can enhance security, ensure regulatory compliance, and strengthen global competitiveness.</li></ul>
               
                `
            },


        ],
        tab4: [

            { id: 1, title: " 	What are these standards?", description: "<ul><li> The below ISO standards focus on supply chain security, business continuity, and asset management to help manufacturers mitigate disruptions, manage risks, and optimize production resources. These standards ensure resilient supply chains, efficient asset utilization, and strong risk management practices.</li> <b> Overview of the ISO Standards:</b> <li> ISO 28000 – Supply Chain Security Risk Management System <ul><li> Establishes security protocols for logistics, transportation, and supplier risk management. </li></ul></li><li> ISO 22301 – Business Continuity Management System (BCMS) <ul><li> Defines strategies for resilience, disaster recovery, and crisis management in manufacturing.</li></ul></li><li> ISO 55001 – Asset Management System <ul><li> Focuses on efficient management of production equipment, factory assets, and maintenance planning.</li></ul></li></ul>These standards help manufacturers improve supply chain reliability, reduce financial risks, and ensure long-term operational stability." },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The International Organization for Standardization (ISO) is the global regulatory body responsible for developing these standards.</li><ul><li>ISO sets international benchmarks for supply chain risk management, business continuity, and asset optimization.</li><li>National bodies like the Bureau of Indian Standards (BIS) enforce these standards in India.</li><li>CERT-In (Indian Computer Emergency Response Team) references ISO 27001 & ISO 62443 for cybersecurity best practices.</li><li>The Data Protection Board of India (under the Digital Personal Data Protection Act, 2023) enforces data privacy compliance aligned with ISO 27701.</li><li>For Indian manufacturers handling customer data, industrial automation, and IT-OT integration, compliance with these standards is critical for cybersecurity and regulatory adherence.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "These ISO standards apply to manufacturers, logistics providers, and industrial asset managers responsible for:  <ul><li> Automotive, Aerospace & Defense Manufacturing – Industries with complex supply chains requiring high security and risk mitigation. </li><li> Pharmaceutical & Medical Device Manufacturing – Ensuring continuous production and compliance with regulatory requirements. </li><li> Electronics & Semiconductor Industry – Managing high-value assets and global component supply chains. </li><li> Food Processing & FMCG Sector – Ensuring supply chain security and asset management for perishable goods.</li><li> Infrastructure, Energy & Heavy Industries – Maintaining business continuity for large-scale manufacturing facilities. </li><li> E-commerce & Logistics Companies – Implementing secure supply chain practices to prevent disruptions. </li></ul> For Indian manufacturers operating in global markets, compliance with these standards strengthens supply chain integrity and resilience against disruptions." },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> ISO 28000 is required for companies managing high-risk supply chains, particularly in defense, pharmaceuticals, and international trade. <br> ISO 22301 is mandatory for critical infrastructure industries and recommended for manufacturing firms relying on complex supply networks. <br> ISO 55001 is essential for industries with capital-intensive assets, such as heavy machinery manufacturers and energy producers. <br> While not legally mandatory for all industries, these ISO standards are increasingly required for: <ul><li>Government contracts and tenders. </li><li>International trade compliance and supplier agreements.</li> <li> Risk mitigation in critical manufacturing sectors. </li></ul> For Indian exporters and industrial manufacturers, adopting these ISO standards enhances credibility, security, and business continuity." },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> ISO 28000 compliance assessments should be conducted annually, with continuous risk monitoring for critical supply chains. </li><li>ISO 22301 business continuity audits are required every three years, with annual testing of resilience plans.</li><li>ISO 55001 asset management audits are conducted annually, ensuring equipment efficiency and preventive maintenance.</li><li>Regular internal reviews and third-party assessments are recommended for industries with high supply chain risks.</li><li>For Indian manufacturers, these audits help ensure uninterrupted production, compliance with global standards, and risk-free supply chain operations.</li></ul>" },
            { id: 6, title: "  	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> Each ISO standard defines specific requirements for managing supply chain security, business continuity, and industrial assets. <br><ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>ISO 28000 (Supply Chain Security Management) </span>
    </li></ul>Threat identification, risk assessment, and supplier vetting procedures.  
    
    <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>ISO 22301 (Business Continuity Management System - BCMS) </span>
    </li></ul>
     Crisis management, emergency preparedness, and disaster recovery plans.  

     <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>ISO 55001 (Asset Management System)</span>
    </li></ul>
    Workplace safety measures, employee health programs, and risk assessments for hazardous environments. 
 
     <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>ISO/IEC 62443 (Industrial Control System Cybersecurity - ICS)  </span>
    </li></ul>
    Security architecture for SCADA, PLCs, industrial IoT (IIoT), and smart manufacturing devices.  
    
     <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span> ISO/IEC 20000-1 (IT Service Management - ITSM </span>
    </li></ul>
     For Indian manufacturers implementing Industry 4.0 and digital transformation, compliance with these ISO standards enhances cybersecurity, data privacy, and operational efficiency.` },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official ISO standards and certification guidelines can be accessed at: <br><br>
              📌 Official Source:
                <ul><li>ISO Official Website – https://www.iso.org/</li>
 
                <li> Bureau of Indian Standards (BIS) – India’s Standardization Body – https://www.bis.gov.in/</li>
           
                <li> Indian Ministry of Commerce – Trade & Supply Chain Regulations – https://commerce.gov.in/</li>
                <li> CERT-In & NCIIPC Guidelines for Business Continuity & Cybersecurity – https://www.cert-in.org.in/</li>
                <li>India’s Data Protection Board (for ISO 27701 Compliance with PDPB) – https://www.meity.gov.in/</li>
                <li> ISO Certification Bodies (For Audit & Compliance) – Available via accredited organizations like IAF (International Accreditation Forum).</li>
                <li> Manufacturers seeking ISO certification should engage with certified auditors or consultants for implementation and compliance validation.</li></ul>
        
                `
            },
            {
                id: 8,
                title: " 	What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, compliance with supply chain security, business continuity, and asset management standards is crucial for long-term stability, risk management, and international trade competitiveness.  <br><br>
        Key Implications for Indian Manufacturing:
        <ul><li>  Enhancing Supply Chain Resilience – ISO 28000 ensures Indian manufacturers protect supply chains from cyber threats, trade restrictions, and logistics disruptions.</li>
            <li>  Ensuring Business Continuity During Disruptions – ISO 22301 helps companies manage production risks caused by pandemics, geopolitical issues, or cyberattacks.</li>
            <li> Optimizing Asset Utilization & Reducing Downtime – ISO 55001 ensures industrial equipment operates efficiently, reducing maintenance costs and maximizing productivity.</li>
           <li> Strengthening Global Trade Compliance – Companies exporting to Europe, the U.S., and other regions benefit from ISO compliance by meeting international buyer expectations.</li>
           <li>  Risk Mitigation for Critical Industries – Defense, pharma, energy, and electronics manufacturers must adopt these standards to prevent operational failures and financial losses.</li>
           <li> By adopting these ISO standards, Indian manufacturers can improve supply chain efficiency, enhance security, and ensure long-term sustainability in global markets</li></ul>
               
                `
            },


        ],
      

    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div style={{ marginTop: '100px' }}>

            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}>(ISO & PCI)   </span>Standards FAQ's
            </h1>
            <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }} className="aeroducoment-data">
                {/* Tab Navigation */}
                <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="manf-nav-data-tab">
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
                        PCI Standards (Payment Security Compliance in Manufacturing)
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
                       Quality Management & Product Safety Standards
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
                     Cybersecurity & IT Systems in Manufacturing Standards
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
                     Supply Chain & Risk Management Standards
                    </button>
                   
                </div>

                {/* Tab Content */}
                <div
                    style={{
                        ...styles.card,
                        ...(window.innerWidth <= 768 ? styles.mobileCard : {}),
                        // height: toggle ? "auto" : "550px", 
                        // maxHeight: toggle ? "1100px" : "450px", 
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
                              flexWrap: "wrap"
                            //   flex: "1 1 calc(50% - 10px)",
                            //   marginTop:
                            //       window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                            //       (((toggle === 1 || toggle === 2) && (id === 1 || id === 2))
                            //           )
                            //           ? "100px"
                            //           : "0",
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

export default Documentmanufactsecnodtabs;
