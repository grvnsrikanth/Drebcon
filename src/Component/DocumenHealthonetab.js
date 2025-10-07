import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const DocumenHealthonetab = () => {
        const location = useLocation();
        // Extract active tab from URL
       const queryParams = new URLSearchParams(location.search);
           const initialTab = queryParams.get("activeTab") || "tab1"; 
           const [activeTab, setActiveTab] = useState(initialTab);
          
          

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
            // height:"400px",
            flexDirection: "column",
            borderRight: "1px solid #fff",
         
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

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> The EU Medical Device Regulation (MDR 2017/745) replaces the Medical Device Directive (MDD 93/42/EEC) and Active Implantable Medical Device Directive (AIMDD 90/385/EEC).<br><b> The regulation focuses on:</b><br>Key Objectives of MDR 2017/745: <ul><li>Strengthens pre-market and post-market surveillance for medical devices. </li><li> Introduces stricter clinical evidence requirements for device safety.</li><li>Enhances Unique Device Identification (UDI) for traceability. </li><li>Implements rigorous reporting mechanisms for adverse events.</li><li>Improves market oversight through Notified Body (NB) audits.</li></ul>MDR applies to all medical devices, including software, implants, and diagnostic tools, ensuring a high level of health protection for EU patients." },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The European Commission (EC) is the primary regulatory authority overseeing MDR enforcement. </li><ul><li> However, compliance is implemented and monitored by the following entities: </li><li>Competent Authorities (CAs): National regulators in EU member states responsible for enforcing MDR. </li><li>Notified Bodies (NBs): Independent certification bodies conducting conformity assessments and audits.</li></ul> <li>EUDAMED (European Database on Medical Devices): Centralized system for device registration, post-market surveillance, and vigilance reporting. Failure to comply with MDR can lead to market withdrawal, penalties, and legal action.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " MDR compliance applies to all organizations involved in manufacturing, distributing, and selling medical devices in the EU, including:<ul><li> Medical Device Manufacturers (EU and non-EU)  </li><li>Authorized Representatives (ARs) for non-EU manufacturers</li><li>Importers & Distributors in the EU supply chain</li><li>Healthcare Institutions Manufacturing Custom Devices.</li><li>Notified Bodies (NBs) conducting device certification </li></ul> Even non-EU manufacturers must comply with MDR if they intend to sell medical devices in the European market." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 8px;">
        <span>✅</span> 
        <span>Yes, MDR compliance is mandatory for all medical devices sold in the EU.</span>
    </li>
</ul>
<br><b> Consequences of Non-Compliance: </b> <ul><li>Products cannot be legally marketed in the EU without MDR certification. </li><li> Regulatory penalties, product recalls, or market withdrawal.</li><li> Increased scrutiny from EU Competent Authorities & Notified Bodies. </li><li> MDR certification is required before placing a medical device on the EU market.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> MDR mandates periodic audits based on device classification and risk level: </li><ul><li> Initial Conformity Assessment Audit – Conducted by a Notified Body (NB) before CE marking approval. </li><li> Annual Surveillance Audits – Required for Class IIa, IIb, and III medical devices.</li><li>Unannounced Audits (Every 3 Years) – Conducted randomly to ensure ongoing compliance. </li><li> Post-Market Surveillance (PMS) Reports – Required annually for high-risk devices and every two years for moderate-risk devices. </li><li>  Clinical Evaluation & Periodic Safety Updates – Required throughout the device lifecycle.<br> Manufacturers must maintain continuous compliance with MDR, ensuring ongoing risk management and safety monitoring." },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b> 1. Conformity Assessment & CE Marking </b><ul><li> Classify the device (Class I, IIa, IIb, III) based on risk level. </li><li>Conduct conformity assessment through an EU Notified Body.</li><li>Obtain CE Marking for EU market approval.</li></ul><b> 2. Clinical Evaluation & Evidence</b><ul><li>  Provide robust clinical data demonstrating safety and efficacy.</li><li>Maintain Clinical Evaluation Reports (CERs) & Periodic Safety Update Reports (PSURs). </li></ul><b>3. Unique Device Identification (UDI) & EUDAMED Registration </b><ul><li>Label all medical devices with a UDI for traceability.</li><li> Register devices in the EUDAMED database.</li></ul><b>4. Post-Market Surveillance (PMS) & Vigilance </b><ul><li>Monitor devices post-market through PMS systems.</li><li>Report serious incidents to Competent Authorities.</li><li> Submit Periodic Safety Update Reports (PSURs).</li></ul><b> 5. Quality Management System (QMS) & ISO 13485 Compliance</b> <ul><li> Implement an ISO 13485-certified QMS for medical device manufacturing.</li><li>Ensure continuous process validation and risk management.</li></ul><b> 6. Labeling & Information Transparency </b><ul><li> Provide patient-friendly labeling & instructions for use (IFU). </li><li>Ensure clear indications, warnings, and intended use information.</li></ul>MDR requires a lifecycle approach, meaning compliance must be maintained before, during, and after the device is placed on the market." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official MDR 2017/745 regulation and guidelines can be accessed at:
<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 24px;">📌</span> 
        <span>Official MDR 2017/745 Document (European Commission)</span>
    </li>
    <li>
        🔗EU MDR Official Link
    </li>

    

    <li style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 24px;">📌</span> 
        <span>EUDAMED (EU Medical Device Database)</span>
    </li>
    <li>
        🔗EUDAMED Registration & Device Database
    </li>

    

    <li style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 24px;">📌</span> 
        <span>Guidance on MDR Compliance (EU Commission)</span>
    </li>
    <li>
        🔗 MDR Compliance Guidance
    </li>
</ul>
           <br>
         Medical device manufacturers should align MDR compliance with ISO 13485 QMS and EU regulatory guidelines.
          
                `
            },
        ],
        tab2: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> The In Vitro Diagnostic Medical Device Regulation (IVDR 2017/746) replaces the previous In Vitro Diagnostic Medical Devices Directive (IVDD 98/79/EC) and introduces stricter requirements for diagnostic devices used in disease detection, monitoring, and medical decision-making.</li><b> Key Objectives of IVDR 2017/746:</b>  <ul><li>Strengthens risk-based classification of in vitro diagnostic devices. </li><li> Introduces stricter clinical evidence and performance evaluation requirements.</li><li>Enhances Unique Device Identification (UDI) for traceability.</li><li>Implements mandatory Notified Body (NB) oversight for most IVD devices. </li><li>Increases post-market surveillance and vigilance reporting. </li></ul> IVDR ensures a high level of health protection for EU patients and increases the accountability of IVD manufacturers.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The European Commission (EC) is the primary regulatory authority enforcing IVDR compliance.</li><b> However, implementation and monitoring are conducted by:</b><ul><li>Competent Authorities (CAs): National regulators in each EU member state overseeing IVD compliance.</li><li>Notified Bodies (NBs): Independent certification bodies responsible for IVD conformity assessments and audits.</li><li>European Medicines Agency (EMA): Involved in companion diagnostics oversight.</li><li>EUDAMED (European Database on Medical Devices): Centralized system for IVD registration, performance monitoring, and vigilance reporting. </li><li>Failure to comply with IVDR can lead to product recalls, legal penalties, and market restrictions.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "IVDR compliance applies to all organizations involved in manufacturing, distributing, and selling in vitro diagnostic devices in the EU, including: <ul><li> IVD Medical Device Manufacturers (EU and non-EU)  </li><li> Authorized Representatives (ARs) for non-EU manufacturers  </li><li>Importers & Distributors in the EU supply chain</li><li>Healthcare Institutions Manufacturing Custom Devices.</li><li>Notified Bodies (NBs) conducting device certification </li></ul>Even non-EU manufacturers must comply with MDR if they intend to sell medical devices in the European market." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 8px;">
        <span>✅</span> 
        <span>Yes, IVDR compliance is mandatory for all in vitro diagnostic devices marketed in the EU.</span>
    </li>
</ul>
<b> Consequences of Non-Compliance:</b><ul><li>IVDs cannot be legally sold in the EU without IVDR certification.</li><li>Regulatory penalties, product recalls, or market withdrawal.</li><li>Increased scrutiny from EU Competent Authorities & Notified Bodies.</li><li>IVDR certification is required before placing an IVD device on the EU market.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> IVDR mandates periodic audits based on device classification and risk level:</li><ul><li>Initial Conformity Assessment Audit – Conducted by a Notified Body (NB) before CE marking approval.</li><li>Annual Surveillance Audits – Required for Class IIa, IIb, and III medical devices.</li><li>Unannounced Audits (Every 3 Years) – Conducted randomly to ensure ongoing compliance.</li><li>Post-Market Surveillance (PMS) Reports – Required annually for high-risk devices and every two years for moderate-risk devices.</li><li>Performance Evaluation & Periodic Safety Updates – Required throughout the device lifecycle.</li></ul> Manufacturers must maintain continuous compliance with IVDR, ensuring ongoing risk management and performance monitoring.</ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b> 1. Conformity Assessment & CE Marking </b> <ul><li>Classify the device (Class I, IIa, IIb, III) based on risk level.</li><li>Conduct conformity assessment through an EU Notified Body.  </li><li>Obtain CE Marking for EU market approval.  </li></ul><b> 2. Clinical Evaluation & Evidence</b> <ul><li> Provide comprehensive clinical and analytical performance data.</li><li>Maintain Performance Evaluation Reports (PERs) & Periodic Safety Update Reports (PSURs).</li></ul><b> 3. Unique Device Identification (UDI) & EUDAMED Registration </b><ul><li>Label all IVD devices with a UDI for traceability. </li><li>Register devices in the EUDAMED database. </li></ul><b>4. Post-Market Surveillance (PMS) & Vigilance</b><ul><li>Monitor IVD devices post-market through PMS systems. </li><li>Report serious incidents to Competent Authorities.</li><li>submit Periodic Safety Update Reports (PSURs).</li></ul><b> 5. Quality Management System (QMS) & ISO 13485 Compliance</b><ul><li>Implement an ISO 13485-certified QMS for medical device manufacturing.</li><li>Ensure continuous process validation and risk management.</li></ul><b> 6. Labeling & Information Transparency</b> <ul><li>Provide patient-friendly labeling & instructions for use (IFU). </li><li>Ensure clear indications, warnings, and intended use information. </li><li>IVDR requires a lifecycle approach, meaning compliance must be maintained before, during, and after the IVD device is placed on the market.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official IVDR 2017/746 regulation and guidelines can be accessed at: <br><br>
              📌 Official Source:
   <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>Official IVDR 2017/746 Document (European Commission)</span>
    </li>
    <li>🔗 EU IVDR Official Link</li>
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>EUDAMED (EU IVD Database Registration & Compliance Portal) </span>
    </li>
    <li>🔗 EUDAMED Registration & Device Database</li>
    
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>Guidance on IVDR Compliance (EU Commission)</span>
    </li>
    <li>🔗 IVDR Compliance Guidance</li>
</ul>

         IVD device manufacturers should align IVDR compliance with ISO 13485 QMS and EU regulatory guidelines.
          
                `
            },
        ],
        tab3: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> The WEEE Directive 2012/19/EU aims to reduce environmental impact from discarded electrical and electronic equipment (EEE). It establishes guidelines for product lifecycle management, producer responsibility, and recycling targets for e-waste.</li><b>Key Objectives of MDR 2017/745:</b> <ul><li> Encourages eco-friendly disposal and recycling of electrical and electronic equipment. </li><li>Reduces landfill waste and promotes material recovery from discarded electronics.</li><li>Implements the Extended Producer Responsibility (EPR) model, requiring manufacturers to take responsibility for product disposal.</li><li>Supports the circular economy by promoting reuse and sustainable design in electronics.</li></ul> The WEEE Directive works alongside the EU RoHS Directive (Restriction of Hazardous Substances), ensuring safe disposal of electronic waste.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The European Commission (EC) is the primary regulatory authority overseeing MDR enforcement. </li><b> However, WEEE implementation is managed by:</b><ul><li>National Environmental Agencies – Each EU member state has a designated authority overseeing WEEE compliance and waste collection.</li><li>Producer Responsibility Organizations (PROs) – Organizations responsible for e-waste collection, recycling, and reporting. </li></ul> Failure to comply with WEEE can lead to regulatory fines, product bans, and legal penalties.</ul>" },
            { id: 3, title: "Who does this apply to?", description: " The WEEE Directive applies to all producers, importers, and distributors of electrical and electronic equipment (EEE) in the EU, including:  <br><br><b> Manufacturers of Electrical & Electronic Equipment (EEE) </b><ul><li> Importers & Distributors of EEE in the EU  </li><li>Retailers & Online Marketplaces Selling Electronic Devices </li><li>Producers Outside the EU (if selling into the EU via distributors or online sales) </li><li>Notified Bodies (NBs) conducting device certification </li></ul><b> Covered Product Categories (WEEE Scope)</b> <ul><li>Large household appliances (washing machines, refrigerators, air conditioners). </li><li>Small household appliances (vacuum cleaners, toasters, irons).</li><li>IT & telecommunications equipment (computers, mobile phones, printers, networking devices).</li><li>Consumer electronics (TVs, cameras, audio equipment, musical instruments). </li><li>Lighting equipment (fluorescent lamps, LED lights). </li><li>Electrical tools (drills, saws, lawnmowers). </li><li>Medical devices (excluding implanted and infected products).</li><li>Monitoring & control equipment (smoke detectors, thermostats).</li><li>Automatic dispensers (vending machines, water dispensers).</li></ul>If a product requires electricity to function, it likely falls under WEEE compliance." },
            { id: 4, title: "Is compliance mandatory?", description: `<div style="display: flex; align-items: flex-start; gap: 8px;">
    <span>✅</span> 
    <span>Yes, WEEE compliance is mandatory for all producers and distributors of electrical and electronic equipment (EEE) in the EU market.</span>
</div>

                <b> Consequences of Non-Compliance: </b><ul><li> Products cannot be legally marketed in the EU without MDR certification.</li><li>Regulatory penalties, product recalls, or market withdrawal.</li><li>Increased scrutiny from EU Competent Authorities & Notified Bodies.</li></ul>All companies selling electronic devices in the EU must ensure WEEE compliance to avoid legal consequences.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li><b>WEEE compliance audits depend on national requirements and producer activity:</b> </li><ul><li>Initial Conformity Assessment Audit – Conducted by a Notified Body (NB) before CE marking approval.</li><li>Annual Surveillance Audits – Required for Class IIa, IIb, and III medical devices.</li><li>Unannounced Audits (Every 3 Years) – Conducted randomly to ensure ongoing compliance.</li><li> Periodic On-Site Audits – Regulatory authorities may conduct random inspections to verify WEEE compliance.</li></ul> Producers should conduct regular internal audits to ensure continuous compliance with WEEE obligations." },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b> 1. Producer Registration in Each EU Member State </b> <ul><li>Manufacturers must register with the WEEE authority in every EU country they sell in.</li><li>Non-EU manufacturers must appoint an Authorized Representative (AR) for compliance.</li></ul><b> 2. Extended Producer Responsibility (EPR) </b><ul><li>Producers must finance the collection, recycling, and disposal of their products.</li><li> Membership in a Producer Responsibility Organization (PRO) is required in some EU states.</li></ul><b> 3. Marking & Labeling (WEEE Symbol) </b><ul><li>All covered devices must feature the WEEE crossed-out wheelie bin symbol ♻️.</li><li>Devices must contain recycling instructions & disposal guidelines.</li></ul> <b> 4. Waste Collection & Take-Back Programs</b><ul><li>Producers must organize and fund e-waste collection and recycling schemes. </li><li>Retailers may be required to offer in-store take-back of old devices.</li></ul> <b>5. Environmental Reporting & Compliance Documentation </b><ul><li> Producers must report annual sales, collection, and recycling rates. </li><li>Maintain compliance records for at least 5 years.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official WEEE Directive 2012/19/EU regulation and compliance guidelines can be accessed at: <br><br>
              📌 Official Source:
 <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>Official WEEE Directive (European Commission) EU WEEE Official Link</span>
    </li>
    
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>National WEEE Authorities in EU Member States</span>
    </li>
    <li> 🔗 List of National WEegistEE Rries</li>
    
    <li style="display: flex; align-items: center; gap: 8px;">
        📌 <span>EU WEEE Compliance Portal </span>
    </li>
    <li>🔗 WEEE Compliance & Registration</li>
</ul>

         Manufacturers should align WEEE compliance with the EU’s Circular Economy Action Plan and RoHS (Restriction of Hazardous Substances) Directive.
          
                `
            },
        ],
        tab4: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> HIPAA was enacted in 1996 to improve healthcare efficiency, ensure insurance portability, and protect patient data privacy. The regulation has several key rules that govern healthcare data protection: </li><b>Key Objectives of MDR 2017/745:</b> <ul><li>Privacy Rule (2003) – Establishes national standards for how Protected Health Information (PHI) should be used and disclosed.</li><li>Security Rule (2005) – Requires administrative, physical, and technical safeguards to protect electronic Protected Health Information (ePHI).</li><li>Breach Notification Rule (2009) – Mandates that organizations notify affected individuals, the government, and the media in the event of a data breach. </li><li>Enforcement Rule (2006) – Specifies penalties for HIPAA violations.</li><li>Omnibus Rule (2013) – Expands HIPAA compliance requirements to Business Associates (third-party vendors handling PHI).</li></ul>HIPAA is essential for safeguarding medical records, preventing data breaches, and ensuring patient privacy.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The U.S. Department of Health and Human Services (HHS) is the primary regulatory authority enforcing HIPAA compliance. <ul><li>HIPAA enforcement is managed by: </li><li>Office for Civil Rights (OCR): Responsible for investigating HIPAA violations and imposing fines.</li><li>Centers for Medicare & Medicaid Services (CMS): Oversees compliance for transactions, code sets, and insurance portability. </li><li>Federal Trade Commission (FTC): Regulates HIPAA compliance for mobile health apps and consumer health records. </li></ul> Failure to comply with HIPAA can lead to fines ranging from $100 to $1.5 million per violation.</ul>" },
            { id: 3, title: "Who does this apply to?", description: "<b>HIPAA applies to all organizations handling Protected Health Information (PHI), including: </b><ul><li>Covered Entities (CEs) </li><li>Healthcare Providers (hospitals, clinics, physicians, dentists, nursing homes).</li><li>Importers & Distributors in the EU supply chain</li><li>Healthcare Institutions Manufacturing Custom Devices.</li><li>Notified Bodies (NBs) conducting device certification </li></ul>Any entity processing, storing, or transmitting PHI must comply with HIPAA.</ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<div style="display: flex; align-items: flex-start; gap: 8px;">
    <span>✅</span> 
    <span>Yes, HIPAA compliance is mandatory for all Covered Entities and Business Associates handling Protected Health Information (PHI).</span>
</div>
<b> Consequences of Non-Compliance:</b> <ul><li> Financial penalties up to $1.5 million per year for repeated violations. </li><li>Civil lawsuits from affected individuals in case of data breaches.</li><li>Increased scrutiny from EU Competent Authorities & Notified Bodies.</li></ul>HIPAA compliance is crucial for avoiding legal risks, ensuring patient trust, and maintaining regulatory approval.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> HIPAA does not mandate regularly scheduled audits, but compliance reviews and risk assessments are required:</li><ul><li>Annual HIPAA Security Risk Assessment (SRA) – Required under the Security Rule for Covered Entities & Business Associates.</li><li>OCR Random Compliance Audits – The HHS Office for Civil Rights (OCR) conducts random audits to ensure compliance.</li><li>Post-Breach Audits – Organizations suffering a data breach or security incident may face OCR investigations.</li><li>Third-Party Audits (Recommended) – Many healthcare organizations perform annual third-party HIPAA audits to ensure compliance. </li></ul>Best Practice: Organizations should conduct continuous monitoring, security risk assessments, and employee training to prevent violations.</ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>1.</span><b> HIPAA has three main compliance categories that organizations must follow:</b><ul><li>Administrative Safeguards (Security Management Policies & Risk Assessments)</li><li>Conduct an annual risk assessment to identify security vulnerabilities.</li><li>Develop and implement policies for handling PHI securely. </li><li>Appoint a HIPAA Compliance Officer. </li><li>Provide security awareness training to employees.</li></ul><b> 2. Physical Safeguards (Facility & Device Security) </b><ul><li>Control physical access to facilities storing PHI.</li><li>Implement workstation and device security policies.</li><li>Secure electronic devices (laptops, mobile devices, cloud storage).</li></ul><b> 3. Technical Safeguards (Data Protection & Cybersecurity Controls) </b><ul><li>Encrypt PHI stored and transmitted electronically. </li><li>Implement access control and authentication mechanisms.</li><li>Deploy audit logs and security monitoring tools. </li><li>Use firewalls, antivirus software, and intrusion detection systems.</li></ul> <b>4. HIPAA Privacy Rule (PHI Protection & Patient Rights) </b><ul><li>Allow patients to access and request corrections to their health records.</li><li>obtain patient consent before sharing PHI for non-treatment purposes.</li><li>Establish procedures for securely disposing of PHI.</li></ul><b> 5. Breach Notification Rule (Incident Response & Reporting) </b><ul><li> Notify affected individuals within 60 days of a data breach.</li><li>Report breaches affecting 500+ individuals to OCR and media outlets.</li><li>Develop an incident response plan to mitigate future risks.</li></ul>HIPAA compliance requires a combination of security policies, risk assessments, staff training, and cybersecurity measures.</ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official HIPAA regulation and compliance guidelines can be accessed at: <br><br>
              📌 Official Source:
    <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>HIPAA Privacy, Security, and Breach Notification Rules (HHS)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>HIPAA Official Regulation</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>OCR HIPAA Enforcement & Compliance Portal</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>OCR HIPAA Compliance</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>Guidance on MDR Compliance (EU Commission)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>MDR Compliance Guidance</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>HIPAA Security Risk Assessment (HHS Toolkit)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>Security Risk Assessment (SRA) Tool</span>
    </li>
</ul>

Organizations should align HIPAA compliance with cybersecurity frameworks like NIST, ISO 27001, and HITRUST.
          
                `
            },
        ],
        tab5: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> 21 CFR Part 11 – Electronic Records & Signatures </li><b> The regulation focuses on:</b><ul><li>Governs the use of electronic records and electronic signatures in regulated industries.</li><li>Ensures data integrity, security, and traceability in FDA-regulated environments.</li><li>21 CFR Part 820 – Quality System Regulation (QSR)</li><li>Establishes requirements for the design, production, and post-market surveillance of medical devices.</li><li>Ensures medical devices are safe, effective, and meet quality standards.</li></ul>Both regulations ensure compliance with Good Manufacturing Practices (GMP) for pharmaceuticals, biotechnology, and medical devices.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The U.S. Food and Drug Administration (FDA) is the regulatory authority responsible for enforcing 21 CFR Part 11 & Part 820 compliance.</li><ul><li>FDA compliance is monitored through:  </li><li>FDA Inspections & Audits – Conducted to verify compliance with data integrity and device quality regulations.</li><li>Warning Letters & Enforcement Actions – Issued for non-compliance, leading to product recalls or facility shutdowns.</li><li>Good Manufacturing Practices (GMP) Audits – Ensuring adherence to quality control standards in production facilities.</li><li>Failure to comply with FDA regulations can result in penalties, recalls, or restricted product approvals.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: " <b>21 CFR Part 11 (Electronic Records & Signatures) Applies To:  </b><ul><li> Pharmaceutical Companies (Manufacturers, Research Labs). </li><li> Medical Device Manufacturers & Software Providers.</li><li>Biotechnology & Life Sciences Companies.</li><li>Contract Research Organizations (CROs) handling clinical trials.</li><li>Electronic Health Records (EHR) Providers & Data Processing Firms.</li></ul> <b> 21 CFR Part 820 (Medical Device Quality) Applies To:</b> <ul><li> Medical Device Manufacturers (Domestic & Foreign Selling in the U.S.). </li><li> Component & Material Suppliers for Medical Devices. </li><li>Contract Manufacturers & Distributors of Medical Equipment. </li><li>Diagnostic & In Vitro Device Manufacturers.</li></ul> Any company selling pharmaceuticals or medical devices in the U.S. must comply with these FDA regulations.</ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px; display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>Yes, compliance with 21 CFR Part 11 & Part 820 is mandatory for all companies selling pharmaceuticals, medical devices, or biologics in the U.S.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; ">
        <span style="font-size: 18px;">🚨</span>
        <span>FDA Warning Letters & Product Recalls – Immediate corrective action required.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">🚨</span>
        <span>Facility Shutdowns & Import Bans – Non-compliant products may be blocked from the U.S. market.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">🚨</span>
        <span>Financial Penalties & Legal Consequences – Companies may face fines or lawsuits.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; ">
        <span style="font-size: 18px;">💡</span>
        <span>Failure to comply with FDA regulations can lead to severe legal and financial repercussions.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Routine FDA Inspections (Every 2 Years) – For manufacturers exporting or distributing medical devices in the U.S.:</li><ul><li>Surprise Audits (Anytime) – FDA can conduct unannounced audits for compliance verification.</li><li>Internal Quality Audits (Annually Recommended) – Manufacturers should perform internal GMP audits to ensure continuous compliance.</li><li>Post-Market Surveillance Reviews – Manufacturers must report adverse events and conduct product safety assessments.</li></ul><li> Medical device and pharma companies should maintain ongoing audit readiness to avoid regulatory actions.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span><b> 21 CFR Part 11 – Electronic Records & Signatures  </b><ul><li> User Authentication & Access Controls – Secure login credentials for authorized personnel.</li><li>Audit Trails & Data Integrity – Tracks changes to electronic records with timestamps.</li><li>Electronic Signatures Compliance – Ensures legally binding approvals in electronic systems.</li><li>Data Encryption & Security Controls – Protects patient and medical device data.</li><li>Software Validation & Compliance – Ensures all electronic systems meet FDA validation requirements. </li></ul><b> 21 CFR Part 820 – Quality System Regulation (QSR) </b><ul><li>Design Controls & Risk Management – Verification and validation of medical device design. </li><li>Corrective & Preventive Actions (CAPA) – System for addressing product defects.</li><li>Production & Process Controls – Ensures quality throughout the manufacturing process.</li><li>Recordkeeping & Documentation – Detailed records of product testing, design, and production.</li><li>Post-Market Surveillance & Reporting – Tracking safety incidents and adverse events.</li></ul>Medical device manufacturers must implement a Quality Management System (QMS) aligned with ISO 13485 for FDA compliance." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official FDA regulations for 21 CFR Part 11 & 21 CFR Part 820 can be accessed at: <br><br>
              📌 Official Source:
   <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>21 CFR Part 11 – Electronic Records & Signatures (FDA)</span>
    </li>
    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span>🔗</span>
        <span>FDA Part 11 Official Regulation</span>
    </li>

    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>21 CFR Part 820 – Medical Device Quality System Regulation (FDA)</span>
    </li>
    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span>🔗</span>
        <span>FDA Part 820 Official Regulation</span>
    </li>

    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>FDA Compliance & Enforcement Portal</span>
    </li>
    <li style="display: flex; align-items: flex-start; margin-top: 12px;">
        <span>🔗</span>
        <span>FDA Warning Letters & Compliance Actions</span>
    </li>
</ul>
<br>
         Companies should align FDA compliance with ISO 13485 QMS and Good Manufacturing Practices (GMP).
                `
            },
        ],
        tab6: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> The Digital Personal Data Protection (DPDP) Act, 2023 is an Indian legislation designed to regulate the collection, processing, storage, and protection of personal data. It aims to safeguard individuals' privacy rights while ensuring that entities processing personal data adhere to stringent security and governance measures. </li><b> The regulation focuses on:</b><li> In the healthcare sector, the DPDP Act applies to the processing of patients' personal and health-related data by hospitals, clinics, laboratories, pharmaceutical companies, and digital health platforms.</li> <b>Key Objectives of MDR 2017/745:</b> <ul><li>Strengthens pre-market and post-market surveillance for medical devices. </li><li>Introduces stricter clinical evidence requirements for device safety.</li><li>Enhances Unique Device Identification (UDI) for traceability. </li><li>Implements rigorous reporting mechanisms for adverse events.</li><li>Improves market oversight through Notified Body (NB) audits.</li></ul> MDR applies to all medical devices, including software, implants, and diagnostic tools, ensuring a high level of health protection for EU patients.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Data Protection Board of India (DPBI), established under the DPDP Act, is the primary regulatory authority overseeing compliance and enforcement. </li><b> However, compliance is implemented and monitored by the following entities:</b> <ul><li> Ministry of Electronics and Information Technology (MeitY) – Develops rules and policies under the DPDP Act. </li><li>Ministry of Health and Family Welfare (MoHFW) – Regulates healthcare data protection policies </li></ul> Failure to comply with the DPDP Act can result in financial penalties and legal action by the DPBI.</ul>" },
            { id: 3, title: "Who does this apply to?", description: " The DPDP Act applies to all entities processing personal data, including:  <ul><li> Data Fiduciaries (Organizations handling patient data)</li><li>Hospitals, Clinics, and Healthcare Providers </li><li>Importers & Distributors in the EU supply chain </li><li>Telemedicine and Digital Health Platforms</li><li>Health Insurance Companies</li><li>Diagnostic Labs and Pathology Centers </li><li>Pharmaceutical Companies & Research Institutes.</li><li>Data Processors (Third-Party Service Providers)</li><li>Cloud Service Providers & IT Vendors handling Health Data</li><li>Medical Billing & Payment Processing Companies</li><li>Electronic Health Record (EHR) Software Providers</li></ul>Any organization handling patient health data must comply with the DPDP Act. " },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start; position: relative; top: 5px;">✅</span>
        <span>Yes, compliance with the DPDP Act is mandatory for all healthcare providers, digital health companies, and related entities processing personal data.</span>
    </li>
</ul>

                <b> Consequences of Non-Compliance:</b> <ul><li> Products cannot be legally marketed in the EU without MDR certification. </li><li> Regulatory penalties, product recalls, or market withdrawal.</li><li>Increased scrutiny from EU Competent Authorities & Notified Bodies.</li><li> Healthcare organizations must establish strict compliance programs to protect patient data and avoid regulatory penalties.</li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> The DPDP Act does not specify exact audit frequencies, but mandates that healthcare entities implement periodic security assessments based on risk levels. </li><b> Recommended Audit Frequency for Healthcare Organizations: </b><ul><li>Annual Security Audit & Risk Assessment – Required for hospitals, telemedicine platforms, and insurance companies.</li><li>Quarterly Data Privacy & Compliance Review – For large-scale data fiduciaries processing high-risk patient data.</li><li>Periodic Unannounced Audits – The Data Protection Board of India (DPBI) may conduct surprise audits in case of suspected non-compliance.</li><li>Breach Incident Investigation Audits – Required if a data breach occurs, with reports submitted to authorities. </li></ul><li> Healthcare organizations should integrate DPDP compliance with HIPAA, ISO 27001, and other global data security frameworks.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> The DPDP Act outlines critical compliance obligations for healthcare providers, including: <br><br><b> 1. Data Collection & Consent Management </b><ul><li>Obtain explicit patient consent before collecting or processing personal health data.</li><li>Ensure consent is informed, voluntary, and revocable at any time.</li></ul><b> 2. Clinical Evaluation & Evidence</b> <ul><li>Collect only essential medical data required for treatment or services.</li><li>Prohibit excessive data collection without valid healthcare reasons.</li></ul><b>3. Data Security & Cyber Resilience</b> <ul><li>Encrypt health records & implement strong access controls. </li><li>Deploy security monitoring systems to detect unauthorized access.</li><li>Ensure HIPAA-compliant cloud storage for electronic health records (EHRs).</li></ul><b> 4. Data Subject Rights & Grievance Redressal</b><ul><li>Allow patients to access, correct, and delete their medical data </li><li>Set up a grievance mechanism for data-related complaints. </li></ul><b>5. Breach Notification & Incident Response </b><ul><li>Report any data breach to the Data Protection Board (DPBI) immediately.</li><li>Notify affected patients within a reasonable timeframe about compromised data.</li></ul><b> 6. Data Localization & Storage Compliance</b> <ul><li>Certain categories of personal data must be stored within India.</li><li>Comply with government-specified cross-border data transfer restrictions.</li></ul>💡 Healthcare providers must integrate DPDP compliance with the National Digital Health Mission (NDHM) data protection policies." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official DPDP Act, 2023 and compliance guidelines can be accessed at: <br><br>
              📌 Official Source:
    <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>Digital Personal Data Protection Act, 2023 (MeitY Official Portal)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>DPDP Act Official Link</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>Ministry of Health & Family Welfare (MoHFW) – Healthcare Data Protection Guidelines</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>MoHFW Data Security Framework</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>Data Protection Board of India (DPBI) Compliance Portal</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>DPBI Compliance & Reporting</span>
    </li>
</ul>

        Healthcare organizations should align DPDP compliance with other regulatory frameworks such as HIPAA, ISO 27701, and NHA’s ABDM (Ayushman Bharat Digital Mission). 
                `
            },
        ],
        tab7: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> Good Manufacturing Practices (GMP) is a globally recognized regulatory framework that ensures the safety, quality, and efficacy of pharmaceuticals, medical devices, food, and cosmetics.</li><b> GMP regulations cover:</b><ul><li>Manufacturing processes – Ensuring consistency and quality in production.</li><li>Facility and equipment standards – Maintaining hygienic and contamination-free environments.</li><li>Product testing and quality control – Preventing defective or harmful products from reaching consumers.</li><li> Enhances Unique Device Identification (UDI) for traceability. </li><li>Implements rigorous reporting mechanisms for adverse events.</li><li>Improves market oversight through Notified Body (NB) audits.</li></ul>GMP is essential for protecting consumer health and ensuring product safety across multiple industries." },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> GMP regulations are enforced by various national and international regulatory agencies, including:</li><ul><li>U.S. Food and Drug Administration (FDA) – Oversees GMP compliance in the United States.</li><li>European Medicines Agency (EMA) – Enforces EU GMP guidelines across European Union member states.</li><li>World Health Organization (WHO GMP) – Provides global GMP standards for pharmaceutical manufacturers.</li><li>Central Drugs Standard Control Organization (CDSCO – India) – Regulates GMP compliance for Indian pharmaceutical and medical device companies.</li><li>Pharmaceutical Inspection Co-operation Scheme (PIC/S) – Establishes GMP harmonization across multiple countries.</li></ul><li>Manufacturers must comply with GMP requirements in each country where they market their products.</li>" },
            { id: 3, title: "Who does this apply to?", description: "GMP compliance applies to all companies involved in the production, testing, and distribution of regulated products, including: <ul><li>Pharmaceuticals & Biotech Companies </li><li> Drug Manufacturers (APIs, Finished Dosage Forms, Excipients)</li><li>Biotechnology & Biopharmaceutical Companies </li><li>Vaccine Manufacturers </li><li>Medical Devices & Diagnostics </li><li>Medical Device & In Vitro Diagnostic (IVD) Manufacturers</li><li>Sterile Products & Implantable Devices Producers </li><li>Food & Cosmetics Industry</li><li>Nutraceuticals & Dietary Supplement Manufacturers </li><li>Cosmetics & Personal Care Product Manufacturers </li><li>Contract Manufacturing & Testing Laboratories </li><li>Third-Party Manufacturers producing regulated products. </li><li>Quality Control (QC) & Analytical Testing Laboratories. </li></ul> Any company involved in the manufacturing or quality testing of these products must comply with GMP regulations." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Yes, GMP compliance is mandatory for companies manufacturing pharmaceuticals, medical devices, food, and cosmetics in most countries worldwide.</span>
    </li>

    <li style="margin-top: 12px;">
        <b>Consequences of Non-Compliance:</b>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 25px;">
        <span>🚨</span>
        <span>Product Recalls & Market Bans – Regulators can halt sales of non-compliant products.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 25px;">
        <span>🚨</span>
        <span>Regulatory Fines & Legal Penalties – Companies may face significant financial penalties.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 25px;">
        <span>🚨</span>
        <span>Facility Shutdowns – Severe GMP violations may result in the closure of manufacturing sites.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; margin-left: 25px;">
        <span>🚨</span>
        <span>Loss of Market Authorization – Non-compliance can lead to revoked licenses and restricted access to global markets.</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        
        <span>Strict adherence to GMP is necessary to maintain regulatory approvals and protect public health.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> GMP compliance requires regular audits and inspections to ensure adherence to quality standards. </li> Typical Audit & Inspection Frequency:<ul><li>Regulatory GMP Inspections (Every 1-3 Years) – Conducted by FDA, EMA, CDSCO, or WHO.</li><li> Unannounced Audits (Anytime) – Regulatory bodies may conduct surprise inspections.</li><li>Internal GMP Audits (At least Annually) – Companies must perform self-audits to ensure continuous compliance. </li><li>Supplier Audits (Annually or As Required) – Manufacturers must audit their raw material suppliers and contract manufacturers.</li></ul><li>Regular audits help identify compliance gaps and prevent regulatory violations.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> GMP compliance consists of several key requirements to ensure product quality, safety, and efficacy:  <br><br><b>1. Facility & Equipment Controls </b><ul><li> Maintain hygienic manufacturing environments to prevent contamination. </li><li>Ensure equipment is regularly calibrated, cleaned, and validated.</li></ul><b>2. Raw Material & Supplier Quality Management</b><ul><li>Source raw materials only from approved and audited suppliers.</li><li>Implement strict quality control testing for incoming materials.</li></ul><b> 3. Production & Process Control </b><ul><li> Use validated manufacturing processes to ensure product consistency.<li>Establish Standard Operating Procedures (SOPs) for every process.</li></ul><b> 4. Quality Control (QC) & Laboratory Testing</b> <ul><li>Perform batch testing and release by a qualified Quality Assurance (QA) team.</li><li>Maintain stability testing data to ensure product shelf-life compliance.</li></ul><b> 5. Documentation & Recordkeeping</b> <ul><li>Maintain detailed batch records and traceability of every product.</li><li>Implement Good Documentation Practices (GDP) to ensure data integrity.</li></ul><b>6. Personnel Training & Hygiene </b><ul><li>Ensure employees receive continuous GMP training.</li><li>Enforce hygiene policies for personnel working in cleanrooms and production areas.</li></ul><b> 7. Complaint Handling & Recall Procedures</b><ul><li>Establish Adverse Event & Product Recall Systems.</li><li>Implement Corrective & Preventive Actions (CAPA) to address quality issues.</li></ul> 💡 GMP compliance ensures that products are consistently manufactured to meet global quality and safety standards." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official GMP guidelines and regulations can be accessed at: <br><br>
              📌 Official Source:
<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>FDA Current Good Manufacturing Practice (cGMP) Regulations</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>FDA cGMP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>EU GMP Guidelines (European Medicines Agency - EMA)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px; ">
        <span>🔗</span>
        <span>EU GMP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>WHO GMP Guidelines (World Health Organization)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>WHO GMP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>CDSCO India GMP Regulations (Schedule M - Drugs and Cosmetics Act)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>CDSCO GMP Guidelines</span>
    </li>
</ul>

   Companies should integrate GMP compliance with ISO 13485 (Medical Devices), ICH Q7 (APIs), and HACCP (Food Safety) standards.
                `
            },
        ],
        tab8: [

            { id: 1, title: " 	What is this regulation?", description: "<ul><li> Good Clinical Practice (GCP) is an international ethical and scientific quality standard for designing, conducting, recording, and reporting clinical trials involving human participants.</ul><b> GCP ensures that:</b><ul><li> Clinical trial data is credible, accurate, and reliable.</li><li>Rights, safety, and confidentiality of trial participants are protected.</li><li>Regulatory approvals and ethical guidelines are followed for drug/device testing.</li></ul>GCP is applicable to all phases of clinical research (Phase I-IV) involving pharmaceuticals, medical devices, biologics, and vaccines.<br><br> GCP compliance is essential for global drug and medical device approvals.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>GCP compliance is enforced by global and national regulatory authorities, including: </li><ul><li>International Council for Harmonisation (ICH-GCP) – Global standard for GCP. </li><li>U.S. Food and Drug Administration (FDA) – Regulates GCP under 21 CFR Parts 50, 54, 56, and 312  </li><li>European Medicines Agency (EMA) – Enforces EU Clinical Trial Regulation (CTR) 536/2014. </li><li>Central Drugs Standard Control Organization (CDSCO – India) – Regulates GCP in India under Schedule Y of the Drugs and Cosmetics Act.</li><li>World Health Organization (WHO-GCP) – Provides global ethical guidelines for clinical trials.</li></ul>All clinical trials must be conducted under the supervision of an ethics committee and regulatory authority approval." },
            { id: 3, title: "Who does this apply to?", description: "GCP compliance applies to all organizations and individuals involved in clinical research, including:<ul><li> Clinical Trial Sponsors </li><li> Pharmaceutical Companies & Biotech Firms</li><li>Medical Device Manufacturers & In Vitro Diagnostic (IVD) Developers</li><li>Clinical Trial Conducting Bodies</li><li>Contract Research Organizations (CROs)</li><li>Hospitals & Clinical Trial Sites </li><li>Investigator-Initiated Trials (IITs) </li><li>Clinical Research Personnel </li><li>Principal Investigators (PIs) & Sub-Investigators </li><li>Ethics Committees (IRBs – Institutional Review Boards) </li><li>Clinical Research Associates (CRAs), Coordinators (CRCs), and Pharmacovigilance Teams </li></ul> Any entity or professional involved in human clinical trials must comply with GCP standards." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Yes, GCP compliance is mandatory for all clinical trials involving human participants, investigational drugs, and medical devices.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        <span>🚨</span>
        <span>Clinical trial rejection or suspension</b> by regulatory authorities.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🚨</span>
        <span>Legal liability and financial penalties.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🚨</span>
        <span>Data exclusion</b> from regulatory submissions (e.g., FDA, EMA, CDSCO).</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🚨</span>
        <span>Ethical violations leading to research bans.</span>
    </li>

    <li style="display: flex; align-items: flex-start; gap: 12px; margin-top: 12px;">
        
        <span>Failure to comply with GCPcan result in regulatory actions that delay drug or device approvals.</span>
    </li>
</ul>
` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> GCP compliance audits depend on trial risk level, regulatory requirements, and sponsor policies. </li><ul><li> Typical GCP Audit Frequency: </li><li> Regulatory Inspections (Random & Risk-Based) – FDA, EMA, CDSCO, and WHO can conduct surprise audits anytime.</li><li>Annual Internal GCP Audits – Sponsors and CROs conduct internal audits for trial sites.</li><li>Trial-Specific Audits (Pre-Approval & Post-Approval Reviews) – Required before submitting clinical trial data for approval.</li><li>Ethics Committee Audits (Annually or Per Trial Phase) – Institutional Review Boards (IRBs) perform regular site audits.</li></ul>Clinical trial sponsors must ensure continuous monitoring and periodic audits to maintain GCP compliance.</ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span> GCP compliance includes scientific, ethical, and quality control standards to ensure safe and reliable clinical research. <br><br><b>1. Ethics & Participant Protection </b><ul><li> Informed Consent Process – Patients must provide voluntary, well-informed consent before trial participation.</li><li>Ethics Committee/IRB Oversight – Trials must be approved and monitored by an independent ethics board.</li></ul><b>2. Investigator & Site Responsibilities</b><ul><li>Principal Investigators (PIs) must be qualified medical professionals.</li><li>Trial sites must follow approved study protocols and reporting requirements.</li></ul><b> 3. Trial Design & Conduct Standards</b> <ul><li>Clinical trials must follow pre-approved study protocols.</li><li>Adverse events and safety data must be accurately recorded and reported.</li></ul><b> 4. Data Integrity & Recordkeeping </b><ul><li>Maintain accurate, complete, and verifiable clinical trial records.</li><li>Use electronic data capture (EDC) systems following 21 CFR Part 11 compliance.</li></ul><b>5. Drug & Device Accountability</b> <ul><li>Investigational drugs and devices must be stored securely and documented properly.</li><li>All clinical trial materials must be tracked to prevent unauthorized use.</li></ul><b>6. Post-Study Obligations </b><ul><li>Final clinical trial reports must be submitted to regulatory agencies.</li><li>Results should be published in public databases (e.g., ClinicalTrials.gov, EU-CTR).</li></ul>💡 GCP compliance ensures patient safety, ethical research conduct, and regulatory acceptance of trial results." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official GCP regulations and compliance guidelines can be accessed at: <br><br>
              📌 Official Source:
  <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>ICH E6(R2) Good Clinical Practice Guidelines (International Council for Harmonisation - ICH)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>ICH GCP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>FDA GCP Guidelines (21 CFR Parts 50, 54, 56, and 312)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>FDA GCP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>EU GCP (European Medicines Agency – EMA)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>EMA GCP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>WHO GCP Guidelines (World Health Organization)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>WHO GCP Official Link</span>
    </li>

    <li style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
        <span style="font-size: 18px;">📌</span>
        <span>CDSCO India GCP Guidelines (Schedule Y - Drugs and Cosmetics Act)</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>🔗</span>
        <span>CDSCO GCP Guidelines</span>
    </li>
</ul>

Clinical research organizations should integrate GCP compliance with GDPR (EU), HIPAA (U.S.), and local data privacy laws.
          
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
        <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}>HEALTHCARE INDUSTRY</h1>
    </div>
        <div style={{ marginTop: '100px' }}>
            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}>Regulatory </span>  compliance services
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
                        
                        MDR – EU’s Medical Device Regulation (MDR 2017/745)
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
                        IVDR – EU’s In Vitro Diagnostic Medical Device Regulation (IVDR 2017/746)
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
                        WEEE – EU’s Waste Electrical and Electronic Equipment (WEEE) Directive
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
                        HIPPA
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
                        FDA Regulations (21 CFR Part 11/820)
                    </button>
                    {/* <button
                        style={{
                            ...styles.tabButton,
                            ...(window.innerWidth <= 768 ? styles.mobileTabButton : {}),
                            ...(activeTab === "tab5" ? styles.activeTabButton : {}),
                        }}
                        onClick={() => handleTabClick("tab5")}
                   className="tab-button-width"
                   >
                        CMDCA – Canada’s Medical Devices Conformity Assessment System
                    </button> */}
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
                        DPDP Act 2023 – India’s Digital Personal Data Protection Act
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
                        GMP – Good Manufacturing Practices (GMP) Compliance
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
                        GCP – Good Clinical Practices (GCP) Compliance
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
                    <div className="list-tab data-list-tab" style={{ width: "100%", padding: 0,  gap: "20px", flexWrap: "wrap" }}>
                        {tabContent[activeTab].map(({ id, title, description }, index) => (
                            <div key={id} className="mb-3" style={{ width: "100%",  flexWrap: "wrap", }}>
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
        </div>
    );
};

export default DocumenHealthonetab;
