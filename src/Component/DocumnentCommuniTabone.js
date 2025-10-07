import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const DocumnentCommuniTabone = () => {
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
            flexDirection: "column",
            borderRight: "1px solid #fff",
            // height: "400px",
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

            { id: 1, title: " 	What is the Telecommunications (Telecom Cyber Security) Rules, 2024?", description: "<ul><li> The Telecommunications (Telecom Cyber Security) Rules, 2024 is a set of regulatory guidelines issued by the Department of Telecommunications (DoT), Government of India, aimed at strengthening cybersecurity measures within India's telecom sector.</li><li>These rules require telecom entities to implement robust security protocols, conduct regular cybersecurity audits, and provide real-time reporting of security incidents. The objective is to protect telecommunication networks, infrastructure, and services from cyber threats, ensuring national security and user privacy.</li><li>The regulations introduce mandatory compliance requirements, covering data security, network monitoring, cyber incident reporting, and telecom equipment security.</li><b> 📌 Key Focus Areas:</b><ul><li>Protecting telecom networks from cyberattacks, hacking, and espionage.</li><li>Mandating telecom operators to enhance security measures and conduct regular risk assessments.</li><li>Requiring real-time incident reporting and close coordination with law enforcement agencies.</li><li>Enhancing supply chain security to prevent security threats from imported telecom equipment.</li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Department of Telecommunications (DoT) under the Ministry of Communications, Government of India is the primary regulatory authority responsible for issuing and enforcing these regulations.</li>📌 Related Authorities Supporting Implementation:<ul><li>Indian Computer Emergency Response Team (CERT-In) – Handles cybersecurity incident reporting and response.</li><li>National Cyber Security Coordinator (NCSC) – Develops national-level cyber defense strategies.</li><li>Telecom Regulatory Authority of India (TRAI) – Provides policy recommendations and operational oversight.</li><li>National Critical Information Infrastructure Protection Centre (NCIIPC) – Protects critical telecom infrastructure.</li></ul><b> 📌 Official Website for Regulations: </b><br> 🔗 DoT - Telecom Cyber Security Rules 2024" },
            { id: 3, title: "Who does this apply to?", description: " The regulations apply to all telecom-related entities operating in India, including: <ul><li> Telecom Operators & Service Providers  <ul><li> Mobile Network Operators (Jio, Airtel, Vodafone-Idea, BSNL) </li><li> Internet Service Providers (ISPs)</li><li>Telecom Infrastructure Providers (Tower & Network Infrastructure companies)</li></ul><li> Telecommunication Equipment Manufacturers & Importers<ul><li>Companies involved in manufacturing, supplying, or importing telecom network equipment (e.g., Huawei, Nokia, Ericsson, Samsung, Cisco).</li><li>Telecom hardware manufacturers for 5G, broadband, routers, and networking devices.</li></ul></li><li> Telecom Security & Network Monitoring Organizations<ul><li>Cybersecurity service providers offering threat intelligence, network monitoring, and risk assessment services.</li></ul></li><li> Emerging Technologies & New-Age Telecom Sectors<ul><li>5G & IoT infrastructure developers managing connected devices.</li><li>Cloud telephony and VoIP services handling call routing and virtual communication.</li></ul></li></li>In summary, any entity involved in telecom services, network management, telecom security, or equipment manufacturing falls under this regulation. " },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span  display: inline-block; text-align: flex-start;">✅</span>
        <span>Yes, compliance with these regulations is mandatory for all applicable telecom entities.</span>
    </li> </ul><b> 📌 Non-compliance consequences:</b>  <ul><li> Fines & Penalties: Companies violating cybersecurity norms may face financial penalties. </li><li> Service Restrictions: Telecom providers that fail to implement security measures could be banned from operating.</li><li> License Revocation: The DoT may revoke operating licenses for serious violations.</li><li>Legal Action: In extreme cases, telecom firms may face legal consequences under the IT Act, 2000. </li></ul>Key Takeaway: Every telecom entity must ensure strict adherence to cybersecurity standards, with DoT monitoring their compliance through audits and enforcement actions.` },
            { id: 5, title: "How often is an audit required?", description: "📌 Mandatory Audits for Telecom Entities: <br> The rules mandate that telecommunication providers undergo periodic cybersecurity audits to assess and enhance their security infrastructure.<ul><li> Internal Security Audit </li><li>Self-assessment by telecom companies</li><li>Quarterly (Every 3 months)</li><li>External Cybersecurity Audit </li><li>Certified cybersecurity firms approved by DoT Annually</li><li>Forensic Audit </li><li>Government-authorized auditors</li><li>After major security breaches</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span>The Telecom Cyber Security Rules, 2024 introduce the following critical mandates: <ul><li> Cybersecurity Incident Reporting <ul><li>All cyber incidents must be reported to the government within 6 hours of detection.</li><li> A detailed incident impact report must be submitted within 24 hours.</li></ul><li>Appointment of a Chief Telecommunication Security Officer (CTSO) <ul><li>Each telecom company must appoint a CTSO who is an Indian citizen and resident.</li><li>The CTSO is responsible for ensuring cybersecurity compliance and reporting issues to the company's board of directors.</li></ul><li>Telecom Equipment Security & Supply Chain Protection <ul><li>All imported telecom equipment (e.g., 5G hardware, networking devices) must be registered with the government.</li><li>Telecom operators must ensure that their infrastructure is free from cybersecurity risks related to foreign equipment.</li></ul><li> Security Operations Centre (SOC) Setup <ul><li>Telecom firms must establish Security Operations Centres (SOCs) to monitor cyber threats 24/7.</li><li>SOCs will provide real-time defense mechanisms against cyberattacks. </li></ul><li> Data Sharing & National Security Compliance<ul><li>Telecom operators must share network traffic data with government authorities upon request.</li><li>The government may direct telecom providers to establish data collection and processing infrastructure.</li></ul></li></ul>Key Takeaway: Telecom firms must adopt strict cybersecurity frameworks, implement security monitoring systems, and ensure compliance with DoT cybersecurity policies." },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `You can access the official regulation on the Department of Telecommunications (DoT) website: <br><br>
              📌 Official Source:
<br>
              🔗 DoT - Telecom Cyber Security Rules 2024

               
                `
            },
            {
                id: 8,
                title: "What are the implications for the Indian Communications Sector?",
                description: `The Telecommunications (Telecom Cyber Security) Rules, 2024 will have major implications for India's telecom industry:  <br><br>
              <ul><li>Stronger Cybersecurity Framework for Indian Telecom Infrastructure</li>

             <ul><li> These rules will help protect telecom networks from cyberattacks, hacking, and data breaches.</li><li> Mandatory 24/7 Security Operations Centres (SOCs) will ensure real-time monitoring of cyber threats.</li></ul>
 
            <li>Compliance Burden on Telecom Companies <ul><li> Telecom providers must invest in cybersecurity teams, advanced monitoring tools, and regulatory reporting frameworks.</li><li>Smaller telecom operators may face financial stress due to the cost of compliance.</li></ul></li><li>  Strengthened National Security & Data SovereigntyThe government will have better control over telecom security and data protection.</li></ul> Final Takeaway: <br> The Telecom Cyber Security Rules, 2024, are a significant step towards securing India's communication networks. However, they also introduce operational and financial challenges for telecom companies
               
                `
            },


        ],
        tab2: [

            { id: 1, title: "  	What are the NCIIPC Guidelines?", description: "<ul><li>The National Critical Information Infrastructure Protection Centre (NCIIPC) Guidelines are a set of directives issued by the NCIIPC to safeguard India's Critical Information Infrastructure (CII). These guidelines provide best practices, controls, and procedures to protect vital computer resources whose compromise could have a debilitating impact on national security, economy, public health, or safety. </li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The National Critical Information Infrastructure Protection Centre (NCIIPC), established under Section 70A of the Information Technology Act, 2000 (amended in 2008), is the designated national nodal agency responsible for the protection of CII in India. It operates under the National Technical Research Organisation (NTRO), which is part of the Prime Minister's Office (PMO).</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "The NCIIPC Guidelines apply to organizations identified as operating Critical Information Infrastructure across various sectors, including: <ul><li>Power & Energy </li><li>Banking, Financial Services & Insurance </li><li>Telecom  </li><li>Transport </li><li>Government</li><li>Strategic & Public Enterprises</li></ul> Organizations within these sectors are required to implement the guidelines to ensure the security and resilience of their critical infrastructures. " },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Yes, compliance with the NCIIPC Guidelines is mandatory for organizations designated as operating Critical Information Infrastructure. The guidelines represent the initial regulatory framework requiring mandatory adherence by all responsible entities to protect against cyber threats.</span>
    </li>  ` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Organizations with Protected Systems are required to conduct regular audits as part of their Information Security Management System (ISMS). Specifically, a validation assessment of the Protected System must be carried out every two years. Additionally, internal and external information security audits should be conducted periodically in accordance with the ISMS.</li></ul> " },
            { id: 6, title: "What are the key requirements?", description: "<ul><li>Establishment of an Information Security Steering Committee (ISSC): Organizations must form an ISSC chaired by the Chief Executive Officer or equivalent, comprising key officials such as the IT Head, Chief Information Security Officer (CISO), Financial Advisor, and a representative from NCIIPC.</li><ul><li>Appointment of a Chief Information Security Officer (CISO): A CISO must be designated with roles and responsibilities as per the latest guidelines issued by NCIIPC.</li><li>Implementation of an Information Security Management System (ISMS): Organizations are required to establish, implement, operate, monitor, review, maintain, and continually improve an ISMS for their Protected Systems in line with NCIIPC guidelines or an industry-accepted standard approved by NCIIPC. </li><li>Regular Vulnerability/Threat/Risk (V/T/R) Analysis: A V/T/R analysis of the cyber security architecture must be conducted at least annually and whenever there are significant changes or upgrades to the system.</li><li>Development of a Cyber Crisis Management Plan (CCMP): Organizations should plan, establish, implement, operate, monitor, review, and continually improve a CCMP in close coordination with NCIIPC.</li></ul> " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official regulations and guidelines can be accessed through the NCIIPC's official website: 
                <ul><li>  NCIIPC Official Website: https://www.nciipc.gov.in/</li>
                <li>  Additionally, specific guidelines and notifications are available on the Ministry of Electronics and Information Technology (MeitY) website:</li>
                <li>  Information Security Practices and Procedures for Protected System Rules, 2018: https://www.meity.gov.in/writereaddata/files/NCIIPC-Rules-notification.pdf</li></ul>
                `
            },
            {
                id: 8,
                title: "What are the implications for the Indian Communications Sector?",
                description: `<ul><li> For the Indian Communications sector, which is classified as a critical sector, adherence to the NCIIPC Guidelines entails:</li>

                    <li>Enhanced Cybersecurity Measures: Telecom organizations must implement robust security protocols to protect their critical infrastructures from cyber threats.</li>
 
                    <li> Regular Compliance Audits: Mandatory periodic audits and assessments to ensure compliance with established security standards. </li><li>Incident Reporting and Coordination: Obligation to report cybersecurity incidents promptly and coordinate with NCIIPC for effective incident management.</li><li>Strategic Collaboration: Engagement with NCIIPC for sharing best practices, receiving advisories, and participating in initiatives aimed at strengthening the security posture of the communications sector.</li><li>By complying with these guidelines, the communications sector contributes to the overall resilience and security of India's critical information infrastructure.</li></ul>
               
                `
            },


        ],
        tab3: [

            { id: 1, title: " 	What is the Information Technology Act, 2000 (Amended 2008)?", description: "<ul><li>The Information Technology Act, 2000 (IT Act 2000) is a comprehensive legislation enacted by the Indian Parliament to provide legal recognition for electronic transactions, facilitate electronic governance, and address cybercrimes. The Act was amended in 2008 to address emerging challenges in the digital landscape, introducing provisions related to cyber offenses, data protection, and the regulation of intermediaries.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Ministry of Electronics and Information Technology (MeitY), under the Government of India, is the primary regulatory authority responsible for administering the IT Act 2000 and its subsequent amendments. Additionally, the Indian Computer Emergency Response Team (CERT-In) operates under MeitY to handle cybersecurity incidents and enhance the security of India's information infrastructure.</li></ul> " },
            { id: 3, title: "Who does this apply to?", description: "The IT Act 2000, as amended, applies to: <ul><li>Individuals: Any person engaging in electronic communication or transactions.</li><li>Businesses and Organizations: Entities involved in e-commerce, data processing, or providing digital services.</li><li>Intermediaries: Service providers such as internet service providers (ISPs), network service providers, web hosting services, search engines, online payment sites, and social media platforms.</li><li>Government Agencies: Departments and bodies utilizing electronic means for governance and public services.</li><li>Essentially, the Act encompasses all parties engaging in electronic data interchange and other forms of electronic communication within India.</li></ul> " },
            { id: 4, title: "Is compliance mandatory?", description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
                Yes, compliance with the IT Act 2000 and its amendments is mandatory for all applicable entities. Non-compliance can lead to legal consequences, including fines and imprisonment, depending on the nature and severity of the offense.
                </li></ul>  ` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>The IT Act 2000 does not prescribe a specific frequency for audits. However, organizations, especially those handling sensitive personal data or operating critical information infrastructure, are encouraged to conduct regular security audits to ensure compliance with the Act's provisions and to maintain robust cybersecurity practices. The frequency of these audits may be determined by industry standards, organizational policies, or specific regulatory requirements applicable to certain sectors.</li></ul>" },
            { id: 6, title: "What are the key requirements?", description: "<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;margin-left:-14px'>*</span>Key provisions and requirements under the IT Act 2000, as amended in 2008, include: <ul><li>Legal Recognition of Electronic Documents: Electronic records and digital signatures are granted the same legal status as traditional paper documents and handwritten signatures.</li><li>Offenses and Penalties: The Act defines various cybercrimes, such as hacking, identity theft, cyber terrorism, and the transmission of obscene materials, prescribing corresponding penalties.</li><li>Intermediary Liability: Intermediaries are required to exercise due diligence and may be held liable for third-party information or data hosted on their platforms if they fail to act upon receiving actual knowledge of unlawful activities.</li><li>Data Protection: The Act mandates the protection of sensitive personal data and information, requiring organizations to implement reasonable security practices and procedures.</li><li>Government Powers: Authorities are empowered to intercept, monitor, or decrypt information through any computer resource in the interest of national security, public order, or for preventing incitement to the commission of any cognizable offense.</li></ul>These provisions aim to create a secure legal environment for electronic transactions and to deter cybercrimes. " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `<ul><li>The official text of the Information Technology Act, 2000, along with its amendments, is available on the Ministry of Electronics and Information Technology's website:</li>

             <li>Additionally, specific guidelines and notifications are available on the Ministry of Electronics and Information Technology (MeitY) website:</li>
 
                <li> Information Security Practices and Procedures for Protected System Rules, 2018: https://www.meity.gov.in/writereaddata/files/NCIIPC-Rules-notification.pdf</li></ul>
               
                `
            },
            {
                id: 8,
                title: "What are the implications for the Indian Communications Sector?",
                description: `<b>The IT Act 2000, as amended, has significant implications for the Indian Communications sector:</b>

                <ul><li>Enhanced Legal Framework: The Act provides a legal basis for electronic contracts and records, facilitating the growth of digital communications and transactions.</li>
 
                <li> Obligations for Intermediaries: Telecom service providers and internet intermediaries must adhere to due diligence requirements, including content monitoring and data retention, to avoid liability for user-generated content.</li><li>Data Protection Compliance: Entities in the communications sector are required to implement reasonable security practices to protect user data, thereby enhancing consumer trust.</li>
               <li> Lawful Interception: The Act grants government authorities the power to intercept and monitor communications, necessitating compliance from service providers in terms of providing access and support for lawful interception.</li><li>Overall, the Act establishes a regulatory environment that balances the promotion of digital communication technologies with the need to protect users and maintain national security.</li></ul>
                `
            },
        ],
        tab4: [

            { id: 1, title: " 	What is the Digital Personal Data Protection (DPDP) Act, 2023?", description: "<ul><li> The Digital Personal Data Protection Act, 2023 is India's inaugural comprehensive data protection legislation, enacted on August 11, 2023. It establishes a framework for processing digital personal data, balancing individuals' rights to privacy with the necessity of data processing for lawful purposes. The Act outlines obligations for entities handling personal data and delineates the rights of individuals concerning their data.</li></ul> " },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Act mandates the establishment of the Data Protection Board of India, an adjudicatory body responsible for enforcing the provisions of the DPDP Act. This Board will oversee compliance, address grievances, and impose penalties for violations.</li></ul> " },
            { id: 3, title: "Who does this apply to?", description: "<ul><li> Data Fiduciaries: Entities (individuals, companies, or government bodies) that determine the purpose and means of processing personal data.</li><li>Data Processors: Entities that process personal data on behalf of Data Fiduciaries.</li><li>The Act covers the processing of digital personal data within India, including data collected online or offline but subsequently digitized. It also extends to processing outside India if it involves offering goods or services to individuals within India.</li></ul> " },
            { id: 4, title: "Is compliance mandatory?", description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
                Yes, compliance with the DPDP Act is mandatory for all entities falling under its scope. Non-compliance can result in significant financial penalties, with fines reaching up to ₹250 crore (approximately $30 million USD) per instance, depending on the severity and nature of the violation. 
                </li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>The DPDP Act does not specify a fixed frequency for audits. However, entities, especially those classified as Significant Data Fiduciaries (based on factors like data volume and sensitivity), are expected to conduct regular assessments of their data processing activities. The forthcoming Digital Personal Data Protection Rules are anticipated to provide detailed guidelines on audit frequencies and compliance procedures.</li></ul> " },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> Consent: Data Fiduciaries must obtain clear and explicit consent from individuals before processing their personal data, except in specific circumstances outlined by the Act. </li><li>Data Principal Rights: Individuals (Data Principals) are granted rights such as accessing, correcting, and erasing their personal data, as well as the ability to withdraw consent. </li><li>Data Protection Officer (DPO): Significant Data Fiduciaries are required to appoint a DPO to oversee compliance and act as a point of contact for grievances.</li><li>Data Breach Notification: Entities must promptly inform the Data Protection Board and affected individuals in the event of a data breach.</li><li>Cross-Border Data Transfer: Personal data can be transferred outside India unless restricted by the government.</li><li>Cross-Border Data Transfer: Personal data can be transferred outside India unless restricted by the government.</li><li>Children's Data: Processing data of individuals under 18 requires parental consent, and such data cannot be used for tracking or targeted advertising.</li></ul>These provisions aim to ensure responsible data handling and uphold individual privacy rights. " },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official text of the Information Technology Act, 2000, along with its amendments, is available on the Ministry of Electronics and Information Technology's website:
             <ul><li> Additionally, specific guidelines and notifications are available on the Ministry of Electronics and Information Technology (MeitY) website:</li>

           <li> Information Security Practices and Procedures for Protected System Rules, 2018: https://www.meity.gov.in/writereaddata/files/NCIIPC-Rules-notification.pdf</li></ul>
               
                `
            },
            {
                id: 8,
                title: "What are the implications for the Indian Communications Sector?",
                description: `The DPDP Act significantly impacts the Indian Communications sector:

           <ul><li>  Data Handling Practices: Telecom and internet service providers must implement stringent data protection measures, ensuring that personal data is processed lawfully and securely.</li>
            
            <li>  Consent Management: Providers need robust systems to obtain and manage user consent for data processing activities.</li>    
             
             <li>  Compliance Infrastructure: Entities may need to appoint Data Protection Officers and establish mechanisms for data breach notifications and grievance redressal.</li>
             
                <li>  Cross-Border Data Transfers: Companies must assess and possibly adjust their data transfer practices to align with the Act's provisions.</li>
             
                <li> Overall, the Act necessitates a comprehensive review and enhancement of data protection protocols within the communications sector to ensure compliance and maintain user trust.</li></ul>  
          
          `
            },
        ],
        tab5: [

            { id: 1, title: "What is the Indian Telecom Security Assurance Requirements (ITSAR)?", description: "<ul><li> The Indian Telecom Security Assurance Requirements (ITSAR) are a set of security guidelines and standards established to address India's specific security needs in the telecommunications sector. Developed by the National Centre for Communication Security (NCCS), ITSAR aims to ensure the security and integrity of telecom networks and equipment within the country. </li></ul> " },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The National Centre for Communication Security (NCCS), operating under the Department of Telecommunications (DoT), Ministry of Communications, Government of India, is the regulatory body responsible for formulating and enforcing ITSAR. Established in 2018, NCCS's mandate includes preparing telecom security standards and ensuring compliance through testing and certification. </li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "ITSAR applies to all entities involved in the Indian telecommunications ecosystem, including: <ul><li>Telecom Service Providers (TSPs): Companies offering telecommunication services to consumers.</li><li>Telecom Equipment Manufacturers and Suppliers: Entities involved in the production or supply of telecom hardware and software solutions.</li><li>Network Operators: Organizations responsible for managing and operating telecom networks.</li></ul>Compliance ensures that all telecom equipment and services meet the prescribed security standards before deployment in Indian networks.  " },
            { id: 4, title: "Is compliance mandatory?", description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
                Yes, compliance with ITSAR is mandatory for the relevant entities. The Department of Telecommunications has instituted mandatory testing and certification for all telecom equipment under the Indian Telegraph (Amendment) Rules, 2017. This framework ensures that only certified equipment conforming to ITSAR standards is permitted for use in Indian telecom networks. 
                </li></ul>` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>The specific frequency of audits under ITSAR is not explicitly defined in the available sources. However, entities are expected to undergo regular security assessments and testing to ensure ongoing compliance with ITSAR standards. The NCCS may provide further guidelines on audit frequencies and procedures.</li></ul> " },
            { id: 6, title: "What are the key requirements?", description: "<ul><li> Consent: Data Fiduciaries must obtain clear and explicit consent from individuals before processing their personal data, except in specific circumstances outlined by the Act.</li><li>Data Principal Rights: Individuals (Data Principals) are granted rights such as accessing, correcting, and erasing their personal data, as well as the ability to withdraw consent.</li><li>Data Protection Officer (DPO): Significant Data Fiduciaries are required to appoint a DPO to oversee compliance and act as a point of contact for grievances.</li><li>Data Breach Notification: Entities must promptly inform the Data Protection Board and affected individuals in the event of a data breach.</li><li>Cross-Border Data Transfer: Personal data can be transferred outside India unless restricted by the government.</li></ul>" },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `Official ITSAR documents and guidelines are available on the NCCS website. For instance, specific ITSAR documents can be accessed here:
<br>
             <b>Additionally, the NCCS website provides a repository of ITSAR documents:</b><br>

                <ul><li>	Indian Telecommunication Security Assurance Requirements (ITSAR)</li></ul>
               
               Additionally, the NCCS website provides a repository of ITSAR documents:
                `
            },
            {
                id: 8,
                title: "What are the implications for the Indian Communications Sector?",
                description: `The implementation of ITSAR has significant implications for the Indian Communications sector:
                <ul><li>Enhanced Security: By adhering to ITSAR, telecom networks and equipment are fortified against potential cyber threats, ensuring a more secure communication environment.</li>
 
                <li>Standardization: ITSAR provides a uniform set of security standards, leading to consistency in security practices across the industry.</li>    
                <li>Market Access: Manufacturers and suppliers must ensure their products meet ITSAR standards to enter the Indian market, potentially influencing global manufacturing practices.</li>
                <li>Consumer Trust: Enhanced security measures bolster consumer confidence in the safety and reliability of telecom services.</li></ul>
        
                Overall, ITSAR aims to create a resilient and secure telecommunications infrastructure in India, addressing both current and emerging security challenges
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
            <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}>MEDIA & COMMUNICATION INDUSTRY</h1>
          </div>
            <div style={{ marginTop: '100px' }}>
                <h1 style={{ textAlign: "center" }}>
                    <span style={{ color: "rgb(236 115 34)" }}>Regulatory </span>Compliance FAQ's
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
                            Telecom Cyber Security Regulations, 2024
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
                            National Critical Information Infrastructure Protection (NCIIPC) Guidelines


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
                            Information Technology Act, 2000 (Amended 2008)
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
                            Digital Personal Data Protection (DPDP) Act, 2023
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
                            Indian Telecom Security Assurance (ITSA) Framework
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
                            }}
                        >
                            {tabContent[activeTab].map(({ id, title, description }, index) => (
                                <div
                                key={id}
                                className="mb-3"
                                style={{
                                    width: "100%",
                                    flexWrap: "wrap",
                                    // flex: "1 1 calc(50% - 10px)",
                                    // marginTop:
                                    //     window.innerWidth > 768 && // Apply only for large screens (adjust breakpoint as needed)
                                    //     (((toggle === 1 || toggle === 2) && (id === 1 || id === 2))
                                    //         )
                                    //         ? "150px"
                                    //         : "0",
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

export default DocumnentCommuniTabone;
