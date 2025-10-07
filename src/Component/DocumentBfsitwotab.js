import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";


const DocumentBfsitwotab = () => {
    // const [activeTab, setActiveTab] = useState("tab1");

    const handleTabClick = (tab) => setActiveTab(tab);
    const navigate = useNavigate(); // Initialize navigate

     const location = useLocation();
      const searchParams = new URLSearchParams(location.search);
      const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "tab1");
  
      useEffect(() => {
          const tabParam = searchParams.get("tab");
          if (tabParam) {
              setActiveTab(tabParam);
          }
      }, [location.search]); // Update tab when URL changes
  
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
            // height:'550px'
        },
        tabNav: {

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

            { id: 1, title: " 	What are these standards?", description: "<ul><li> These standards establish a structured framework for BFSI institutions to manage cyber risks, data protection, IT governance, and business continuity. The listed standards include:</li><ul><li>ISO/IEC 27001 – Information Security Management System (ISMS) for BFSI data protection + Privacy Information Management System (PIMS), extending ISO 27001 for GDPR & data privacy compliance.</li><li>ISO/IEC 27017 – Security controls for cloud-based BFSI services to ensure secure cloud adoption and compliance.</li><li>ISO/IEC 27018 – Protection of personally identifiable information (PII) in cloud computing, specifically designed for financial institutions storing PII in cloud environments.</li><li>ISO/IEC 27018 – Protection of personally identifiable information (PII) in cloud computing, specifically designed for financial institutions storing PII in cloud environments. </li><li>ISO/IEC 20000-1 – IT Service Management System (ITSM) for managing financial IT infrastructure securely and efficiently. </li><li>ISO/IEC 22301 – Business Continuity Management System (BCMS) to ensure resilience and disaster recovery for financial institutions.</li></ul><li>These standards help BFSI organizations safeguard financial transactions, protect customer data, and mitigate cybersecurity threats.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> Each of these standards is developed and maintained by the International Organization for Standardization (ISO) and International Electrotechnical Commission (IEC). </li><li><b> However, in the BFSI sector, the following regulatory bodies enforce compliance with these standards: </b></li><ul><li> Reserve Bank of India (RBI): Enforces ISO 27001 and cybersecurity guidelines for banks, NBFCs, and payment systems.</li><li>Securities and Exchange Board of India (SEBI): Requires ISO 27001, ISO 20000-1, and BCMS  </li><li>Insurance Regulatory and Development Authority of India (IRDAI): Mandates ISO 27001, ISO 22301 for insurance companies and intermediaries.</li><li>Pension Fund Regulatory and Development Authority (PFRDA): Applies ISO 27001 for data security of pension fund operations.</li><li>Additionally, compliance with ISO/IEC standards is often required for meeting global financial security regulations, including GDPR, PCI DSS, and SWIFT CSCF.</li></ul> " },
            { id: 3, title: "Who does this apply to?", description: " These security standards apply to all organizations handling sensitive financial data in the BFSI sector, including:  <ul><li> Banks (Public, Private, Co-operative, Foreign, RRBs) </li><li>NBFCs (Non-Banking Financial Companies) </li><li>Payment Banks & Digital Wallet Providers</li><li>Insurance Companies & InsurTech Startups </li><li>Mutual Fund Houses & Asset Management Companies (AMCs)</li><li>Stock Exchanges, Depositories & Investment Firms </li><li>Pension Funds & Provident Fund Organizations </li><li>Cloud Service Providers & IT Vendors supporting BFSI</li></ul>Any organization processing personally identifiable financial data (PII) is expected to implement these security frameworks to reduce financial risks, prevent cyber fraud, and ensure regulatory compliance." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span>✅</span>
        <span>Yes, compliance with these security standards is mandatory in BFSI. Regulatory authorities like RBI, SEBI, IRDAI, and PFRDA enforce strict information security, cloud security, and business continuity guidelines aligned with these ISO/IEC standards.</span>
    </li>
</ul>
 
                <b>Legal & Regulatory Mandates:</b><ul><li>ISO 27001 – Mandatory for banks, NBFCs, stock exchanges, insurance companies (as per RBI’s cybersecurity framework & SEBI’s IT governance guidelines).</li><li>ISO 27017 & 27018 – Required for cloud adoption in BFSI under RBI & IRDAI regulations.</li><li>ISO 20000-1 – IT Service Management is mandated for financial institutions handling critical IT infrastructure.</li><li>ISO 22301 – Required for disaster recovery & business continuity compliance in BFSI, enforced by RBI & IRDAI.</li><li>Non-compliance with these standards can lead to severe penalties, regulatory action, and reputational damage.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Organizations must regularly audit and certify compliance with these ISO/IEC security frameworks: </li><ul><li> ISO 27001 – Annual Surveillance Audits + Recertification Every 3 Years </li><li>ISO 27017/27018 (Cloud Security & PII Protection) – Annual Compliance Review</li><li>ISO 20000-1 (IT Service Management) – Annual ITSM Assessments </li><li>ISO 22301 (BCMS for BFSI) – Annual Business Continuity Audits & DR Testing </li></ul><br>Financial regulators (RBI, SEBI, IRDAI, PFRDA) may also mandate additional audits beyond the ISO compliance cycle. <li> Best Practice: Quarterly security audits & penetration testing should be conducted to identify emerging threats & strengthen cybersecurity resilience.</li> " },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Each standard has specific compliance controls tailored to BFSI cybersecurity risks: <br><br><b> ISO/IEC 27001 – Information Security Management System (ISMS)</b> <ul><li>Data Security & Risk Management Framework </li><li>Encryption & Access Controls for Financial Transactions</li><li>Continuous Security Monitoring & Threat Intelligence </li></ul><b> ISO/IEC 27017 – Cloud Security for BFSI</b><ul><li>Multi-Factor Authentication (MFA) for Cloud Access  </li><li>Cloud Service Security Policies & Vendor Risk Management </li><li>Data Segmentation & Regulatory Compliance for Cloud Data </li></ul> <b> ISO/IEC 27018 – Protection of Personal Data in Cloud Computing </b> <ul><li>Strict Data Access Control Mechanisms </li><li>PII Encryption for Cloud-Based Storage & Transactions </li><li>Data Subject Rights Compliance (Access, Erasure, Consent Management)</li></ul> <b>ISO/IEC 20000-1 – IT Service Management for BFSI </b><ul><li>Incident Management & IT Service Continuity Planning  </li><li>Secure Financial Infrastructure for Banking & Payments </li><li>Disaster Recovery Plans & Business Resilience Testing</li></ul><b>ISO/IEC 22301 – Business Continuity & Resilience in BFSI </b><ul><li>Resilient Financial Operations & Cyberattack Preparedness </li><li>Crisis Management & Emergency Response Frameworks </li><li>Regular Business Continuity & Disaster Recovery (BC/DR) Drills</li></ul> BFSI organizations must implement these frameworks as part of their risk management, security governance, and regulatory compliance strategy. " },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official ISO/IEC security standards can be accessed from ISO’s official website and relevant BFSI regulators:
             <ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 27001 (Information Security Management System)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 27017 (Cloud Security)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 27018 (PII Protection in Cloud)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 20000-1 (IT Service Management)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 22301 (Business Continuity Management)</span>
    </li>
</ul>
 Financial Institutions should align ISO security frameworks with RBI, SEBI, IRDAI & PFRDA cybersecurity guidelines.
               
                `
            },
           

        ],
        tab2: [

            { id: 1, title: " 	What are these standards?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> These ISO risk and compliance standards define structured frameworks for identifying, assessing, mitigating, and managing risks in financial institutions. The listed standards include: <br><br><b> 1.	ISO 31000 – Risk Management Framework for BFSI </b><ul><li>Provides a systematic approach to risk identification, assessment, and mitigation. </li><li>Helps BFSI institutions enhance decision-making, governance, and regulatory compliance. </li></ul><b>2.	ISO 22316 – Organizational Resilience for Financial Services</b> <ul><li>Establishes best practices for resilience planning in banks and financial firms.</li><li>Ensures institutions can adapt to disruptions, economic shifts, and regulatory changes.</li></ul><b>3.	ISO 19011 – Internal Auditing Guidelines for BFSI </b><ul><li>Defines auditing principles, methodologies, and best practices for banks, NBFCs, and financial institutions. </li><li>Supports regulatory compliance, risk management, and corporate governance improvements. </li></ul><b> 4.	ISO 37001 – Anti-Bribery & Compliance Management System for BFSI</b> <ul><li>	Prevents bribery, corruption, and fraud in financial institutions. </li><li>Establishes a compliance management system for banking regulations. </li></ul>These standards help BFSI institutions strengthen financial stability, risk governance, and regulatory compliance." },

            { id: 2, title: "Who is the regulatory body?", description: `These standards are developed and maintained by the International Organization for Standardization (ISO). <br> <br> However, in the BFSI sector, multiple financial regulatory authorities enforce compliance: <ul><li> Reserve Bank of India (RBI): Enforces ISO 31000, ISO 37001, and ISO 19011 under its Risk Management Framework for Banks & NBFCs. </li><li> Securities and Exchange Board of India (SEBI): Requires compliance with ISO 31000 and ISO 19011 for stock exchanges, investment firms, and mutual funds. </li><li>Insurance Regulatory and Development Authority of India (IRDAI): Mandates ISO 31000 and ISO 37001 compliance for insurance companies and intermediaries. </li><li>Pension Fund Regulatory and Development Authority (PFRDA): Applies risk management and compliance frameworks aligned with ISO 31000. </li><li>Additionally, compliance with ISO/IEC standards is often required for meeting global financial regulations, such as:</li></ul> <ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">✅</span>
        <span>Basel III Framework (Risk Management for Banks)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">✅</span>
        <span>SOX (Sarbanes-Oxley Act) Compliance for Financial Institutions</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">✅</span>
        <span>FCPA (Foreign Corrupt Practices Act) & Anti-Bribery Laws</span>
    </li>
</ul>
` },
            { id: 3, title: "Who does this apply to?", description: " These risk management and compliance standards apply to all BFSI organizations, including: <ul><li>Banks (Public, Private, Co-operative, Foreign, RRBs, Payment Banks) </li><li>NBFCs (Non-Banking Financial Companies) </li><li>Mutual Funds & Asset Management Companies (AMCs)  </li><li>Stock Exchanges, Investment Firms & Brokers </li><li>Insurance Companies & Fintech Startups </li><li>Pension Funds & Provident Fund Organizations </li><li>Regulators & Financial Supervisory Bodies</li></ul>Any organization managing financial risks, internal audits, fraud prevention, and compliance governance must adhere to these standards to mitigate risks, prevent fraud, and ensure financial stability." },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'> </span> Yes, compliance with these standards is mandatory for BFSI institutions under financial regulatory frameworks.<br><b>Legal & Regulatory Mandates: </b><ul><li>ISO 31000 (Risk Management Framework) – Required by RBI, SEBI, IRDAI for financial firms handling risk-sensitive transactions.</li><li> ISO 22316 (Organizational Resilience) – Required under RBI’s Business Continuity Planning (BCP) & Risk-Based Supervision (RBS) framework. </li><li>ISO 19011 (Internal Auditing for BFSI) – Mandated for audit committees and regulatory reporting by RBI, SEBI, and IRDAI.</li><li>ISO 37001 (Anti-Bribery & Compliance System) – Required for banking fraud prevention, AML compliance, and corporate governance.</li></ul> Non-compliance with these standards can lead to regulatory fines, reputational damage, and operational restrictions." },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Organizations must conduct regular audits and assessments to ensure compliance with these ISO standards: </li><ul><li>ISO 31000 (Risk Management) – Annual risk assessments & periodic risk reviews. </li><li>ISO 22316 (Resilience Framework) – Quarterly resilience assessments & business continuity drills. </li><li>ISO 19011 (Internal Audits for BFSI) – Annual internal & regulatory audits mandated by RBI, SEBI, and IRDAI.</li><li>ISO 37001 (Anti-Bribery & Fraud Prevention) – Annual compliance audits & fraud risk assessments.</li></ul>Financial regulators (RBI, SEBI, IRDAI) may also mandate additional audits for high-risk financial entities. <br><br> Best Practice: BFSI firms should conduct continuous monitoring and quarterly risk assessments to prevent financial fraud and compliance violations." },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Each standard has specific compliance controls designed to mitigate risks and enhance regulatory compliance:<br><br> <b>ISO 31000 – Risk Management Framework for BFSI </b> <ul><li>Enterprise-Wide Risk Governance Framework  </li><li>Risk Identification, Assessment & Mitigation Strategies </li><li>Regulatory Risk Reporting & Compliance Monitoring </li></ul><b> ISO 22316 – Organizational Resilience for Financial Services </b><ul><li>Business Continuity & Crisis Management </li><li>Operational Resilience for Banking & Payments </li><li>Disaster Recovery Planning (DRP) for BFSI Institutions </li></ul><b> ISO 19011 – Internal Auditing for BFSI </b><ul><li>Audit Planning & Regulatory Compliance Reviews </li><li>Fraud Investigation & Financial Risk Assessments </li><li>Internal Audit Reporting & Governance Enhancements </li></ul><b>ISO 37001 – Anti-Bribery & Compliance System for BFSI</b> <ul><li>Financial Crime & Fraud Risk Prevention </li><li>Bribery & Corruption Risk Mitigation </li><li>Ethical Business Practices & AML (Anti-Money Laundering) Compliance </li></ul> BFSI institutions must integrate these risk and compliance frameworks into their corporate governance and financial operations." },

            {
                id: 7,
                title: " 	Where can I find the official standard documentation?",
                description: `The official ISO risk management and compliance standards can be accessed from ISO’s official website and relevant BFSI regulators:<br><br>
<ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 31000 (Risk Management Framework)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 22316 (Organizational Resilience for Financial Services)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 19011 (Internal Auditing for BFSI)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>ISO/IEC 37001 (Anti-Bribery & Compliance System)</span>
    </li>
</ul>

 Financial institutions should align ISO risk management frameworks with RBI, SEBI, IRDAI, and PFRDA risk and compliance guidelines.

             `
            },
           

        ],
        tab3: [

            { id: 1, title: " 	What is this standard?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span>PCI standards define security requirements for protecting payment card data across different financial transaction environments. The key PCI standards include	Implement incident response and management protocols. <br><br> 1.	PCI DSS v4.0 (Payment Card Industry Data Security Standard). <ul><li>The latest version of PCI DSS (v4.0) ensures secure payment processing and fraud prevention for merchants, banks, and payment service providers. </li><li>Covers network security, encryption, access control, vulnerability management, and monitoring. </li></ul> 2.	PCI PTS (PIN Transaction Security) <ul><li>	Defines secure PIN transaction systems for ATMs, POS terminals, and payment devices. </li></ul> 3.	PCI PA-DSS (Payment Application Data Security Standard) <ul><li>Establishes secure software development standards for financial applications processing payment transactions. </li></ul>4.	PCI 3DS (3D Secure Authentication Protocol) <ul><li>Provides multi-factor authentication (MFA) for online card transactions. </li></ul>5.	PCI SSF (Software Security Framework) <ul><li>	A broader framework covering security requirements for financial applications handling sensitive payment data.</li></ul> These PCI standards help financial institutions, merchants, and payment processors protect sensitive cardholder data and prevent cyber fraud." },

            { id: 2, title: "Who is the regulatory body?", description: "The PCI Security Standards Council (PCI SSC) is the regulatory body responsible for maintaining and updating PCI standards. <ul><li>However, financial regulators and card networks enforce PCI compliance worldwide: Reserve Bank of India (RBI): Mandates PCI DSS compliance for banks, payment gateways, and fintech firms. </li><li>Securities and Exchange Board of India (SEBI): Requires PCI compliance for payment applications in securities trading. </li><li>Insurance Regulatory and Development Authority of India (IRDAI): Enforces PCI security measures for digital insurance payment platforms. </li><li>Global Card Networks (Visa, Mastercard, American Express, Discover, JCB): Enforce PCI DSS, PCI 3DS, and PCI PTS compliance for all payment processors and merchants.</li><li>Failure to comply with PCI standards may lead to financial penalties, loss of merchant rights, or suspension from card payment networks.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "PCI compliance applies to all entities handling payment card transactions, including: <ul><li> Banks & Financial Institutions (Processing credit/debit card transactions).</li><li> Payment Service Providers (PSPs, FinTech firms, Payment Gateways). </li><li> Merchants (E-commerce websites, Retailers, Hospitality, Airlines).</li><li>  POS & ATM Operators (Secure PIN-based transaction systems). </li><li> Software Developers (Financial applications handling cardholder data).</li></ul> Any organization storing, processing, or transmitting cardholder data must comply with PCI standards." },
            { id: 4, title: "Is compliance mandatory?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'> </span> Yes, PCI compliance is mandatory for all organizations handling cardholder data, digital payments, and online transactions.<ul><li>Failure to comply with PCI standards can lead to:</li><li> Financial penalties ranging from $5,000 to $100,000 per month for non-compliance.</li><li> Suspension from card payment networks (Visa, Mastercard, AMEX, Discover, JCB).</li><li> Legal liability in case of data breaches or fraud incidents.</li></ul>Banks, merchants, and fintech companies must ensure continuous compliance to protect payment transactions and avoid regulatory action." },
            { id: 5, title: "How often is an audit required?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> PCI compliance audits are required annually, but the frequency depends on the entity’s transaction volume and business type: <ul><li>Annual PCI DSS Compliance Audit – Required for Level 1 merchants and financial institutions.</li><li> Quarterly Network Security Scans – Required for organizations storing payment data. </li><li>Real-Time Monitoring & Fraud Detection – Enforced for high-risk payment platforms and fintech firms</li><li>Annual Secure Software Development Reviews (PCI SSF, PA-DSS) – Required for software vendors and financial application providers.</li></ul>Best Practice: Quarterly vulnerability scans & penetration testing should be conducted to identify emerging cyber threats and strengthen payment security." },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> Each PCI standard has specific compliance controls designed to protect cardholder data and secure payment transactions: <br><br><b> PCI DSS v4.0 – General Payment Security Standard</b> <ul><li> Secure network architecture & firewalls</li><li> Encryption of cardholder data </li><li>Strict access control measures & user authentication</li><li>Regular security patching & software updates</li></ul> <b>PCI PTS – Secure PIN Transactions </b><ul><li>  Encrypted PIN transmission for ATMs & POS systems </li><li>Tamper-resistant security modules (TRSM) </li><li>Protection against skimming & malware attacks </li></ul> <b>PCI PA-DSS – Secure Payment Software Development</b> <ul><li>Secure coding practices to prevent software vulnerabilities </li><li>Strong authentication mechanisms for payment applications </li></ul><b>PCI 3DS – Secure Online Card Transactions</b><ul><li>Multi-factor authentication (MFA) for card-not-present transactions</li><li>Fraud prevention mechanisms for e-commerce transactions </li><li>Biometric authentication & tokenization for secure payments </li></ul><b> PCI SSF – Secure Financial Applications </b><ul><li>Security controls for modern cloud & mobile payment applications </li><li>Framework for secure digital wallet & mobile payment platforms</li><li>Risk assessment & continuous security validation </li></ul> Organizations must implement these security controls as part of their risk management and fraud prevention strategy. " },

            {
                id: 7,
                title: "  	Where can I find the official standard documentation?",
                description: `The official PCI Security Standards documentation can be accessed from the PCI Security Standards Council (PCI SSC) website:<br><br>
           <ul style="list-style: none; padding-left: 0;">
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>PCI DSS v4.0 (Payment Security Standards)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>PCI PTS (PIN Transaction Security)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>PCI PA-DSS (Payment Application Security Standard)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>PCI 3DS (Secure Online Transactions)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 10px; margin-left: 20px;">
        <span style="font-size: 18px;">📌</span>
        <span>PCI SSF (Software Security Framework for Payment Applications)</span>
    </li>
</ul>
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
                <span style={{ color: "rgb(236 115 34)" }}> (ISO & PCI)  </span> Standards FAQ's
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
                        Information Security & Cybersecurity Standards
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
                       Risk Management & Compliance Standards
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
                      PCI – DSS Standard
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
                                //  marginTop:
                                //      window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                                //      (((toggle === 1 || toggle === 2) && (id === 1 || id === 2))
                                //          )
                                //          ? "500px"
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
    );
};

export default DocumentBfsitwotab;
