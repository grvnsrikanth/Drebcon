import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';  // Import the CSS file

const DocumentBfsitabone = () => {
    // const [activeTab, setActiveTab] = useState("tab1");

    const handleTabClick = (tab) => setActiveTab(tab);

    const navigate = useNavigate(); // Initialize navigate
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

            { id: 1, title: "What is this regulation?", description: "<ul><li> The RBI Mandatory Annual Audit Regulation is a regulatory framework established by the Reserve Bank of India (RBI) to ensure the financial integrity, security, and compliance of various Banking, Financial Services, and Insurance (BFSI) entities.  This regulation mandates annual audits for entities such as banks, non-banking financial companies (NBFCs), payment aggregators (PA), payment gateways (PG), cooperative banks, and other financial institutions. The audits cover critical areas, including:</li> <ul><li>	RBI Payment and Settlement Systems Audit </li><li> 	RBI Data Localization Audit (SAR) </li><li>RBI Cooperative Bank IS Audit </li><li>	RBI PA & PG Audit</li><li>RBI Cybersecurity Guidelines Compliance for NBFCs and Banks</li></ul></ul> These audits are designed to fortify cybersecurity measures, ensure regulatory compliance, protect consumer data, and mitigate financial risks in the BFSI ecosystem. Organizations must adhere to these audit requirements to maintain operational resilience and regulatory compliance under RBI guidelines." },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The regulatory body for this regulation is the Reserve Bank of India (RBI), which oversees and enforces compliance with financial security, data protection, and cybersecurity requirements for banks, NBFCs, payment aggregators, cooperative banks, and other financial institutions under its regulatory purview </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "  This regulation applies to entities operating within the Banking, Financial Services, and Insurance (BFSI) sector that fall under the Reserve Bank of India's (RBI) regulatory framework. Specifically, it applies to:<ul><li>Banks (Public, Private, and Cooperative Banks) </li><li>Non-Banking Financial Companies (NBFCs)</li><li>Payment Aggregators (PAs) & Payment Gateways (PGs)</li><li>Regional Rural Banks (RRBs) & Cooperative Banks</li><li>Financial Institutions Integrated with RBI’s Payment and Settlement</li><li> Any Entity Engaged in Digital Payments or Financial Transactions Under RBI Oversight</li></ul>These organizations must undergo mandatory annual audits to ensure compliance with RBI’s cybersecurity, data protection, and financial integrity requirements" },
            {
                id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <span style=" display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>Yes, compliance is mandatory for all entities regulated by the Reserve Bank of India (RBI).</span>
    </li>
</ul>
    <ul><li> Failure to comply with the RBI's mandatory annual audits and cybersecurity regulations can result in:  </li><li>Regulatory Penalties & Fines – Non-compliant entities may face financial penalties imposed by RBI.</li><li>Operational Restrictions – RBI may impose restrictions on business operations, such as suspending payment services or revoking licenses.</li><li>Legal Consequences – Entities could face legal action or reputational damage due to security breaches or financial misconduct.</li><li>Increased Regulatory Scrutiny – Non-compliant organizations may be subject to more frequent audits and investigations.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>  Annually – All RBI-regulated entities must undergo a mandatory audit every year to assess compliance with RBI’s guidelines. </li><li>Periodic Reviews & Inspections – In addition to annual audits, RBI may conduct surprise inspections or special audits based on risk assessments or compliance history.</li><li>Continuous Compliance Monitoring – Organizations must maintain ongoing security controls, as RBI expects a real-time adherence to cybersecurity and financial regulations.</li></ul>" },
            {
                id: 6, title: "What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Key Requirements of RBI Payment and Settlement Systems Audit <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>Governance & Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Compliance with the Payment and Settlement Systems Act, 2007</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>RBI-mandated license or authorization for operating payment systems</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Adherence to data localization norms (ensuring payment data is stored within India)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Board-approved cybersecurity and risk management policies</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>Information Security & Cyber Resilience</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of ISO 27001-compliant Information Security Management System (ISMS)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Periodic Vulnerability Assessment & Penetration Testing (VAPT)</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">3️⃣</span>
        <span><b>Transaction Security & Fraud Prevention</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>End-to-end encryption for payment transactions</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Real-time fraud risk monitoring and detection systems</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of secure coding practices & periodic application security testing</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">4️⃣</span>
        <span><b>Business Continuity & Disaster Recovery (BCP & DRP)</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Robust business continuity plans to handle cyber incidents</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Periodic disaster recovery drills and testing</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>24x7 availability of critical payment infrastructure</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">5️⃣</span>
        <span><b>Customer Protection & Data Privacy</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Secure handling of customer payment data</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of user grievance redressal mechanisms</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Compliance with Data Protection and Privacy Guidelines</span>
    </li>
</ul>
<b> Entities Covered Under RBI PSS Audit </b><ol><li> Payment System Operators (PSOs):</li><ul><li> 	Entities licensed by the RBI to operate payment systems under the Payment and Settlement Systems Act, 2007.</li><li>Includes Card Networks (Visa, Mastercard, RuPay), UPI Platforms, IMPS Operators, and Mobile Wallets.</li></ul><li> Payment Aggregators (PAs) & Payment Gateways (PGs):</li><ul><li>	Entities facilitating digital payments for e-commerce and merchant transactions.</li><li>Includes Razorpay, PayU, CCAvenue, BillDesk, etc.</li><li>Must comply with RBI Guidelines on Regulation of Payment Aggregators & Payment Gateways (March 2020). </li></ul><li> Banks & Financial Institutions Operating Payment Systems:</li><ul><li>Scheduled Commercial Banks, Small Finance Banks, NBFCs, and Cooperative Banks providing NEFT, RTGS, IMPS, UPI, and card processing services.</li><li>Subject to RBI’s IT Framework for Banks & Cybersecurity Directions (2016, 2018, 2021 updates).</li></ul></ol> ` },

            {
                id: 7, title: "  	What are the key requirements of RBI Cooperative Bank IS Audit?", description: `RBI Cooperative Bank Information Security (IS) Audit – Key Requirements & Compliance  
                 <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>Governance & Regulatory Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Compliance with the Payment and Settlement Systems Act, 2007</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Compliance with Basel III cybersecurity norms for risk management</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Establishment of an Information Security Governance framework, including:</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Designated Chief Information Security Officer (CISO)</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>IT Infrastructure & Cyber Resilience</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of fraud detection and monitoring systems to protect payment data.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">3️⃣</span>
        <span><b>Core Banking & Payment Systems Security</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Annual System Audit Report (SAR) conducted by a CERT-In empaneled auditor.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Periodic Vulnerability Assessment & Penetration Testing (VAPT) for IT infrastructure.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of disaster recovery (DR) and business continuity (BCP) plans.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">4️⃣</span>
        <span><b>Risk Management & Incident Response</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Strict vendor and third-party compliance (including cloud service providers) to meet data localization norms.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Any foreign processing of payment data must be pre-approved by RBI, and such data must be deleted once processing is complete.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span><b>Consequences of Non-Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">⚠️</span>
        <span>Regulatory penalties imposed by RBI.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">⚠️</span>
        <span>Operational restrictions on banking services.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">⚠️</span>
        <span>Revocation or suspension of Cooperative Bank licenses.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">⚠️</span>
        <span>Increased regulatory scrutiny and mandatory corrective actions.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span><b>The RBI Information Security (IS) Audit for Cooperative Banks applies to:</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>Urban Cooperative Banks (UCBs)</b> – All scheduled and non-scheduled Urban Cooperative Banks under RBI regulation.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>District Central Cooperative Banks (DCCBs)</b> – Banks operating at the district level under state cooperative banking structures.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">3️⃣</span>
        <span><b>State Cooperative Banks (StCBs)</b> – Apex cooperative banks that regulate and oversee DCCBs within a state.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">4️⃣</span>
        <span><b>Multi-State Cooperative Banks</b> – Cooperative banks operating across multiple states under Multi-State Cooperative Societies Act.</span>
    </li>
</ul>. `},
            {
                id: 8, title: " 	What are the key requirements of RBI PA & PG Audit?", description: `RBI Payment Aggregators (PA) & Payment Gateways (PG) Audit – Key Requirements & Compliance 
            <br><br> The RBI PA & PG Audit is a mandatory compliance audit for Payment Aggregators (PAs) and Payment Gateways (PGs) operating in India. This audit ensures that all regulated entities handling digital transactions comply with RBI’s Guidelines on Regulation of Payment Aggregators and Payment Gateways, issued under the Payment and Settlement Systems Act, 2007. <br> The audit primarily assesses cybersecurity, risk management, transaction security, customer data protection, and regulatory adherence to strengthen the digital payments ecosystem in India. <br><br> Key Requirements of the RBI PA & PG Audit 
            <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>Governance & Regulatory Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Mandatory RBI license/approval for all PAs & PGs handling digital transactions.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Adherence to RBI’s Payment Aggregator and Gateway Guidelines (March 2020).</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Full compliance with Payment and Settlement Systems Act, 2007.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>Information Security & Cyber Resilience</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of ISO 27001-compliant Information Security Management System (ISMS).</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Regular Vulnerability Assessment & Penetration Testing (VAPT) of IT infrastructure.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Multi-layered cybersecurity controls to prevent fraud and data breaches.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Dedicated Security Operations Center (SOC) for real-time transaction monitoring.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">3️⃣</span>
        <span><b>Data Localization & Storage Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>All payment transaction data must be stored only in India, as per RBI’s Data Localization Mandate.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Any cross-border processing of data must be pre-approved by RBI, with deletion post-processing.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Strict access controls to prevent unauthorized data exposure.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">4️⃣</span>
        <span><b>Transaction Security & Fraud Prevention</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implementation of Secure Payment Processing Mechanisms, including:</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>End-to-end encryption (E2EE) & tokenization.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Strong authentication controls (Multi-Factor Authentication - MFA).</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>AI-based fraud detection systems for real-time anomaly detection.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Compliance with PCI-DSS (Payment Card Industry Data Security Standard) for secure handling of card data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span>Real-time risk monitoring for detecting fraudulent transactions.</span>
    </li>
</ul>`},
            {
                id: 9,
                title: "Where can I find the official regulation?",
                description: `<ul><li>Payment and settlement Audit https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=420</li>
             <li> RBI Data Localization Audit (SAR)
https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11244&Mode=0 
</li>
             <li>   RBI Cooperative Bank IS Audit
https://www.rbi.org.in/commonman/english/scripts/Notification.aspx?Id=1402#R13 
 </li>
             <li>RBI PA & PG Audit https://rbi.org.in/Scripts/NotificationUser.aspx?Id=11822&Mode=0 </li>
               
                `
            },


        ],
        tab2: [

            { id: 1, title: "What is IRDA – ISNP Security Audit?", description: "<ul><li>  The Insurance Self Network Platform (ISNP) Security Audit is a mandatory regulatory audit established by the Insurance Regulatory and Development Authority of India (IRDAI) to ensure that all insurance companies, aggregators, and intermediaries selling insurance products through digital platforms comply with stringent cybersecurity, data protection, and regulatory requirements.</li><li>This audit is essential to safeguard policyholder data, prevent fraud, and enhance the security of online insurance transactions. It ensures that all entities operating under the ISNP framework have robust security controls, risk management mechanisms, and regulatory compliance measures in place.</li></ul>" },
            { id: 2, title: "What is IRDAI Cyber security Audit?", description: "<ul><li>The IRDAI Cybersecurity Audit is a mandatory regulatory compliance framework established by the Insurance Regulatory and Development Authority of India (IRDAI) to ensure that all insurance companies, intermediaries, and digital insurance platforms implement robust cybersecurity controls to safeguard policyholder data, financial transactions, and IT infrastructure. </li><li>This regulation is designed to mitigate cybersecurity threats, prevent data breaches, and enhance the resilience of the insurance sector against evolving cyber risks. The audit ensures compliance with IRDAI’s Information & Cyber Security Guidelines, which mandate the adoption of secure IT infrastructure, data protection policies, risk management frameworks, and regulatory compliance measures across all insurance service providers.</li></ul>" },
            { id: 3, title: "Who is the regulatory body?", description: "<ul><li>The Securities and Exchange Board of India (SEBI).</li></ul>" },
            {
                id: 4, title: "	Who Does the IRDAI Cybersecurity Audit & ISNP Security Audit Apply To?", description: `   <br>The IRDAI Cybersecurity Audit and Insurance Self Network Platform (ISNP) Security Audit apply to all entities operating within the insurance sector that handle sensitive policyholder data, financial transactions, and digital insurance services.<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>IRDAI Cybersecurity Audit – Applicable Entities</b></span>
    </li>
    <li style="margin-left: 32px;">This audit applies to all insurance sector participants regulated by the Insurance Regulatory and Development Authority of India (IRDAI), including:</li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Insurance Companies</b> – Life, General, Health, and Reinsurance companies.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Insurance Intermediaries</b> – Brokers, Third-Party Administrators (TPAs), Corporate Agents, and Web Aggregators.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Insurance Repositories</b> – Entities managing e-insurance accounts.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Digital Insurance Service Providers</b> – Fintech companies and insurtech platforms handling insurance transactions.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Any Entity Handling Sensitive Insurance Data</b> – Organizations using IT systems to store, process, or transmit policyholder information.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 20px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>ISNP Security Audit – Applicable Entities</b></span>
    </li>
    <li style="margin-left: 32px;">The Insurance Self Network Platform (ISNP) Security Audit applies to:</li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Insurance Companies</b> – Those selling insurance products directly through digital platforms.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Insurance Aggregators</b> – Online marketplaces offering insurance products from multiple insurers.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Intermediaries with ISNP Registration</b> – Brokers, corporate agents, and web aggregators using digital platforms to sell insurance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 32px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Any Organization Approved by IRDAI to Operate an ISNP</b></span>
    </li>
</ul>
 ` },
            {
                id: 5, title: "Is compliance mandatory?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'> </span> Yes, Regulatory Action for Non-Compliance – IRDAI can impose fines, restrictions, or revoke licenses. 
               <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">⚠️</span>
        <span><b>Customer Data Protection</b> – Ensures the security and privacy of policyholder information.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 8px;">
        <span style="font-size: 18px;">⚠️</span>
        <span><b>Fraud Prevention & Cyber Risk Mitigation</b> – Strengthens the resilience of insurance entities against cyber threats.</span>
    </li>
</ul>
Both audits are mandatory for digital insurance service providers to maintain data security, financial integrity, and customer trust in India’s insurance ecosystem.` },
            {
                id: 6, title: "How often is an audit required?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Both the IRDAI Cybersecurity Audit and ISNP Security Audit are mandatory annual audits conducted to ensure compliance with IRDAI’s cybersecurity, data protection, and regulatory guidelines
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>IRDAI Cybersecurity Audit – Frequency & Requirements</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Annual Audit</b> – All regulated insurance entities must conduct a cybersecurity audit at least once a year.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Periodic Security Reviews</b> – In addition to the annual audit, IRDAI may require periodic cybersecurity assessments based on risk levels.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Regulatory Inspections</b> – IRDAI can conduct surprise inspections or additional audits in case of security breaches, non-compliance, or cyber incidents.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Post-Incident Audits</b> – If an insurance entity experiences a data breach or cybersecurity incident, an immediate forensic audit is required to assess impact and ensure compliance.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>ISNP Security Audit – Frequency & Requirements</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Annual Compliance Audit</b> – All Insurance Self Network Platform (ISNP) operators must undergo a security audit every year to maintain their ISNP approval.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Third-Party Security Assessments</b> – Must be conducted by CERT-In empaneled security auditors.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Continuous Monitoring & Compliance Reporting</b> – ISNPs must submit audit reports and security compliance status to IRDAI periodically.</span>
    </li>
</ul>
` },
            {
                id: 7, title: "What are Key Requirements of ISNP Security Audit?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">1️⃣</span>
        <span><b>ISNP Governance & Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Approval from IRDAI</b> to operate an ISNP before offering insurance digitally.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Annual Security Audit</b> conducted by a CERT-In empaneled auditor.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Cyber Risk & Business Continuity Plan</b> for secure digital insurance operations.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Compliance Reporting</b> to IRDAI with audit findings and corrective actions.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">2️⃣</span>
        <span><b>Digital Insurance Platform Security</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Robust IT Infrastructure Security</b> to protect online insurance transactions.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Web Application & API Security Measures</b> for secure integration with third-party platforms.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Data Encryption & Secure Payment Processing</b> for policy purchases.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Access Control Policies</b> to prevent unauthorized data access.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">3️⃣</span>
        <span><b>Third-Party & Cloud Security Compliance</b></span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Secure Third-Party Integrations</b> for fintech, payment gateways, and cloud services.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Compliance with Cloud Security Frameworks</b> for ISNPs using cloud-based infrastructure.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px; margin-left: 25px;">
        <span>✅</span>
        <span><b>Regular Security Patch Updates</b> to mitigate vulnerabilities.</span>
    </li>
</ul>
` },

            {
                id: 8,
                title: " 	Where can I find the official regulation?",
                description: `<ul><li> https://irdai.gov.in/web/guest/insurance-self-network-platform-isnp- </li>
      <li> https://irdai.gov.in/document-detail?documentId=3314780 </li>

             `
            },


        ],
        tab3: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> NABARD's cybersecurity framework provides structured guidelines for RRBs and Rural Cooperative Banks to: </li><ul><li>	Identify and assess cybersecurity risks.</li><li>Develop and implement a board-approved cybersecurity policy.</li><li>Establish controls for network management, secure configurations, and user access.</li><li>Implement incident response and management protocols.</li></ul></ul> The framework adopts a graded approach, tailoring controls based on the digital sophistication and services offered by the banks. This ensures that cybersecurity measures are commensurate with the institution's risk profile and operational complexity." },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The regulatory body overseeing this framework is the National Bank for Agriculture and Rural Development (NABARD). NABARD is responsible for policy formulation, supervision, and providing directives to RRBs and Rural Cooperative Banks to ensure compliance with the established cybersecurity guidelines.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " This cybersecurity framework applies specifically to:<ul><li>Regional Rural Banks (RRBs): Banks operating at the regional level to cater to the financial needs of rural areas. </li><li>Rural Cooperative Banks: Cooperative banks functioning in rural sectors to support agricultural and allied activities.</li></ul>Additionally, third-party service providers, such as ATM Switch Application Service Providers (ASPs), offering services to these banks are also required to adhere to the specified cybersecurity controls." },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'> </span> Yes,  compliance with NABARD's cybersecurity framework is mandatory for the aforementioned institutions. Non-compliance can lead to: <ul><li>Regulatory actions by NABARD.</li><li>Increased vulnerability to cyber threats.</li><li>Potential financial and reputational losses.</li></ul> Therefore, it is imperative for these banks and their service providers to implement the prescribed controls diligently." },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> The frequency of audits is determined by the bank's level of digital engagement:  </li><ul><li>	Annual Audits: All RRBs and Rural Cooperative Banks are required to conduct comprehensive security audits at least once a year.</li><li>Additional Audits: Banks offering advanced digital services, such as internet or mobile banking, may be subjected to more frequent audits to ensure ongoing compliance with enhanced security controls.</li><li> These audits should be performed by qualified and competent professionals to ensure an unbiased assessment of the bank's cybersecurity posture.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> NABARD's cybersecurity framework outlines several key requirements, including: </li><ul><li>Inventory Management of IT Assets: Maintain an up-to-date inventory of all IT assets to manage and secure them effectively.</li><li>Board-Approved Cybersecurity Policy: Develop and implement a cybersecurity policy that is distinct from the IT policy and approved by the board.</li><li>	Network Management and Security: Implement controls to secure the network infrastructure against unauthorized access and threats. </li><li>	User Access Control/Management: Establish procedures to manage user access rights, ensuring that only authorized personnel have access to critical systems. </li><li>	Application Security Lifecycle (ASLC): Integrate security measures throughout the application development lifecycle to mitigate vulnerabilities.</li><li>Patch, Vulnerability, and Change Management: Regularly update systems with security patches, manage vulnerabilities proactively, and control changes to the IT environment.</li><li>Incident Response and Management: Develop and implement an incident response plan to effectively manage and mitigate the impact of security incidents.</li><li>Advanced Real-Time Threat Defense: Deploy advanced security solutions to detect and respond to threats in real-time.</li></ul>These requirements are designed to create a robust cybersecurity environment within the banks, ensuring resilience against evolving cyber threats. " },

            {
                id: 7,
                title: " 	Where can I find the official regulation?",
                description: `The official regulations and detailed guidelines can be found on NABARD's official website. Key documents include:
           <ul><li>	Circular No. 50/DoS-6/2018: This circular provides comprehensive guidelines on the cybersecurity framework for RRBs and Rural Cooperative Banks. nabard.org</li>
 
            <li>Circular No. 307/DoS-25/2024: This circular offers updates and additional directives related to cybersecurity measures. nabard.org</li></ul>
 
             `
            },


        ],
        tab4: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The SEBI Cybersecurity & Resilience Audit is a mandatory regulatory audit introduced by the Securities and Exchange Board of India (SEBI) to ensure that stock exchanges, depositories, brokers, mutual funds, and other market intermediaries comply with stringent cybersecurity and information security guidelines. This audit is designed to enhance the resilience of the financial market’s digital infrastructure, safeguard sensitive financial and investor data, and mitigate cyber threats.</li><li>It assesses key areas such as network security, user access controls, incident response, data protection, threat monitoring, and risk management to ensure entities adopt a proactive approach toward cybersecurity. Organizations must implement best practices, including secure configurations, vulnerability assessments, and business continuity plans, to address emerging cyber risks. </li><li> Through periodic audits, SEBI verifies compliance, evaluates security posture, and identifies vulnerabilities. Non-compliance may lead to penalties, reputational damage, or operational restrictions, reinforcing SEBI’s focus on ensuring a secure, resilient, and trustworthy financial ecosystem for all stakeholders</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Securities and Exchange Board of India (SEBI).</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " The SEBI Cybersecurity & Resilience Audit applies to all entities regulated by SEBI that handle sensitive financial data and facilitate transactions in the Indian capital markets. These include: <ul><li>Stock Exchanges – Such as NSE, BSE, and MSEI, which manage trading platforms.</li><li>Depositories – Like NSDL and CDSL, responsible for maintaining securities in electronic form.</li><li>Clearing Corporations – Entities ensuring the settlement of trades.</li><li>Stockbrokers and Trading Members – Firms offering brokerage and trading services. </li><li>Mutual Funds and Asset Management Companies (AMCs) – Handling investor funds and digital transactions. </li><li>Registrars and Transfer Agents (RTAs) – Managing investor records for mutual funds and listed companies. </li><li>Investment Advisers and Research Analysts – Providing financial and investment guidance.</li><li>Alternative Investment Funds (AIFs) and Portfolio Managers – Handling high-value investor portfolios.,/li></ul>These entities must conduct periodic cybersecurity audits, implement risk mitigation measures, and comply with SEBI’s cybersecurity framework to prevent cyber threats, protect investor data, and ensure market integrity. Failure to comply can result in penalties, operational restrictions, or enforcement actions by SEBI." },
            { id: 4, title: "Is compliance mandatory?", description: "<ul><li> Yes, SEBI Cybersecurity & Resilience Audit compliance is mandatory for all SEBI-regulated entities, including stock exchanges, depositories, brokers, mutual funds, clearing corporations, and other market intermediaries. These entities must adhere to SEBI’s Cybersecurity & Cyber Resilience Framework, which mandates:</li><li>Annual Cybersecurity Audits by CERT-IN empaneled auditors. Periodic Compliance Reporting to SEBI, including audit findings and remediation actions.</li><li>Implementation of Security Measures, such as network security, encryption, multi-factor authentication (MFA), and incident response mechanisms.</li><li>Continuous Monitoring & Threat Mitigation to proactively address cybersecurity risks.</li></ul>Non-compliance can lead to regulatory penalties, restrictions on operations, reputational damage, and increased scrutiny from SEBI. To avoid financial and legal risks, regulated entities must ensure strict compliance with SEBI’s cybersecurity guidelines" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> The SEBI Cybersecurity & Resilience Audit is mandatory on an annual basis for all regulated entities, including stock exchanges, depositories, brokers, mutual funds, and other market intermediaries.</li><ul><li>Annual Audit: SEBI requires entities to undergo a cybersecurity audit every year, conducted by a CERT-IN empaneled auditor. </li><li> Half-Yearly Reports: Some entities, especially stock exchanges and depositories, must submit compliance reports every six months to SEBI. </li><li> Regular Vulnerability Assessments: Entities must perform regular security testing, including penetration testing and risk assessments, to identify and mitigate cybersecurity threats.</li><li> Incident Reporting: Any cybersecurity breach or major security incident must be reported immediately to SEBI, CERT-IN, and relevant authorities.</li><li>Failure to comply with audit timelines may result in regulatory penalties, increased scrutiny, and restrictions on operations.</li></ul></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> SEBI’s Cybersecurity & Cyber Resilience Framework outlines several key requirements for regulated entities to safeguard financial data, mitigate cyber threats, and ensure market integrity. The primary requirements include: <br><br><b> 1. Governance & Risk Management </b><ul><li>Appoint a Chief Information Security Officer (CISO) responsible for cybersecurity oversight.</li><li>Establish a Cybersecurity & Resilience Policy, approved by the Board or senior management.</li><li>Conduct annual cybersecurity audits by CERT-IN empaneled auditors. </li></ul><b> 2. Access Control & Data Protection</b> <ul><li>Implement Multi-Factor Authentication (MFA) for access to critical systems. </li><li>Enforce role-based access control (RBAC) with least privilege access principles.</li></ul><b> 3. Network & Infrastructure Security </b><ul><li>Regularly conduct Vulnerability Assessments & Penetration Testing (VAPT). </li><li>Ensure firewall, intrusion detection, and prevention systems (IDS/IPS) are in place. </li></ul><b> 4. Incident Detection & Response </b><ul><li>Implement Security Information & Event Management (SIEM) systems for continuous monitoring. </li><li>	Maintain an Incident Response Plan (IRP) for handling cyber incidents. </li><li>Report cybersecurity breaches to SEBI, CERT-IN, and relevant authorities immediately.</li></ul><b> 5. Third-Party & Cloud Security</b> <ul><li>Ensure third-party service providers (including cloud services) comply with SEBI’s cybersecurity guidelines. </li><li>Conduct periodic third-party risk assessments to identify vulnerabilities.</li></ul><b>6. Cyber Resilience & Business Continuity</b> <ul><li>Implement a Business Continuity Plan (BCP) & Disaster Recovery (DR) strategy. </li><li>	Conduct cyber crisis management drills to test incident response capabilities. </li><li>Ensure data backup policies are in place with regular testing.</li></ul><b> 7. Periodic Reporting & Compliance </b><ul><li>Submit a cybersecurity compliance report to SEBI annually. </li><li>Certain entities (such as stock exchanges & depositories) must provide half-yearly status reports.</li><li>Maintain audit logs and records for at least two years for regulatory review.</li></ul><b> Consequences of Non-Compliance</b> <br><br> Failure to comply with SEBI’s Cybersecurity & Resilience Framework may result in: <br> Regulatory penalties " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `You can find the official regulations pertaining to SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) in the following circulars:<br><br>
            1.	Cybersecurity and Cyber Resilience Framework (CSCRF) for SEBI Regulated Entities (REs) – Issued on August 20, 2024, this circular outlines the comprehensive framework for cybersecurity and resilience applicable to SEBI-regulated entities.  sebi.gov.in<br><br>
            2.	Clarifications to Cybersecurity and Cyber Resilience Framework (CSCRF) for SEBI Regulated Entities (REs) – Issued on December 31, 2024, this circular provides clarifications and additional guidance on the implementation of the CSCRF.  sebi.gov.in <br><br>
             These documents are available on SEBI's official website and provide detailed information on the cybersecurity and resilience requirements for regulated entities
               
                `
            },


        ],
        tab5: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The SWIFT Customer Security Controls Framework (CSCF) is a cybersecurity compliance framework designed to strengthen the security of financial institutions that use the SWIFT network for international banking and financial transactions.</li><li> <b>CSCF is part of the broader SWIFT Customer Security Programme (CSP) and aims to:</b></li><ul><li>Prevent unauthorized access and financial fraud.</li><li>Ensure secure transactions across the SWIFT network.</li><li>Protect institutions from cyberattacks and data breaches.</li></ul><li> SWIFT CSCF consists of mandatory and advisory security controls that all financial entities must follow to secure their SWIFT environments, applications, and infrastructure.</li></ul>" },

            {
                id: 2, title: "Who is the regulatory body?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The Society for Worldwide Interbank Financial Telecommunication (SWIFT) is the regulatory body responsible for CSCF compliance and security governance.  <br><span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 7px;margin-left:0px;'>*</span> Although SWIFT is not a financial regulator, it mandates compliance with CSCF as a requirement for all its member institutions. In addition, financial regulatory bodies such as central banks and financial supervisory authorities in various countries often enforce SWIFT compliance as part of their national security requirements. Failure to comply with SWIFT CSCF may lead to: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 30px;">
        <span>✅</span>
        <span>Restrictions on SWIFT network access</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px;">
        <span>✅</span>
        <span>Regulatory scrutiny from financial authorities</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 30px;">
        <span>✅</span>
        <span>Loss of banking partnerships & reputational damage</span>
    </li>
</ul>
 ` },
            { id: 3, title: "Who does this apply to?", description: "<ul><li> The SWIFT CSCF compliance applies to all organizations using the SWIFT network for financial transactions. This includes:Automotive OEMs & Tier-1 Suppliers – Companies manufacturing connected vehicles, infotainment systems, telematics, and ADAS.</li><ul><li>Banks & Financial Institutions (Public & Private)</li><li>Stock Exchanges & Clearing Houses</li><li>Payment Service Providers (PSPs)</li><li>Securities & Investment Firms. </li><li>Central Banks & Monetary Authorities </li><li>Corporate Entities using SWIFT for International Transactions</li></ul> <li> Each institution must implement security controls according to its SWIFT architecture type, which varies based on its operational setup.</li></ul>" },
            {
                id: 4, title: "Is compliance mandatory?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> 
              <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">✅</span>
        <span><b>Yes, SWIFT CSCF compliance is mandatory</b> for all SWIFT users. Organizations must:</span>
    </li>
    <br>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">✅</span>
        <span>Submit an annual attestation of compliance with SWIFT CSCF controls.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">✅</span>
        <span>Undergo independent security audits by a SWIFT-recognized cybersecurity firm.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">✅</span>
        <span>Implement all mandatory security controls to protect their SWIFT environment.</span>
    </li>
</ul>
 
                 <b>Consequences of Non-Compliance</b> <br><br> Non-compliance with SWIFT CSCF can result in:  
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start;">
        <span style="font-size: 18px;">🚨</span>
        <span>Disconnection from the SWIFT network (affecting financial operations).</span>
    </li>

    <li style="display: flex; align-items: flex-start;">
        <span style="font-size: 18px;">🚨</span>
        <span>Regulatory fines & penalties from national financial regulators.</span>
    </li>
    
    <li style="display: flex; align-items: flex-start;">
        <span style="font-size: 18px;">🚨</span>
        <span>Reputational loss and weakened trust from banking partners.</span>
    </li>
</ul>
 To avoid these risks, institutions must ensure full implementation of mandatory controls and address any gaps identified during security audits.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li><b> Annual Compliance Attestation: All SWIFT users must attest to their compliance annually, typically by December 31st of each year.</b></li><ul><li>Independent External Assessment: Since 2021, organizations are required to undergo an independent cybersecurity audit every two years by a SWIFT-approved third-party auditor. </li><li> Ongoing Internal Security Reviews: Institutions must perform continuous monitoring, penetration testing, and vulnerability assessments to maintain compliance.</li><li>Best Practice: Many financial institutions perform security assessments more frequently (quarterly or semi-annually) to ensure compliance readiness and cybersecurity resilience.</li></ul></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span>Key Requirements of SWIFT CSCF Assessment Audit Compliance <br> <br><b> SWIFT’s Customer Security Controls Framework (CSCF) is based on three core principles:</b> <br><br> 1.	Secure Your Environment <br> 2.	Know and Limit Access<br> 3.	Detect and Respond <br><br> These principles are implemented through 31 security controls, divided into mandatory (M) and advisory (A) controls. <br><br> <b>1.	Secure Your Environment</b><ul><li> Strong Password & Authentication Policies (M)</li><li>Enforce multi-factor authentication (MFA) for SWIFT systems.</li><li>Use strong passwords & cryptographic key management.</li><li>Network Segmentation (M) </li><li>Isolate SWIFT infrastructure from general IT networks to prevent lateral movement in case of a cyberattack. </li><li>System Hardening & Patching (M) </li><li>Disable unnecessary services and software on SWIFT systems.</li><li>Apply timely security patches to operating systems, applications, and firmware. </li><li>Secure Virtual Machines (A) </li><li>If virtualized environments are used, they must be secured and configured according to industry best practices.</li></ul><b>2.	Know and Limit Access</b> <ul><li>Privileged Access Management (PAM) (M)</li><li>Enforce least privilege access and role-based access control (RBAC).</li><li>Regularly review user access rights and remove unnecessary privileges.</li><li>Secure Operator Session Controls (M)</li><li>Ensure automatic session timeouts and inactivity locks for SWIFT sessions.</li><li>Enforce Physical Security Controls (M)</li><li>Restrict physical access to SWIFT servers and critical systems using security badges, biometric access, or locked cabinets. </li><li>Third-Party & Vendor Risk Management (M) </li><li>Ensure third-party providers accessing SWIFT systems comply with security standards.</li><li>Conduct periodic third-party risk assessments.</li></ul><b> 3.	Detect and Respond </b><ul><li>Security Logging & Monitoring (M)</li><li>Maintain detailed logs of all SWIFT transactions, security events, and user activities.</li><li>Implement SIEM (Security Information & Event Management) solutions for continuous monitoring.</li><li>Anomaly Detection & Threat Intelligence (M)</li><li>Implement real-time monitoring to detect unauthorized transactions or suspicious activity.</li><li>Use threat intelligence feeds for proactive threat mitigation. </li><li>Incident Response & Forensic Capabilities (M) </li><li>Develop and test a SWIFT-specific incident response plan (IRP).</li><li>Ensure forensic capabilities exist for analyzing cyber incidents. </li><li>Business Continuity & Disaster Recovery (M) </li><li>Implement Business Continuity Plans (BCP) and Disaster Recovery Plans (DRP). </li><li>Ensure regular backup and recovery procedures. </li><li>Penetration Testing & Security Assessments (M) </li><li> Conduct regular penetration testing and vulnerability scanning on SWIFT systems.</li><li>Perform red team exercises to test incident response readiness.</li></ul>Additional Security Controls (Advisory but Recommended) <ul><li>Real-Time Fraud Detection (A) – Implement AI-based fraud detection to identify suspicious transactions. </li><li>Endpoint Security (A) – Deploy anti-malware, endpoint detection, and response (EDR) solutions on SWIFT-connected machines. </li><li>Secure File Transfers (A) – Ensure encrypted file transfers for SWIFT transaction files. </li><li>Threat Intelligence Sharing (A) – Participate in financial sector threat intelligence networks. </li></ul>" },
            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official SWIFT CSCF documentation and latest security requirements can be found at:<br><br>
          <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">🔗</span>
        <span>SWIFT Customer Security Programme (CSP) & CSCF Documentation</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>SWIFT CSCF Guidelines (Updated annually) – Details the mandatory & advisory controls.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>SWIFT Independent Assessment Framework (IAF) – Explains the audit process & external assessment.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>SWIFT Security Awareness Materials – Provides best practices for financial institutions.</span>
    </li>
</ul>

                `
            },


        ],
        tab6: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The UIDAI's security audit compliance mandates a comprehensive framework for AUAs and KUAs to: </li><ul><li>	Implement robust security measures to protect Aadhaar-related data.</li><li>Ensure secure authentication and e-KYC processes. </li><li>Regularly assess and mitigate vulnerabilities within their systems.</li></ul><li>This framework encompasses various domains, including data encryption, access control, network security, incident response, and compliance with UIDAI's Information Security Policy.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The regulatory body overseeing this compliance is the Unique Identification Authority of India (UIDAI), a statutory authority under the Ministry of Electronics and Information Technology, Government of India. UIDAI is responsible for issuing Aadhaar numbers and managing the Aadhaar identification system, including setting security standards for entities involved in Aadhaar authentication and e-KYC services.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "This regulation applies to all entities operating as: <ul><li>	Authentication User Agencies (AUAs): Organizations that use Aadhaar authentication to provide services to residents. </li><li>e-KYC User Agencies (KUAs): Entities authorized to access UIDAI's e-KYC services for identity verification purposes.</li></ul>These include banks, telecom companies, government agencies, and other service providers integrating Aadhaar-based authentication into their processes." },
            { id: 4, title: "Is compliance mandatory?", description: `<li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
    <span style="font-size: 18px; display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
    <span>Yes, compliance with UIDAI's security audit requirements is mandatory for all AUAs and KUAs. Non-compliance can lead to:</span>
</li><br>
                <ul><li>Suspension or termination of authentication and e-KYC privileges.</li><li>Legal and financial penalties.</li><li>Reputational damage and loss of trust among stakeholders.</li></ul>Therefore, adhering to these regulations is crucial for entities to continue their operations involving Aadhaar data.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> AUAs and KUAs are required to undergo security audits: </li><ul><li> Annually: A comprehensive audit must be conducted every year by an information systems auditor certified by a recognized body, such as those empaneled by the Computer Emergency Response Team - India (CERT-IN). </li><li>On a Need Basis: Additional audits may be necessary if there are significant changes in the organization's systems, processes, or if specific vulnerabilities are identified.</li></ul><li>The audit reports should be submitted to UIDAI upon request. </li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> UIDAI's security framework outlines several key requirements for AUAs and KUAs, including: </li><ul><li>Data Encryption: All Aadhaar-related data must be encrypted during storage and transmission using strong encryption standards.</li><li>Access Control: Implement strict access controls to ensure that only authorized personnel have access to Aadhaar data and related systems.</li><li>	Network Security: Secure the network infrastructure against unauthorized access, malware, and other cyber threats.</li><li>Incident Response: Establish and maintain an incident response plan to promptly address and mitigate any security breaches or incidents. </li><li>Compliance with UIDAI Policies: Adhere to UIDAI's Information Security Policy, Authentication User Manuals, and other relevant guidelines. </li><li>Audit Logging: Maintain detailed logs of all authentication transactions and access to Aadhaar data for monitoring and forensic purposes.</li><li>Employee Training: Conduct regular training programs to ensure that employees are aware of security policies, procedures, and best practices related to Aadhaar data handling.</li></ul> " },

            {
                id: 7,
                title: " 	Where can I find the official regulation?",
                description: `The official regulations, guidelines, and compliance checklists can be found on UIDAI's official website. Key documents include:
             <ul><li> Compliance Checklist for AUAs and KUAs: This document provides a detailed list of controls and requirements that entities must implement to achieve compliance. uidai.gov.in</li></ul>
                `
            },


        ],
        tab7: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The DPDP Act, 2023, establishes a comprehensive framework for the processing of personal data to ensure security, transparency, and accountability in handling digital transactions and banking operations.</li><li><b> Key Provisions of DPDP Act for BFSI: </b></li><ul><li>Mandates BFSI institutions to collect, process, and store data lawfully with clear purpose limitation.</li><li>Strengthens data subject rights, such as the right to access, correct, or erase personal data.</li><li>Imposes strict security measures to prevent fraud, unauthorized access, and data breaches.</li><li>Introduces penalties of up to ₹250 crore for non-compliance, particularly in the event of data misuse or breaches.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The Ministry of Electronics and Information Technology (MeitY) is the regulatory body responsible for implementing and overseeing the DPDP Act. <br><br><b> Additionally, the Act establishes the Data Protection Board of India (DPBI), which:</b> <ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Enforces compliance and issues penalties for violations.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Conducts investigations and audits for data protection lapses.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Acts as a grievance redressal body for individuals whose rights have been violated.</span>
    </li>
</ul>
 Other financial regulators such as RBI, SEBI, IRDAI, and PFRDA may issue sector-specific guidelines to ensure DPDP compliance within the BFSI ecosystem. `},
            { id: 3, title: "Who does this apply to?", description: `The DPDP Act applies to all entities processing personal data, which includes: <br><br> ✔️ Data Fiduciaries (Financial Institutions) <ul><li> Organizations that determine the purpose and means of processing personal data, including:</li><ul><li>	Banks (Public & Private Sector, Co-operative, Payment Banks, RRBs, Foreign Banks)</li><li>NBFCs (Non-Banking Financial Companies) </li><li>Fintech Companies</li><li>Mutual Fund Houses & Asset Management Companies (AMCs)</li><li>Stock Exchanges & Investment Firms</li><li>Insurance Companies (Life, General, and Health Insurance)</li><li>Pension Funds & Provident Fund Organizations</li></ul></ul> ✔️ Data Processors (Third-Party Service Providers)<ul><li>Entities processing personal data on behalf of financial institutions, including:</li><ul><li>Payment Gateway Providers</li><li>Credit Bureaus </li><li>Outsourced IT Vendors & Cloud Storage Providers</li><li>Third-Party Lending & Risk Assessment Agencies</li></ul></ul>` },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Yes, compliance with the DPDP Act is mandatory for all BFSI organizations processing personal data. Institutions must:</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Obtain explicit user consent before processing personal data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Implement robust data security measures to protect against breaches.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Conduct periodic audits and risk assessments.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Ensure cross-border data transfer restrictions are followed.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Establish mechanisms to handle data subject requests (access, correction, erasure, portability).</span>
    </li>
</ul>

<strong>Consequences of Non-Compliance:</strong>
<ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>🚨</span>
        <span>Financial penalties of up to ₹250 crore per incident for violations such as data breaches or non-compliance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span> 🚨</span>
        <span>Legal action by affected individuals seeking compensation for privacy breaches.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span ">🚨</span>
        <span>Increased regulatory scrutiny from SEBI, RBI, IRDAI, and PFRDA for BFSI institutions.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> The DPDP Act does not specify an exact audit frequency but mandates that financial institutions implement continuous security monitoring, periodic risk assessments, and regular audits to ensure compliance.</li><b>BFSI-Specific Audit Recommendations: </b><ul><li>Annual Security Audits – Conducted by independent CERT-IN empaneled auditors.</li><li>Quarterly Data Protection Risk Assessments – To identify and mitigate emerging threats.</li><li>Continuous Monitoring – Implement Security Incident and Event Management (SIEM) solutions for real-time anomaly detection.</li><li>Regulatory Reporting & Compliance Checks – To ensure compliance with both DPDP and sector-specific financial regulations (RBI, SEBI, IRDAI guidelines).</li></ul><li>Best Practice: BFSI institutions should integrate DPDP audits with existing security audits (e.g., PCI DSS, RBI IT Risk Management Framework, SEBI Cybersecurity Framework) to ensure holistic compliance.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act mandates seven key compliance requirements for BFSI institutions: <br><br> <b>1. Lawful Data Processing & Consent Management </b><ul><li>  Personal data must be collected only for specific, legitimate purposes.</li><li>Explicit consent must be obtained before processing personal information.</li><li>Sensitive personal data (financial, biometric, etc.) requires heightened security.</li></ul> <b>2. Data Minimization & Purpose Limitation</b><ul><li>  BFSI institutions must collect only the necessary amount of data required for a transaction.</li><li>  Personal data cannot be used for purposes beyond those initially consented to.</li></ul><b> 3. Data Subject Rights (Right to Access, Correct, Erase)</b><ul><li>Customers have the right to access, correct, and request deletion of their data.</li><li>Institutions must set up grievance redressal mechanisms to handle such requests within specified timelines.</li></ul><b>4. Data Security & Breach Notification </b><ul><li>BFSI firms must implement encryption, firewalls, and access controls.</li><li>All security incidents must be reported to DPBI and affected individuals immediately.</li></ul><b> 5. Cross-Border Data Transfer Restrictions </b><ul><li>Personal data cannot be transferred outside India unless approved by the government.</li><li>BFSI firms must ensure secure cloud storage and cross-border compliance.</li></ul><b>6. Accountability & Compliance Audits</b> <ul><li>Appoint a Data Protection Officer (DPO) to oversee compliance.</li><li>Conduct periodic audits to assess security posture and data governance.</li></ul><b> 7. Penalties & Regulatory Action</b> <ul><li>Non-compliance can lead to financial penalties up to ₹250 crore.</li><li>The Data Protection Board of India (DPBI) has the authority to conduct audits and investigations. </li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official DPDP Act, 2023, along with compliance guidelines, can be accessed at: 
                <ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">📌</span>
        <span>Official DPDP Act Document: Digital Personal Data Protection Act, 2023 (MeitY)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">📌</span>
        <span>Sector-Specific BFSI Guidelines (RBI, SEBI, IRDAI, PFRDA updates)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">🔗</span>
        <span>Reserve Bank of India (RBI): www.rbi.org.in</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">🔗</span>
        <span>Securities and Exchange Board of India (SEBI): www.sebi.gov.in</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; ">
        <span style="font-size: 18px;">🔗</span>
        <span>Insurance Regulatory and Development Authority of India (IRDAI): www.irdai.gov.in</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">🔗</span>
        <span>Pension Fund Regulatory and Development Authority (PFRDA): www.pfrda.org.in</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px;">
        <span style="font-size: 18px;">📌</span>
        <span>NCIIPC India (National ICS Security Guidelines): https://nciipc.gov.in/</span>
    </li>
</ul>

                `
            },


        ],
        tab8: [


            { id: 1, title: "What is this regulation?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act, 2023, establishes a comprehensive framework for the processing of personal data to ensure security, transparency, and accountability in handling digital transactions and banking operations. <br><br> Key Provisions of DPDP Act for BFSI: •	Mandates BFSI institutions to collect, process, and store data lawfully with clear purpose limitation. <br> •	Strengthens data subject rights, such as the right to access, correct, or erase personal data. <br> •	Imposes strict security measures to prevent fraud, unauthorized access, and data breaches. <br> •	Introduces penalties of up to ₹250 crore for non-compliance, particularly in the event of data misuse or breaches." },
            { id: 2, title: "Who is the regulatory body?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act applies to all entities processing personal data, which includes: <br>✔️ Data Fiduciaries (Financial Institutions) <br><br> Organizations that determine the purpose and means of processing personal data, including: <br> •	Banks (Public & Private Sector, Co-operative, Payment Banks, RRBs, Foreign Banks) <br> •	NBFCs (Non-Banking Financial Companies) <br>•	Fintech Companies <br>•	Mutual Fund Houses & Asset Management Companies (AMCs) <br> •	Stock Exchanges & Investment Firms <br> •	Insurance Companies (Life, General, and Health Insurance) <br> •	Pension Funds & Provident Fund Organizations <br><br> ✔️ Data Processors (Third-Party Service Providers) <br> •	Payment Gateway Providers <br> •	Credit Bureaus <br> •	Outsourced IT Vendors & Cloud Storage Providers <br> •	Third-Party Lending & Risk Assessment Agencies" },
            { id: 3, title: "Who does this apply to?", description: "These regulations apply to:  <br> EV Manufacturers & Automotive OEMs – Companies collecting vehicle performance, driver behavior, and telematics data. <br> EV Charging Operators & Smart Grid Providers – Firms managing payment processing, energy transactions, and V2G networks. <br> Telematics & Cloud Service Providers – Companies handling real-time vehicle tracking, cloud storage, and connected fleet analytics. <br>Metro Rail & Smart Mobility Operators – Entities managing data-driven public EV fleets, ride-sharing, and smart transport infrastructure.  " },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span>✅ Yes, compliance with the DPDP Act is mandatory for all BFSI organizations processing personal data. Institutions must:<br> ✅ Obtain explicit user consent before processing personal data.  <br> ✅ Implement robust data security measures to protect against breaches. <br> ✅ Conduct periodic audits and risk assessments. <br> ✅ Ensure cross-border data transfer restrictions are followed. <br> ✅ Establish mechanisms to handle data subject requests (access, correction, erasure, portability). <br><br> Consequences of Non-Compliance: <br> Financial penalties of up to ₹250 crore per incident for violations such as data breaches or non-compliance. <br> Legal action by affected individuals seeking compensation for privacy breaches. <br> Increased regulatory scrutiny from SEBI, RBI, IRDAI, and PFRDA for BFSI institutions." },
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act does not specify an exact audit frequency but mandates that financial institutions implement continuous security monitoring, periodic risk assessments, and regular audits to ensure compliance. <br> <br> BFSI-Specific Audit Recommendations: <br> ✔ Annual Security Audits – Conducted by independent CERT-IN empaneled auditors. <br> ✔ Quarterly Data Protection Risk Assessments – To identify and mitigate emerging threats. <br> ✔ Continuous Monitoring – Implement Security Incident and Event Management (SIEM) solutions for real-time anomaly detection. <br> ✔ Regulatory Reporting & Compliance Checks – To ensure compliance with both DPDP and sector-specific financial regulations (RBI, SEBI, IRDAI guidelines). <br><br> Best Practice: BFSI institutions should integrate DPDP audits with existing security audits (e.g., PCI DSS, RBI IT Risk Management Framework, SEBI Cybersecurity Framework) to ensure holistic compliance." },

            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act mandates seven key compliance requirements for BFSI institutions:<br> •	Conduct risk assessments on ICS components (SCADA, DCS, PLCs).<br> •	Identify potential threat actors (nation-state hackers, insiders, cybercriminals). <br> •	Implement real-time monitoring for anomalous activities.<br><br> <b>2. Access Control & Authentication</b> •	Restrict ICS access to authorized defence personnel only.<br> •	Implement Multi-Factor Authentication (MFA) & biometric controls.<br> •	Use Zero Trust Architecture (ZTA) & Role-Based Access Control (RBAC).<br><br> <b>3. Network Security & Isolation</b> <br> •	Air-gap military ICS networks from public internet. <br> •	Implement firewalls, IDS, IPS, and network segmentation. <br> •	Use encrypted VPNs & secure communication channels for remote access. <br><br> 4. Patch Management & Software Security.<br> •	Regularly update ICS software & firmware to mitigate vulnerabilities. <br> •	Apply industrial-grade intrusion detection systems (IDS). <br> •Remove hardcoded passwords & default admin credentials. <br> <br> 5. Incident Response & Disaster Recovery. <br> •	Develop an ICS-specific Cyber Incident Response Plan (CIRP). <br> •	Implement automated cybersecurity forensics for attack detection. <br> •	Ensure secure backup & rapid recovery for ICS disruptions. <br><br> <b>6. Supply Chain Security. <br> •	Ensure that defence subcontractors comply with ICS security standards. <br> •	Audit vendors & supply chain partners for security risks." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official DPDP Act, 2023, along with compliance guidelines, can be accessed at:   <br> 📌 Official DPDP Act Document:  <br> 🔗 Digital Personal Data Protection Act, 2023 (MeitY) <br> 📌 Sector-Specific BFSI Guidelines (RBI, SEBI, IRDAI, PFRDA updates)<br> 🔗 Reserve Bank of India (RBI): www.rbi.org.in <br> 🔗 Securities and Exchange Board of India (SEBI): www.sebi.gov.in <br> 🔗 Insurance Regulatory and Development Authority of India (IRDAI): www.irdai.gov.in <br> 🔗 Pension Fund Regulatory and Development Authority (PFRDA): www.pfrda.org.in
                `
            },


        ],

    };

    const [toggle, setToggle] = useState(null);

    const updateToggle = (id) => {
        setToggle(toggle === id ? null : id);
    };
    return (
        <div><div style={{ background: "rgb(236 115 34)", marginTop: "-25px", height: "60px", }} className="aero-title-card">
            <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}>BFSI INDUSTRY</h1>
        </div>
            <div style={{ marginTop: '100px' }}>
                <h1 style={{ textAlign: "center" }}>
                    <span style={{ color: "rgb(236 115 34)" }}>Regulatory   </span> Compliance FAQ's
                </h1>

                <div style={{ ...styles.container, ...(window.innerWidth <= 768 ? styles.mobileContainer : {}) }} className="aeroducoment-data">
                    {/* Tab Navigation */}
                    <div style={{ ...styles.tabNav, ...(window.innerWidth <= 768 ? styles.mobileTabNav : {}) }} className="bfsa-nav-data-tab">
                        <button
                            className="tab-button-width"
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
                            RBI Audit Compliance
                        </button>
                        <button
                            className="tab-button-width"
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
                            IRDAI Audit Compliance
                        </button>
                        <button
                            className="tab-button-width"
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
                            NABARD Audit Compliance
                        </button>
                        {/* <button
                        className="tab-button-width"
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab4" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab4")}
                    >
                        Information Systems Audit Compliance
                    </button> */}
                        <button
                            className="tab-button-width"
                            style={{
                                ...styles.tabButton,
                                ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                                ...(activeTab === "tab4" ? styles.activeTabButton : {}),
                            }}
                            onClick={() => handleTabClick("tab4")}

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
                            SEBI Cybersecurity & Resilience Audit Compliance
                        </button>
                        <button
                            className="tab-button-width"
                            style={{
                                ...styles.tabButton,
                                ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                                ...(activeTab === "tab5" ? styles.activeTabButton : {}),
                            }}
                            onClick={() => handleTabClick("tab5")}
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
                            SWIFT CSCF Assessment Audit Compliance
                        </button>
                        <button
                            className="tab-button-width"
                            style={{
                                ...styles.tabButton,
                                ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                                ...(activeTab === "tab6" ? styles.activeTabButton : {}),
                            }}
                            onClick={() => handleTabClick("tab6")}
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
                            UIDAI - AUA & KUA Compliance Audit
                        </button>
                        {/* <button
                        className="tab-button-width"
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab7" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab7")}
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
                        VSCC Certificate – SBI Audit Compliance
                    </button> */}
                        <button
                            className="tab-button-width"
                            style={{
                                ...styles.tabButton,
                                ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                                ...(activeTab === "tab7" ? styles.activeTabButton : {}),
                            }}
                            onClick={() => handleTabClick("tab7")}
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
                            DPDP Act 2023 Compliance (Already Covered Under Healthcare Regulations)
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
                        <div
                            className="list-tab data-list-tab"
                            style={{
                                width: "100%",
                                padding: 0,
                                gap: "10px",
                                flexWrap: "wrap",
                                // marginTop:"80px"
                            }}
                        >
                            {tabContent[activeTab].map(({ id, title, description }, index) => (
                                <div
                                    key={id}
                                    className="mb-3"
                                    style={{
                                        width: "100%",
                                        flexWrap: "wrap",
                                        //  flex: "1 1 calc(50% - 10px)",
                                        //  marginTop:
                                        //      window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                                        //      (((toggle === 1 || toggle === 2) && (id === 1 || id === 2)) ||
                                        //          ((toggle === 3 || toggle === 4) && (id === 3 || id === 4)) ||
                                        //          ((toggle === 5 || toggle === 6) && (id === 5 || id === 6))
                                        //         )
                                        //          ? "90px"
                                        //          : "0",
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

export default DocumentBfsitabone;
