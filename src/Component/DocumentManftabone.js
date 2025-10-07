import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const DocumentManftabone = () => {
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

            { id: 1, title: "What is this regulation?", description: "<ul><li>IEC 62443 is an international standard for industrial cybersecurity, developed to protect Industrial Automation and Control Systems (IACS) from cyber threats. It provides a framework for securing operational technology (OT), industrial networks, and critical infrastructure, reducing the risk of cyberattacks, unauthorized access, and system disruptions.</li><li>This standard is widely used across manufacturing, energy, oil & gas, defense, pharmaceutical, and critical infrastructure industries, ensuring robust cybersecurity measures for SCADA systems, programmable logic controllers (PLCs), industrial IoT (IIoT), and connected manufacturing processes.</li><li>IEC 62443 is structured into multiple parts, addressing different aspects of cybersecurity, including:</li><ul><li>Risk assessment and threat modeling.</li><li>System design and security architecture.</li><li>Access control, authentication, and network segmentation</li><li>Real-time threat monitoring and incident response.</li><li>Secure remote access and vendor risk management.</li></ul></ul>  " },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The International Electro technical Commission (IEC) is the regulatory body responsible for developing and maintaining the IEC 62443 standard. IEC is a global organization that sets standards for electrical, electronic, and industrial automation systems to ensure safety, security, and interoperability.</li><ul><li>While IEC itself does not enforce compliance, governments, industry regulators, and cybersecurity authorities adopt IEC 62443 as a benchmark for industrial cybersecurity regulations. It is referenced by:</li><li>National Critical Information Infrastructure Protection Centre (NCIIPC) oversees cybersecurity for critical infrastructure in the power sector.</li><li>CERT-In (Indian Computer Emergency Response Team) supports threat intelligence, cybersecurity audits, and incident response.</li><li>State Electricity Regulatory Commissions (SERCs) and Power Grid Corporation of India (PGCIL) ensure compliance at regional levels.</li></ul><li> National Institute of Standards and Technology (NIST) – USA.</li><li>European Union Cybersecurity Act. </li><li>India’s National Cyber Security Strategy (NCSS) and CEA Cybersecurity Guidelines. </li><li>ISO 27001 and other global security standards.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "IEC 62443 applies to any organization that operates industrial control systems (ICS) or critical manufacturing infrastructure. This includes:<ul><li>Manufacturing Industries – Automotive, aerospace, pharmaceuticals, food processing, and electronics.</li><li>Energy & Utilities – Power plants, smart grids, oil & gas, renewable energy systems.</li><li>Industrial Automation Vendors – Companies designing SCADA, PLCs, DCS, and IIoT devices.</li><li>Defense & Critical Infrastructure – Military suppliers, defense manufacturers, and national infrastructure providers.</li><li>System Integrators & IT-OT Security Providers – Companies responsible for designing and securing industrial networks.</li></ul>Any organization that operates, maintains, or integrates industrial control systems (ICS) should align with IEC 62443 for enhanced cybersecurity and regulatory compliance." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>IEC 62443 is not a legally mandatory standard globally, but it is increasingly being enforced by national cybersecurity regulations and industry requirements.</span>
    </li>
</ul>
                <ul><li> In India, the CEA Guidelines on Cyber Security in Power Sector (2021) and CERT-In directives reference IEC 62443 as a best practice for industrial cybersecurity.</li><li>In the EU, it is aligned with the EU Cybersecurity Act and NIS2 Directive for critical infrastructure protection.</li><li>Entities must integrate cybersecurity measures across IT and OT systems to protect critical infrastructure.</li><li>In the US, it is adopted by NIST and DoD CMMC regulations for defense manufacturing.</li><li>In defense and energy sectors, it is widely required for supplier contracts and risk assessments.</li></ul>While it may not be legally enforced in all sectors, many companies require IEC 62443 certification as part of vendor risk management and compliance audits.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> There is no universal audit frequency mandated under IEC 62443. However, organizations typically conduct:</li><ul><li>Annual cybersecurity risk assessments to identify vulnerabilities.</li><li>Third-party IEC 62443 certification audits every 1-3 years, depending on industry and regulatory requirements.</li><li>Continuous monitoring of industrial control systems for real-time threat detection.</li><li>Incident response drills and penetration testing on a periodic basis.</li></ul>For critical infrastructure (power plants, defense, oil & gas), audits are often mandatory every year under national cybersecurity laws." },
            { id: 6, title: " 	What are the key requirements?", description: "<ul><li> IEC 62443 is divided into four categories addressing different aspects of industrial cybersecurity: </li><ul><li>General Requirements (IEC 62443-1) – Risk management, cybersecurity governance, and security policies.</li><li>Policies & Procedures (IEC 62443-2) – Incident response, security monitoring, and audit guidelines.</li><li> System Security (IEC 62443-3) – Secure network design, firewalls, segmentation, access control.</li><li>Component Security (IEC 62443-4) – Secure development lifecycle for SCADA, PLCs, and IIoT devices.</li></ul></ul>" },
            
            { id: 7, title: " 	Key security controls required under IEC 62443 include?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Network Segmentation – Isolating IT and OT environments to prevent cyber threats.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Multi-Factor Authentication (MFA) – Secure access to industrial control systems.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Secure Remote Access – Using VPNs and role-based access for third-party vendors.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Real-Time Threat Detection – AI-driven monitoring for intrusion detection.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Patch Management & Security Updates – Regular software updates for SCADA, PLCs, and ICS components.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Recovery Plans – Cyber drill exercises to ensure business continuity.</span>
    </li>
</ul>
` },

            {
                id: 8,
                title: "Where can I find the official regulation?",
                description: `The official IEC 62443 standard can be purchased from: <br><br>
              📌 Official Source:

                <ul><li> IEC Official Website – https://www.iec.ch/</li>
 
                <li> International Society of Automation (ISA) – https://www.isa.org/</li>
           
                <li> National Standards Bodies (BIS in India, ANSI in the US, CEN in Europe)</li></ul>

        
                `
            },
            {
                id: 9,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, IEC 62443 is becoming a key cybersecurity standard due to:
                <ul><li> Government Push for Cyber Resilience – CEA’s Cybersecurity Guidelines (2021) and CERT-In advisories reference IEC 62443 for securing industrial automation and power sectors.</li>

                <li>Increased Cyber Threats – India’s manufacturing sector is facing growing cyberattacks on SCADA and ICS networks, increasing the need for secure OT environments.</li>
                <li> Defense & Supply Chain Compliance – Manufacturers supplying to defense, aerospace, and government projects are required to meet IEC 62443 and NIST CSF standards.</li>
                <li> Industry Adoption & Global Trade – Indian manufacturers exporting to Europe, the US, and critical industries must comply with IEC 62443 for vendor approvals and contract eligibility.</li>
                <li> Many large-scale Indian manufacturers, especially in pharmaceuticals, automotive, energy, and smart manufacturing, are adopting IEC 62443-compliant cybersecurity frameworks to reduce operational risks, prevent cyber threats, and meet global cybersecurity requirements.</li></ul>
               
                `
            },


        ],
        tab2: [

            { id: 1, title: "What is this regulation?", description: `<ul><li> The NIST Cybersecurity Framework (CSF) is a set of guidelines, best practices, and security controls designed to help organizations manage and reduce cybersecurity risks. It provides a structured approach to identify, protect, detect, respond, and recover from cyber threats, ensuring business resilience and data security.</li><ul><li>NIST CSF is widely used across critical infrastructure sectors, including manufacturing, defense, energy, and healthcare, to enhance industrial cybersecurity, protect operational technology (OT), and mitigate cyber risks in industrial control systems (ICS).</li></ul></ul><b>The framework is designed to: </b><ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Strengthen cybersecurity governance and risk management.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Protect IT and OT networks, including SCADA and IoT-enabled manufacturing.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Enhance incident detection, response, and recovery.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Ensure compliance with global cybersecurity standards like IEC 62443 and ISO 27001.</span>
    </li>
</ul>
` },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The National Institute of Standards and Technology (NIST), a division of the U.S. Department of Commerce, is the regulatory body responsible for developing and maintaining NIST CSF.</li><ul><li>While NIST does not enforce compliance, the framework is widely adopted by government agencies, industry regulators, and private organizations as a cybersecurity best practice. It is referenced by:</li><li>U.S. Department of Defense (DoD) and CMMC for defense manufacturers. </li><li>Federal Information Security Modernization Act (FISMA) for government contractors.</li><li>ISO 27001 and IEC 62443 for industrial cybersecurity.</li><li>Indian regulatory bodies like CERT-In and NCIIPC for critical infrastructure security.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "<b>NIST CSF applies to any organization that needs to manage cybersecurity risks, particularly in critical infrastructure sectors. This includes: </b><ul><li>Manufacturing Industries – Automotive, aerospace, pharmaceuticals, food processing, and electronics.</li><li>Energy & Utilities – Power plants, smart grids, oil & gas, renewable energy systems.</li><li>Industrial Automation Vendors – Companies designing SCADA, PLCs, DCS, and IIoT devices.</li><li>Defense & Critical Infrastructure – Military suppliers, defense manufacturers, and national infrastructure providers.</li></ul>In the US, it is adopted by NIST and DoD CMMC regulations for defense manufacturing .<br>In defense and energy sectors, it is widely required for supplier contracts and risk assessments." },
            { id: 4, title: "Is compliance mandatory?", description: " In the U.S., NIST CSF is not legally mandated but is required for defense contractors, government vendors, and federal agencies. <br> For U.S. DoD contracts, NIST CSF compliance is integrated into CMMC (Cybersecurity Maturity Model Certification). <ul><li> In India, NIST CSF is referenced in CERT-In guidelines and NCIIPC’s Critical Infrastructure Protection framework. <li>Global companies use NIST CSF to align with ISO 27001, IEC 62443, and other international security standards.</li></ul>" },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> NIST CSF does not specify audit frequencies, but organizations typically conduct:</li><ul><li>Annual cybersecurity risk assessments to identify vulnerabilities.</li><li>Third-party IEC 62443 certification audits every 1-3 years, depending on industry and regulatory requirements.</li><li>Continuous monitoring of industrial control systems for real-time threat detection.</li><li>Incident response drills and penetration testing on a periodic basis.</li></ul></ul>" },
            { id: 6, title: " 	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> NIST CSF is structured into five core functions, each addressing key cybersecurity areas: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Multi-Factor Authentication (MFA) – Secure access to industrial control systems.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Secure Remote Access – Using VPNs and role-based access for third-party vendors.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Real-Time Threat Detection – AI-driven monitoring for intrusion detection.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Patch Management & Security Updates – Regular software updates for SCADA, PLCs, and ICS components.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Recovery Plans – Cyber drill exercises to ensure business continuity.</span>
    </li>
</ul>
` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official NIST Cybersecurity Framework (CSF) is available at: <br><br>
              📌 Official Source:

                <ul><li>  NIST Official Website – https://www.nist.gov/cyberframework</li>
                <li> U.S. Department of Commerce – Cybersecurity Resourcesrg/</li>
                <li>  CERT-In (India) & NCIIPC Guidelines referencing NIST CSF</li>
             <li>   While NIST CSF is freely available, organizations may need cybersecurity consultants to implement and customize it for their specific manufacturing operations.</li></ul>

        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, adopting NIST CSF is becoming increasingly important due to global cybersecurity regulations and supply chain requirements.
                <ul><li>Government Push for Cyber Resilience – CEA’s Cybersecurity Guidelines (2021) and CERT-In advisories reference IEC 62443 for securing industrial automation and power sectors.</li>


                <li> Increased Cyber Threats – India’s smart manufacturing and Industry 4.0 ecosystem are prime targets for ransomware and cyberattacks, making NIST CSF crucial for ICS protection.</li>
 
                <li>Supply Chain Security – Manufacturers exporting to U.S., EU, and global markets are required to follow NIST-aligned cybersecurity frameworks to mitigate supply chain risks.</li>
                <li> Industry Standardization – Indian regulatory bodies (CERT-In, NCIIPC, and SEBI for financial institutions) are increasingly referencing NIST CSF for industrial cybersecurity.</li>
                <li>Many Indian manufacturers, particularly in aerospace, pharmaceuticals, automotive, and energy, are implementing NIST CSF-based cybersecurity frameworks to:</li>
           <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Enhance global trade eligibility.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Protect industrial automation from cyberattacks.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Ensure compliance with international cybersecurity mandates.</span>
    </li>
</ul>

               
                `
            },


        ],
        tab3: [

            { id: 1, title: "What is this regulation?", description: "<ul><li>The CEA (Central Electricity Authority) Guidelines on Cyber Security in Power Sector, 2021 establish a cybersecurity framework for power sector entities, including power generation, transmission, and distribution companies. These guidelines aim to protect India’s critical power infrastructure from cyber threats, data breaches, and operational disruptions by enforcing robust security measures across IT and Operational Technology (OT) systems.</li><li>The regulation addresses cybersecurity risks in Supervisory Control and Data Acquisition (SCADA) systems, Industrial Control Systems (ICS), Distributed Control Systems (DCS), and Smart Grid technologies, ensuring secure and resilient power infrastructure operations.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The Central Electricity Authority (CEA) under the Ministry of Power, Government of India, is the regulatory body responsible for developing and enforcing these cybersecurity guidelines. </li><b> CEA collaborates with: </b><ul><li>National Critical Information Infrastructure Protection Centre (NCIIPC) oversees cybersecurity for critical infrastructure in the power sector.</li><li>CERT-In (Indian Computer Emergency Response Team) supports threat intelligence, cybersecurity audits, and incident response. </li><li>State Electricity Regulatory Commissions (SERCs) and Power Grid Corporation of India (PGCIL) ensure compliance at regional levels.</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "The CEA Cyber Security Guidelines, 2021 apply to all power sector entities, including:<ul><li>Power Generation Companies (GENCOs) – Coal, hydro, nuclear, solar, wind, and renewable energy firms.</li><li>Transmission Companies (TRANSCOs) – State transmission utilities (STUs) and Power Grid Corporation of India (PGCIL).</li><li>Distribution Companies (DISCOMs) – Public and private electricity distribution companies.</li><li>Independent Power Producers (IPPs) – Private energy producers with grid connectivity.</li><li>Industrial & Manufacturing Facilities with Captive Power Plants – Factories that generate their own electricity.</li><li>Smart Grid & IoT-Enabled Power Management Systems – Organizations using real-time energy automation and control technologies.</li></ul> " },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Yes, compliance with the CEA Cyber Security Guidelines is mandatory for all power sector entities.</span>
    </li>
</ul>
 
                <ul><li> Power utilities and grid operators must implement cybersecurity controls as per the guidelines.</li><li>Failure to comply can result in penalties, operational restrictions, and regulatory action by the Ministry of Power.</li><li>Organizations working with the power sector (OEMs, EPC contractors, IT-OT service providers) must also ensure compliance when delivering products and services.</li></ul>For manufacturing industries with captive power plants or SCADA-integrated power management, compliance is strongly recommended to avoid regulatory risks.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual cybersecurity audits are mandatory for all power sector entities. </li><ul><li>Independent security assessments and penetration testing must be conducted regularly.</li><li>Periodic risk assessments and cybersecurity drills are required to ensure continuous compliance.</li><li>Power sector entities must submit audit reports to CEA, NCIIPC, and CERT-In for review.</li></ul>For manufacturing units with captive power plants, periodic security assessments are recommended to align with CEA’s cybersecurity requirements. " },
            { id: 6, title: " 	What are the key requirements?", description: `<span display: inline-block; text-align: center; position: relative; top: 5px;'></span>The CEA Cyber Security Guidelines, 2021 outline security controls across IT, OT, and ICS environments in the power sector. <br><br> Key Security Controls Under CEA Guidelines:<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Cyber Risk Assessment & Critical Asset Identification – Power sector entities must conduct cyber risk evaluations for critical power infrastructure and ICS assets.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Multi-Layered Network Security Architecture – Segmentation between IT, OT, and ICS environments to minimize cyber risks.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Access Control & Identity Management – Multi-factor authentication (MFA), least privilege access, and secure remote access for ICS, SCADA, and IoT systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Threat Intelligence & Real-Time Cyber Monitoring – AI-driven security monitoring, SIEM implementation, and anomaly detection systems to identify cyber threats.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Data Protection & Encryption – End-to-end encryption for power sector data, secure cloud infrastructure, and cybersecurity policies for IoT-based smart grids.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Cyber Resilience Plans – Mandatory cyber incident reporting to CERT-In, along with business continuity and disaster recovery (BCP/DR) measures.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Regular Audits, Testing, & Compliance Reviews – Annual audits, penetration testing for ICS and SCADA, and cybersecurity awareness programs for personnel.</span>
    </li>
</ul>
The guidelines align with IEC 62443 (Industrial Cybersecurity), NIST CSF, and CERT-In advisories to ensure global best practices in power sector cybersecurity.` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official CEA Cyber Security Guidelines (2021) can be accessed on:<br><br>
              📌 Official Source:
                <ul><li>Central Electricity Authority (CEA) Official Website – https://cea.nic.in/</li>
                 <li>   Ministry of Power, Government of India</li>
                    <li> CERT-In (Indian Computer Emergency Response Team) </li>
                    <li> NCIIPC (National Critical Information Infrastructure Protection Centre)</li>
                    <li> Additional updates and amendments may be released periodically by the Ministry of Power and CERT-In.</li></ul>

        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, these cybersecurity guidelines impact organizations with direct or indirect involvement in the power sector. <br><br>
          
                Key Implications for Manufacturing:
                <ul><li>Manufacturers Supplying to the Power Sector – If your company provides electrical components, industrial control systems (ICS), SCADA solutions, or automation products, you must ensure compliance with CEA’s cybersecurity requirements.</li>
                <li>Industries with Captive Power Plants – Manufacturing plants with in-house power generation (thermal, solar, hydro, wind) should align their cybersecurity controls with CEA guidelines to avoid regulatory scrutiny.</li>
                <li>OEMs & EPC Contractors in Energy Sector – If your company delivers grid automation, power management, or OT security solutions, you must integrate CEA-compliant cybersecurity measures in your products and services.</li>
                <li>Smart Factories & Industrial IoT Deployments – As Industry 4.0 adoption grows, manufacturing plants using real-time energy automation, IoT-connected machines, and smart grids must implement secure network architectures to prevent cyber threats.</li></ul>
       
                `
            },


        ],
        tab4: [

            { id: 1, title: "What is this regulation?", description: "<ul><li>The CERT-In Guidelines are cybersecurity directives issued by the Indian Computer Emergency Response Team (CERT-In) under the Ministry of Electronics and Information Technology (MeitY), Government of India. These guidelines aim to strengthen cybersecurity resilience, incident response, and risk management across industries, including manufacturing.</li><br><b> CERT-In guidelines mandate that organizations: </b><ul><li>Identify cybersecurity risks and protect IT & OT environments from cyber threats.</li><li>Ensure compliance with cybersecurity standards like ISO 27001, IEC 62443 (for OT security), and NIST CSF.</li><li>Implement real-time monitoring and incident response mechanisms to detect and respond to cyberattacks.</li><li>Report cybersecurity incidents within defined timelines to CERT-In.</li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The Indian Computer Emergency Response Team (CERT-In), under the Ministry of Electronics and Information Technology (MeitY), Government of India, is the national nodal agency responsible for cybersecurity incident management and regulatory compliance.</li><ul><li>CERT-In collaborates with: </li><li>National Critical Information Infrastructure Protection Centre (NCIIPC) for securing critical sectors like power, telecom, and defense manufacturing.</li><li>Reserve Bank of India (RBI) for financial cybersecurity compliance.</li><li>Sector-specific regulators like CEA (Power Sector) and SEBI (Stock Exchanges).</li></ul></ul>" },
            { id: 3, title: "Who does this apply to?", description: "CERT-In guidelines apply to all organizations operating in India, particularly those handling critical infrastructure, financial transactions, industrial automation, or sensitive data.<ul><li>Manufacturing Industries – Automotive, aerospace, pharmaceuticals, food processing, and electronics.</li><li>Energy & Utilities – Power plants, smart grids, oil & gas, renewable energy systems.</li><li>Industrial Automation Vendors – Companies designing SCADA, PLCs, DCS, and IIoT devices.</li><li>Defense & Critical Infrastructure – Military suppliers, defense manufacturers, and national infrastructure providers.</li><li>In the US, it is adopted by NIST and DoD CMMC regulations for defense manufacturing .</li><li>In defense and energy sectors, it is widely required for supplier contracts and risk assessments.</li></ul>" },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start">✅</span>
        <span>Yes, compliance with CERT-In guidelines is mandatory under the IT Act, 2000, particularly after the CERT-In Cybersecurity Directions (April 2022), which imposed stricter reporting and cybersecurity mandates.</span>
    </li>
</ul>
 <ul><li> Organizations must report cybersecurity incidents within 6 hours of detection.</li><li>Failure to comply may result in penalties under the IT Act, 2000.</li><li>Businesses dealing with government projects or critical sectors (defense, power, BFSI, telecom, etc.) must strictly adhere to CERT-In mandates.</li></ul>For manufacturing industries, particularly those in automotive, pharmaceuticals, and defense supply chains, compliance is essential to maintain business continuity, protect intellectual property, and secure industrial control systems.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual cybersecurity audits are recommended for all organizations handling critical data or OT environments.</li><ul><li>Quarterly security posture assessments for industries working in critical infrastructure and smart manufacturing.</li><li>Vulnerability assessments and penetration testing (VAPT) at least once a year.</li><li>Mandatory real-time threat monitoring and periodic cybersecurity incident drills.</li></ul> For manufacturing enterprises, regular cybersecurity assessments are crucial to secure connected industrial systems and prevent cyber-physical attacks.</ul>" },
            { id: 6, title: " 	What are the key requirements?", description: `<span style=' display: inline-block; text-align: flex-start;'></span> CERT-In guidelines emphasize cybersecurity best practices across IT, OT, and industrial environments. <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Cyber Incident Reporting – Report cybersecurity incidents (data breaches, malware infections, ransomware attacks) within 6 hours to CERT-In.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Security Logging & Monitoring – Maintain logs of IT & OT systems for at least 180 days for forensic investigations.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Access Control & Multi-Factor Authentication (MFA) – Secure user access to SCADA, ICS, and IoT-enabled manufacturing systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Network Security & Segmentation – Implement Zero Trust Architecture (ZTA) and industrial network segmentation.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Vulnerability Management & Patch Updates – Regularly update and patch industrial automation software, ERP, and manufacturing IT systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Risk Management – Develop a cyber resilience plan for manufacturing and industrial control systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Threat Intelligence & Cyber Awareness Training – Provide training for employees, IT staff, and OT operators on cyber risk mitigation.</span>
    </li>
</ul>
 The guidelines align with ISO 27001, NIST CSF, and IEC 62443, ensuring strong security measures for critical and non-critical industries.` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official CERT-In Guidelines and Cybersecurity Directives can be accessed  <br><br>
              📌 Official Source:
                <ul><li>  CERT-In Official Website – https://www.cert-in.org.in/</li>
                <li>Ministry of Electronics & Information Technology (MeitY) – https://www.meity.gov.in/</li>
                <li>IT Act, 2000 and Cybersecurity Amendments – Available on MeitY’s website.</li>
                <li>Additional security advisories and threat intelligence updates are published regularly on the CERT-In portal.</li></ul>
        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, the CERT-In guidelines are critical for protecting digital supply chains, industrial control systems, and sensitive data from cyber threats.  <br><br>
           Key Implications for Manufacturing:
           <ul><li>
          Securing Smart Factories & Industry 4.0 – As manufacturing becomes increasingly automated and IoT-driven, CERT-In compliance ensures the security of Industrial Control Systems (ICS), robotics, and cloud-connected production lines.
            </li><li>
          Protecting Intellectual Property (IP) & R&D Data – Indian manufacturers handling proprietary designs, patents, and sensitive supplier information must implement CERT-In-mandated cybersecurity controls to prevent cyber espionage and data breaches.</li>
           <li>Supply Chain Security & Vendor Compliance – Manufacturers working with government projects, defense contracts, and global supply chains must comply with CERT-In cybersecurity directives to avoid security risks and regulatory penalties.</li>
           <li>Cyber Insurance & Risk Mitigation – CERT-In compliance reduces financial risks associated with cyberattacks, ransomware threats, and supply chain disruptions.</li></ul>
           For industries handling IT-OT integration, SCADA, and real-time automation systems, CERT-In compliance is essential to prevent cyber-physical threats.
                `
            },


        ],
        tab5: [

            { id: 1, title: "What is this regulation?", description: "<ul><li>The Critical Information Infrastructure Protection (CIIP) Framework is a cybersecurity regulation designed to protect India’s critical infrastructure sectors from cyber threats, attacks, and disruptions. It focuses on securing essential services like power, manufacturing, defense, telecom, banking, and transport, ensuring operational continuity and national security. <br>  <br> The framework mandates: <ul><li>Protection of critical IT and Operational Technology (OT) systems in essential sectors.</li><li>Risk assessment, cybersecurity controls, and real-time threat monitoring.</li><li>Incident response planning, reporting, and business continuity management.</li><li>Compliance with global cybersecurity standards such as IEC 62443, NIST CSF, and ISO 27001.</li></ul></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The National Critical Information Infrastructure Protection Centre (NCIIPC), under the National Technical Research Organisation (NTRO), Government of India, is the regulatory body responsible for CIIP. </li><ul><li>NCIIPC identifies and protects critical IT and OT infrastructure in sectors that are vital for national security and economic stability.</li><li>CERT-In (Indian Computer Emergency Response Team) provides cybersecurity incident response support for critical infrastructure sectors.</li><li>Sector-specific regulators like RBI (Banking), CEA (Power), and TRAI (Telecom) enforce CIIP compliance in their respective industries.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "The CIIP Framework applies to all organizations handling Critical Information Infrastructure (CII), including: <ul><li> Manufacturing & Industrial Enterprises – Companies in automotive, aerospace, electronics, and pharmaceuticals with automated production lines and industrial IoT systems. </li><li> Energy & Utilities – Power plants, smart grids, oil & gas, renewable energy systems. </li><li> Industrial Automation Vendors – Companies designing SCADA, PLCs, DCS, and IIoT devices. </li><li> Defense & Critical Infrastructure – Military suppliers, defense manufacturers, and national infrastructure providers. </li><li> Telecom & IT Infrastructure Providers – Internet service providers (ISPs), data centers, and cloud service providers. </li><li> Transport & Logistics – Railway networks, aviation systems, and ports handling critical logistics.</li></ul>Manufacturers that supply components, machinery, or IT-OT services to power plants, defense contractors, or government agencies must comply with CIIP security measures." },
            { id: 4, title: "Is compliance mandatory?", description: ` <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style=" display: inline-block; text-align: flex-start;">✅</span>
        <span>Yes, compliance with the CIIP Framework is mandatoryfor all organizations classified as Critical Information Infrastructure (CII).</span>
    </li>
</ul>
<ul><li> NCIIPC mandates that CII operators implement cybersecurity measures to protect national security assets. </li><li> Failure to comply can lead to regulatory action, financial penalties, and increased cybersecurity risks. </li><li> Manufacturers handling sensitive industrial data, automation systems, or government contracts must ensure full compliance.</li></ul>`},
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual cybersecurity audits are required for organizations managing Critical Information Infrastructure (CII). </li><li> Quarterly vulnerability assessments and penetration testing (VAPT) for IT & OT systems. </li><li>Continuous real-time monitoring of industrial networks and incident response drills.</li><li> Regular compliance reviews and security updates as per evolving cyber threats. </li></ul> For manufacturing companies involved in critical supply chains, periodic security assessments are necessary to avoid supply chain risks and regulatory issues." },
            { id: 6, title: " 	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> The CIIP Framework outlines essential cybersecurity measures to protect critical industrial infrastructure.<br><br>Key Security Controls Under CIIP: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Risk Assessment & Asset Identification – Organizations must identify critical IT & OT assets and conduct regular cyber risk assessments.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Industrial Network Security & Segmentation – Implementation of firewalls, Zero Trust Architecture (ZTA), and OT network segmentation to prevent cyber threats.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Access Control & Authentication – Enforcing Multi-Factor Authentication (MFA), role-based access control (RBAC), and secure remote access.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Data Protection & Encryption – End-to-end encryption, secure data storage, and real-time anomaly detection for sensitive industrial data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Threat Intelligence & Cyber Incident Response – Continuous monitoring, early threat detection, and real-time incident response planning.</span>
    </li>
    <li style="display: flex; align-items:flex-start; gap: 12px;">
        <span>✅</span>
        <span>Supply Chain Cybersecurity Compliance – Ensuring that third-party vendors and contractors meet cybersecurity standards.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Business Continuity & Disaster Recovery – Development of cyber resilience plans to ensure operational continuity during cyberattacks or system failures.</span>
    </li>
</ul>
 These security measures align with IEC 62443 (Industrial Cybersecurity), NIST CSF, and CERT-In advisories, ensuring robust protection of India's manufacturing and industrial infrastructure.` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official CIIP Framework and guidelines are available on: <br><br>
              📌 Official Source:
<ul><li>
              National Critical Information Infrastructure Protection Centre (NCIIPC) Official Website – https://www.nciipc.gov.in/</li>
 <li>
           CERT-In (Indian Computer Emergency Response Team) – https://www.cert-in.org.in/</li>
           
          <li>Ministry of Electronics & Information Technology (MeitY), Government of India</li>
          <li>Sector-Specific Regulatory Websites (RBI, CEA, TRAI, SEBI, NPCI, etc.) </li></ul>
          Organizations handling Critical Information Infrastructure (CII) must register with NCIIPC for compliance oversight and cybersecurity reporting.

        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, compliance with the CIIP Framework is critical for supply chain security, business continuity, and protecting industrial automation systems from cyber threats.  <br><br>
          Key Implications for Manufacturing:
          <ul><li>
            Cybersecurity for Smart Factories & Industry 4.0 – As manufacturing becomes AI-driven and IoT-enabled, CIIP compliance ensures protection of connected machinery, robotics, and automated production lines.
            </li>
          <li> Securing Industrial Control Systems (ICS) & SCADA Networks – Automotive, pharmaceutical, and aerospace manufacturers using SCADA, ICS, and IIoT must comply with cybersecurity controls to prevent operational disruptions.</li>
           <li>Supply Chain Security for Defense & Energy Sector Suppliers – Manufacturers supplying equipment to power plants, defense contractors, and government projects must meet CIIP security standards to maintain compliance.</li>
           <li>Data Protection & Intellectual Property (IP) Security – Indian manufacturing companies handling R&D, patents, and sensitive industrial data must implement CIIP-mandated encryption and cyber risk controls.</li></ul>

            Regulatory Compliance & Global Market Eligibility – Compliance with CIIP Framework enhances trust and credibility for manufacturers exporting to global markets with strict cybersecurity requirements.<br>
            By adopting CIIP security measures, manufacturers can protect operational technology (OT), secure industrial automation, and reduce cyber risks that could disrupt production and supply chains
                `
            },


        ],
        tab6: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The Industrial Control Systems (ICS) Security Guidelines provide a framework for protecting critical industrial automation and control systems from cyber threats, unauthorized access, and operational disruptions. These guidelines aim to secure SCADA systems, Programmable Logic Controllers (PLCs), Distributed Control Systems (DCS), and Industrial Internet of Things (IIoT) devices used in manufacturing, power, energy, and critical infrastructure sectors.</li><br>The guidelines focus on: <br> <ul><li>Cyber risk assessment and threat prevention for OT (Operational Technology) environments.</li><li>Protection of ICS from ransomware, cyberattacks, and insider threats.</li><li>Secure system architecture, network segmentation, and access control.</li><li>Incident detection, response planning, and disaster recovery for ICS environments.</li><li>ICS security is critical for ensuring continuous industrial operations, protecting national infrastructure, and preventing cyber-physical attacks that could disrupt manufacturing processes.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The regulatory body overseeing ICS Security Guidelines depends on the country and industry sector. Key regulatory bodies include: </li><ul><li>India – National Critical Information Infrastructure Protection Centre (NCIIPC) under NTRO, CERT-In, and sector-specific regulators (CEA for Power, BIS for Manufacturing Standards, etc.).</li><li>United States – National Institute of Standards and Technology (NIST), Cybersecurity and Infrastructure Security Agency (CISA).</li><li>European Union – ENISA (European Union Agency for Cybersecurity).</li><li>Global Industrial Standards – IEC 62443 (International Standard for ICS Security).</li></ul>In India, CERT-In and NCIIPC oversee cybersecurity for ICS used in critical infrastructure sectors, including manufacturing, defense, and energy." },
            { id: 3, title: "Who does this apply to?", description: "ICS Security Guidelines apply to organizations operating Industrial Control Systems (ICS) or critical manufacturing infrastructure, including: <ul><li> Manufacturing Industries – Automotive, aerospace, pharmaceuticals, food processing, and electronics. </li><li> Energy & Utilities – Power plants, smart grids, oil & gas, and renewable energy facilities. </li><li> Defense & Critical Infrastructure – Military suppliers, defense manufacturers, and aerospace industries. </li><li> Industrial Automation Vendors – Companies developing SCADA, PLCs, IIoT, and industrial software.  </li><li> Process Industries – Chemical plants, metal refineries, cement factories, and textile manufacturers. </li><li> OEMs & EPC Contractors – Engineering and manufacturing firms designing industrial systems.</li></ul> Any Indian manufacturer using automated machinery, robotics, or IoT-enabled industrial systems must comply with ICS security guidelines to prevent cyber threats and maintain operational integrity." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>Yes, compliance with ICS Security Guidelines is mandatory for industries classified as Critical Information Infrastructure (CII) in India under NCIIPC regulations.</span>
    </li>
</ul>
<ul><li> For power, defense, and critical infrastructure sectors, compliance with ICS security standards (IEC 62443, NIST CSF) is legally required. </li><li> For general manufacturing, compliance is strongly recommended to mitigate cyber risks, avoid production downtime, and meet global cybersecurity standards. </li><li>For companies working on government contracts (Bharat Electronics, HAL, DRDO, NTPC, BHEL, etc.), adherence to ICS cybersecurity norms is mandatory. </li></ul> Failure to comply can result in cyberattacks, regulatory penalties, and supply chain disruptions.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual ICS security audits are required for critical infrastructure sectors (energy, defense, power, telecom, and finance).</li><li>Quarterly vulnerability assessments and penetration testing (VAPT) are recommended for industries using SCADA, ICS, and OT networks.</li><li>Real-time security monitoring and continuous log analysis are mandated under CERT-In and NCIIPC guidelines.</li><li>Incident response exercises and cyber drills must be conducted at least once a year. </li></ul>For manufacturing industries, periodic audits and real-time security monitoring are essential to detect vulnerabilities in industrial automation systems." },
            { id: 6, title: "  	What are the key requirements?", description: `<span style=' display: inline-block; text-align: center; position: relative; top: 5px;'></span>The ICS Security Guidelines define cybersecurity measures for securing industrial control systems and preventing cyber threats in manufacturing environments.<br><br>Key Security Controls Under ICS Security Guidelines:<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>ICS Network Security & Segmentation – Isolate IT and OT environments to prevent cyber threats from spreading.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Access Control & Authentication – Implement Multi-Factor Authentication (MFA), least privilege access (LPA), and role-based access control (RBAC) for ICS systems.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Threat Intelligence & Anomaly Detection – Use AI-driven security monitoring, intrusion detection systems (IDS), and Security Information & Event Management (SIEM) for real-time threat detection.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Patch Management & Firmware Updates – Regularly update ICS, PLCs, SCADA systems, and industrial IoT devices to eliminate vulnerabilities.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Secure Remote Access & Vendor Risk Management – Use VPNs, zero-trust architectures, and endpoint security solutions to secure remote access for ICS operators and third-party vendors.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Business Continuity Planning (BCP/DRP) – Establish automated cyber incident response frameworks, backup strategies, and disaster recovery mechanisms.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>Compliance with IEC 62443 & NIST Standards – Ensure alignment with global ICS security frameworks to meet regulatory and contractual requirements.</span>
    </li>
</ul>
  ` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official GDPR regulation and compliance resources are available at:<br><br>
              📌 Official Source:
<ul><li>
             CERT-In (Indian Computer Emergency Response Team) – https://www.cert-in.org.in/</li>
 
         <li>National Critical Information Infrastructure Protection Centre (NCIIPC) – https://www.nciipc.gov.in/</li>
            
         <li>Ministry of Electronics & Information Technology (MeitY), Government of India – https://www.meity.gov.in/</li>
          
         <li>IEC 62443 Industrial Cybersecurity Standards – https://www.iec.ch/</li>
         
         <li>NIST Cybersecurity Framework (NIST CSF) – U.S. Industrial Cybersecurity Standards – https://www.nist.gov/cyberframework</li></ul>
         
         Manufacturers dealing with ICS automation, robotics, and industrial IoT should refer to IEC 62443 and NIST CSF for best practices.

        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, compliance with ICS Security Guidelines is critical for safeguarding industrial automation, securing supply chains, and preventing production disruptions. <br><br>
           Key Implications for Manufacturing:
<ul><li>
           Cybersecurity for Smart Factories & Industry 4.0 – As manufacturing shifts towards AI-driven and IoT-enabled automation, ICS security is crucial to prevent cyberattacks on connected systems.
           </li><li>
          Protecting Intellectual Property (IP) & R&D Data – Manufacturers handling proprietary designs, patents, and sensitive industrial blueprints must secure ICS environments from cyber espionage.
           </li><li> Supply Chain Security for Defense & Energy Sectors – Manufacturers supplying to power plants, defense projects, and industrial automation companies must comply with ICS security requirements.
           </li><li> Avoiding Production Downtime & Operational Disruptions – Ransomware attacks on manufacturing plants can halt production, leading to financial losses and reputational damage.

           </li><li>
           Regulatory Compliance & Global Market Access – Companies exporting industrial equipment and automation solutions must align with global ICS cybersecurity frameworks to meet contractual obligations.By implementing ICS security best practices, Indian manufacturers can ensure operational resilience, reduce cyber risks, and maintain compliance with evolving cybersecurity regulations.
              </li></ul> 
                `
            },


        ],
        tab7: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The General Data Protection Regulation (GDPR) is a comprehensive data protection law enforced by the European Union (EU) that governs how organizations collect, process, store, and protect personal data. The regulation aims to enhance data privacy rights, improve cybersecurity, and enforce strict penalties for non-compliance.</li> <br> GDPR applies to any organization that: <ul><li>Collects, stores, or processes personal data of EU residents, regardless of where the company is located.</li><li>Handles employee, customer, supplier, or partner data that includes personally identifiable information (PII).</li><li>Secure system architecture, network segmentation, and access control.</li><li>Incident detection, response planning, and disaster recovery for ICS environments.</li></ul>For manufacturing industries, GDPR compliance is crucial for protecting customer, employee, and supplier data, securing industrial IoT (IIoT) systems, and maintaining global trade relationships.</ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li>The European Commission (EC) and the European Data Protection Board (EDPB) oversee GDPR enforcement. Each EU member state has a national data protection authority (DPA) responsible for compliance monitoring and enforcement. </li><ul><li> Supervisory Authorities (SAs) in each EU country investigate GDPR violations.</li><li>The European Data Protection Board (EDPB) provides guidance on GDPR implementation.</li><li>Non-EU companies are regulated through their business relationships with EU customers, partners, or affiliates.</li></ul>For Indian companies processing EU data, compliance is monitored through data protection contracts and agreements with EU entities." },
            { id: 3, title: "Who does this apply to?", description: "GDPR applies to any organization worldwide that: <ul><li> Manufacturers Exporting to the EU – Automotive, aerospace, pharmaceuticals, electronics, and industrial equipment suppliers handling EU customer data.</li><li> Companies Handling EU Employee or Supplier Data – HR departments, supply chain partners, and international business units must ensure GDPR compliance. </li><li> Industrial IoT (IIoT) & Smart Manufacturing Firms – Factories using AI-driven analytics, IoT-connected sensors, and cloud-based manufacturing platforms must secure data flows. </li><li> Indian IT & Manufacturing Service Providers – Companies offering data-driven manufacturing solutions, ERP systems, and AI-powered industrial automation to EU clients must be GDPR-compliant. </li><li> R&D & Intellectual Property (IP) Firms – Manufacturers involved in research, prototyping, and technology development that store EU client or partner data. </li></ul>  If an Indian manufacturer processes, transfers, or stores data of EU individuals, it must comply with GDPR, regardless of business location." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Yes, GDPR compliance is mandatory for any business processing EU personal data.</span>
    </li>
</ul>
 <ul><li> Non-compliance can result in heavy fines of up to €20 million or 4% of global annual revenue, whichever is higher. </li><li> Companies engaging in EU trade must ensure compliance to avoid business restrictions or contract cancellations. </li><li> Indian manufacturers dealing with EU customers, partners, or subsidiaries must adopt GDPR security and privacy measures. </li></ul> For Indian firms exporting to Europe, failure to comply can result in financial penalties, supply chain disruptions, and legal challenges.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>Annual GDPR compliance audits are recommended for organizations handling EU personal data. </li><li> Data Protection Impact Assessments (DPIAs) must be conducted for high-risk data processing activities. </li><li> Regular cybersecurity and data privacy audits ensure continuous compliance. </li><li> Organizations must document and review their data protection policies periodically.</li></ul>For Indian manufacturers, GDPR compliance audits help prevent data breaches, legal liabilities, and reputational damage." },
            { id: 6, title: "  	What are the key requirements?", description: `<span style=' display: inline-block; text-align: center; position: relative; top: 5px;'></span>The GDPR outlines specific security, privacy, and compliance obligations for data controllers (organizations handling data) and data processors (third-party service providers).<BR><BR> Key GDPR Security & Privacy Controls: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Lawful Data Processing & Consent Management – Companies must obtain clear, informed consent from individuals before collecting or processing their data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Right to Access, Correction, & Deletion (Right to be Forgotten) – Individuals must be able to view, modify, or request the deletion of their personal data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Data Minimization & Purpose Limitation – Only collect necessary data and store it for a limited duration.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Secure Data Processing & Encryption – Implement encryption, pseudonymization, and access controls to protect personal data.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Data Breach Notification within 72 Hours – Organizations must report data breaches to authorities and affected individuals within 72 hours.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Third-Party Vendor Compliance – Manufacturers working with external vendors handling EU data must ensure vendor compliance.</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Cross-Border Data Transfers – Data transfers outside the EU must comply with GDPR-approved mechanisms (e.g., Standard Contractual Clauses - SCCs, Binding Corporate Rules - BCRs).</span>
    </li>
</ul>
Compliance with GDPR ensures that Indian manufacturers handling EU data avoid legal risks and maintain trust with European partners. ` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official GDPR 62443 standard can be purchased from: <br><br>
              📌 Official Source:
<ul><li>
European Union Official GDPR Website – https://gdpr.eu/</li>
 <li>
        European Data Protection Board (EDPB) – https://edpb.europa.eu/</li>
           
        </li>National Data Protection Authorities (DPAs) of EU Member States</li>

<li> EU Commission's GDPR Compliance Guide – https://ec.europa.eu/info/law/law-topic/data-protection/data-protection-eu_en</li></ul>
Indian companies can consult GDPR compliance experts or legal advisors for region-specific requirements.

        
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers exporting to the EU or working with European clients, GDPR compliance is crucial for business continuity and supply chain security.  <br><br>
          Key Implications for Manufacturing:
<ul><li>
           Ensuring Secure Data Handling in Smart Manufacturing & IIoT – Companies using AI, IoT, and cloud-based analytics for predictive maintenance, production efficiency, and digital twins must implement GDPR-compliant data security controls.
 </li><li>
 Supplier & Partner Data Management – Indian manufacturers handling EU employee, vendor, or contractor data must implement GDPR-mandated data privacy policies.</li>
           <li>Cross-Border Trade & Legal Compliance – Failure to comply with GDPR can lead to trade restrictions, contract terminations, and financial penalties from EU partners.
           </li><li>Cybersecurity Risk Management – As cyber threats increase, Indian manufacturers must invest in GDPR-aligned security frameworks to prevent data breaches and cyberattacks.
           
           </li></ul> Competitive Advantage & Global Market Access – GDPR compliance enhances trust and credibility for Indian manufacturers working with EU customers and investors.
           <br>
           By adopting GDPR best practices, Indian manufacturers can strengthen data security, ensure compliance with global standards, and maintain strong trade relationships with European markets
               
                `
            },


        ],
        tab8: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The Cybersecurity Maturity Model Certification (CMMC) is a cybersecurity framework developed by the U.S. Department of Defense (DoD) to protect Federal Contract Information (FCI) and Controlled Unclassified Information (CUI) in the defense supply chain.</li><ul><li>CMMC ensures that companies handling sensitive defense-related data implement strong cybersecurity controls. It is structured into different maturity levels, requiring organizations to demonstrate compliance before they can participate in DoD contracts.</li><li>CMMC applies not just to defense contractors but also to manufacturers and suppliers involved in defense-related projects, ensuring end-to-end cybersecurity across the defense industrial base (DIB).</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The U.S. Department of Defense (DoD) oversees CMMC implementation, with compliance enforcement managed by: </li><ul><li>Office of the Under Secretary of Defense for Acquisition & Sustainment (OUSD A&S) – Responsible for developing the framework.</li><li>Cybersecurity Maturity Model Certification Accreditation Body (CMMC-AB) – Approves auditors and certifies organizations.</li><li>Defense Industrial Base (DIB) Cybersecurity Program – Assists in risk management for DoD contractors.</li></ul>Indian companies that supply to U.S. defense contractors must comply with CMMC requirements through contract provisions and supplier agreements.</ul>" },
            { id: 3, title: "Who does this apply to?", description: "CMMC applies to all organizations in the U.S. defense supply chain, including: <ul><li> Defense Manufacturers & Component Suppliers – Aerospace, automotive, shipbuilding, and industrial machinery manufacturers supplying to U.S. defense contractors like Boeing, Lockheed Martin, and Raytheon. </li><li> IT & Cybersecurity Service Providers – Companies offering cloud services, AI-driven manufacturing, and cybersecurity solutions to defense clients. </li><li> Electronics & Semiconductor Manufacturers – Suppliers of circuit boards, sensors, microprocessors, and embedded systems for defense applications. </li><li> Engineering & R&D Firms – Organizations involved in prototyping, design, and testing of defense technology. </li><li> Defense Logistics & Supply Chain Partners – Companies handling logistics, maintenance, and component distribution for defense programs.</li></ul>Any Indian manufacturer exporting to the U.S. defense sector must comply with CMMC to maintain trade eligibility and contract access" },
            { id: 4, title: "Is compliance mandatory?", description: `
                <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Yes, CMMC compliance is mandatory for all companies handling defense-related contracts in the U.S..</span>
    </li>
</ul>
                 <ul><li> Organizations must be CMMC-certified before they can bid on DoD contracts.</li><li> Non-compliance can result in contract disqualification or loss of business with U.S. defense companies. </li><li> Indian companies supplying to U.S. defense contractors must ensure compliance through contract clauses and cybersecurity assessments.</li></ul> For Indian manufacturers exporting defense-related components or IT services, meeting CMMC requirements is essential for securing and maintaining U.S. government contracts.` },
            { id: 5, title: "How often is an audit required?", description: "<ul><li>CMMC certification audits are required every three years for organizations bidding on DoD contracts.</li><ul><li>Annual cybersecurity risk assessments to identify vulnerabilities. </li><li>Third-party IEC 62443 certification audits every 1-3 years, depending on industry and regulatory requirements.</li><li>Continuous monitoring of industrial control systems for real-time threat detection.</li><li>Incident response drills and penetration testing on a periodic basis.</li></ul></ul>" },
            { id: 6, title: "  	What are the key requirements?", description: `<span style='font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;'></span> CMMC is structured into three levels, each with increasing cybersecurity requirements: <ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>CMMC Level 1 (Foundational) – Basic cybersecurity hygiene for companies handling Federal Contract Information (FCI).</span>
    </li>
    <li style="display: flex; align-items: flex-start; gap: 12px;">
        <span>✅</span>
        <span>CMMC Level 2 (Advanced) – Implementation of NIST 800-171 security controls for handling Controlled Unclassified Information (CUI).</span>
    </li>
    <li style="display: flex; align-items:flex-start; gap: 12px;">
        <span>✅</span>
        <span>CMMC Level 3 (Expert) – Advanced threat detection, real-time monitoring, and Zero Trust architecture for companies working on sensitive defense programs.</span>
    </li>
</ul> <ul><li>Access Control & Multi-Factor Authentication (MFA) – Secure user access to sensitive defense-related systems. </li><li>Data Encryption & Secure Cloud Storage – Protection of classified and unclassified defense data.</li><li> Incident Response & Cyber Resilience – Mandatory cyber incident reporting and response plans.</li><li>Threat Intelligence & Continuous Monitoring – AI-driven cybersecurity analytics to detect and prevent attacks. </li><li> Supply Chain Security & Vendor Compliance – Third-party suppliers must also meet CMMC requirements to prevent cybersecurity risks. </li></ul>For Indian companies handling U.S. defense contracts, compliance with CMMC ensures eligibility for government projects and strengthens supply chain security.` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official CMMC guidelines and certification process can be accessed at: <br><br>
              📌 Official Source:
                <ul><li>CMMC Official Website (U.S. DoD) – https://dodcio.defense.gov/CMMC/</li>
                <li>CMMC Accreditation Body (CMMC-AB) – https://cmmcab.org/</li>
                <li>National Institute of Standards and Technology (NIST) Guidelines – https://csrc.nist.gov/</li>
                <li>Defense Industrial Base (DIB) Cybersecurity Portal – https://dibnet.dod.mil/</li>
                <li>Indian companies engaged in U.S. defense exports should consult cybersecurity advisors for CMMC implementation and certification.</li></ul>
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, CMMC compliance is critical for securing defense contracts and maintaining supply chain trust with U.S. partners. <br><br>
         Key Implications for Indian Manufacturing:
<ul><li>
Defense Manufacturing & Exports – Indian firms supplying aerospace, electronics, and precision engineering components for U.S. defense projects must meet CMMC cybersecurity standards.</li>
 <li>
    IT & Cybersecurity Service Providers – Indian IT firms providing software, cloud services, or AI-powered solutions to U.S. defense clients must implement CMMC-compliant security measures.</li>
           <li>Supply Chain Cybersecurity – Indian manufacturers working with global defense contractors must ensure that subcontractors and third-party vendors also comply with CMMC security standards.</li>
           <li>Regulatory Compliance & Market Access – Failure to meet CMMC security levels can lead to loss of defense contracts, trade restrictions, and supply chain disruptions.</li>
           <li>Strengthening India’s Defense Sector – CMMC alignment enhances cybersecurity readiness, supporting India’s "Atmanirbhar Bharat" initiative in defense self-reliance.</li></ul>
           By adopting CMMC security controls, Indian manufacturers can secure contracts with U.S. defense firms, strengthen cybersecurity posture, and ensure compliance with global defense regulations
               
                `
            },


        ],
        tab9: [

            { id: 1, title: "What is this regulation?", description: "<ul><li> The SWIFT Customer Security Controls Framework (CSCF) is a mandatory cybersecurity standard developed by the Society for Worldwide Interbank Financial Telecommunication (SWIFT). It aims to enhance the security of financial transactions and protect institutions using the SWIFT network from cyber threats.</li><li>The framework establishes mandatory and advisory security controls for organizations handling cross-border payments, vendor payments, and financial transactions via the SWIFT messaging system. It helps prevent fraud, financial cyberattacks, and unauthorized access to financial messaging systems.</li><li>For manufacturing companies handling large international transactions, supply chain financing, and treasury operations, compliance with SWIFT CSCF is essential to prevent financial fraud and cyber risks.</li></ul>" },

            { id: 2, title: "Who is the regulatory body?", description: "<ul><li> The Society for Worldwide Interbank Financial Telecommunication (SWIFT) is the regulatory authority that enforces CSCF compliance</li><li> SWIFT mandates compliance for all financial institutions, payment processors, and large corporate entities using its network.</li><li>Regulatory bodies such as central banks, financial regulators, and global banking associations reference SWIFT CSCF as a security benchmark.</li><li>In India, the Reserve Bank of India (RBI) and CERT-In issue financial cybersecurity directives aligned with SWIFT security standards.</li><li>In India, the Reserve Bank of India (RBI) and CERT-In issue financial cybersecurity directives aligned with SWIFT security standards.</li></ul>" },
            { id: 3, title: "Who does this apply to?", description: "SWIFT CSCF applies to all organizations that use the SWIFT network for financial transactions, including: <ul><li> Banks & Financial Institutions – Commercial banks, investment banks, and payment processors using SWIFT for cross-border transactions. </li><li> Corporate Entities & Multinational Companies – Large enterprises handling global trade payments, vendor payments, and treasury operations through SWIFT.</li><li>Manufacturers with International Supply Chains – Companies managing global financial transactions, trade finance, and cross-border supplier payments. </li><li> Financial Technology (FinTech) & Payment Service Providers – Businesses offering SWIFT-based financial services. </li><li> Third-Party Service Providers & SWIFT Gateway Operators – Companies managing payment gateways and financial transaction networks for manufacturers. </li></ul>   For Indian manufacturers with international trade operations, compliance with SWIFT CSCF is crucial for ensuring secure financial transactions and preventing cyber fraud." },
            { id: 4, title: "Is compliance mandatory?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 24px; display: inline-block; text-align: center; position: relative; top: 5px;">✅</span>
        <span>Yes, SWIFT CSCF compliance is mandatory for all entities using the SWIFT network.</span>
    </li>
</ul> <ul><li> Organizations must meet SWIFT-mandated security controls to continue using the network. </li><li> Non-compliance can lead to restricted access to the SWIFT system, financial transaction delays, or increased fraud risks. </li><li> Many global banks and financial regulators require SWIFT CSCF compliance for trade financing and supply chain payments.</li></ul> For Indian manufacturers conducting international trade, non-compliance with SWIFT security standards could result in transaction restrictions and increased financial risks.`},
            { id: 5, title: "How often is an audit required?", description: "<ul><li> Annual self-attestation of SWIFT CSCF compliance is mandatory for all SWIFT users. </li><li> Independent third-party security audits are recommended for high-risk financial transactions.</li><ul><li>Third-party SWIFT CSCF  62443 certification audits every 1-3 years, depending on industry and regulatory requirements.</li><li>Continuous monitoring of industrial control systems for real-time threat detection.</li><li>Incident response drills and penetration testing on a periodic basis.</li></ul>" },
            { id: 6, title: "  	What are the key requirements?", description: `<ul style="list-style: none; padding: 0; margin: 0;">
    <li style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">✅</span>
        <span>Network Segmentation – Isolating IT and OT environments to prevent cyber threats.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Multi-Factor Authentication (MFA) – Secure access to industrial control systems.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Secure Remote Access – Using VPNs and role-based access for third-party vendors.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Real-Time Threat Detection – AI-driven monitoring for intrusion detection.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Patch Management & Security Updates – Regular software updates for SCADA, PLCs, and ICS components.</span>
    </li>
    <li style="display: flex; align-items: center; gap: 12px;">
        <span>✅</span>
        <span>Incident Response & Recovery Plans – Cyber drill exercises to ensure business continuity.</span>
    </li>
</ul>
` },

            {
                id: 7,
                title: "Where can I find the official regulation?",
                description: `The official SWIFT CSCF guidelines and compliance requirements can be accessed at: <br><br>
              📌 Official Source:
              <ul><li>SWIFT Official Website – https://www.swift.com/</li>
              <li> SWIFT Customer Security Programme (CSP) Portal – https://www.swift.com/myswift/customer-security-programme-csp</li>
                <li> Reserve Bank of India (RBI) Financial Cybersecurity Guidelines – https://www.rbi.org.in/</li> 
                <li>  CERT-In Financial Security Advisories – https://www.cert-in.org.in/</li>
                <li>   Organizations using SWIFT for financial operations must refer to the latest CSCF compliance updates on the SWIFT portal.</li></ul>
                `
            },
            {
                id: 8,
                title: "What’s the implication to the Indian manufacturing sector?",
                description: `For Indian manufacturers, SWIFT CSCF compliance is crucial for secure international financial transactions, trade finance, and supply chain payments.  <br><br>
         <b>  Key Implications for Indian Manufacturing:</b>
           <ul><li> Secure International Trade & Cross-Border Payments – Indian manufacturers using SWIFT for vendor payments, trade finance, and supply chain transactions must ensure compliance to avoid transaction failures and cyber fraud.</li>
            <li>   Preventing Financial Fraud & Cyberattacks – SWIFT fraud and payment cyberattacks have increased globally; compliance ensures financial transaction integrity and security.</li>
           <li> Supply Chain Resilience & Business Continuity – Companies dealing with international suppliers must ensure SWIFT security compliance to prevent disruptions and ensure secure financial flows.</li>
           <li>  Regulatory Compliance & Banking Partnerships – Manufacturers working with global banks for trade finance, letters of credit (LC), or supply chain financing must meet SWIFT security standards to maintain banking relationships.</li>
           <li>  Protecting Corporate Treasury & Payment Systems – Manufacturers with in-house treasury operations handling large-scale financial transactions must secure SWIFT transactions to prevent financial loss and reputational risks.</li></ul>By adopting SWIFT CSCF best practices, Indian manufacturers can enhance financial security, prevent fraud, and maintain compliance with global banking cybersecurity standards
               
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
        <h1 style={{ textAlign: "center", paddingTop: "10px", marginBottom: "40px" }}>MANUFACTURING INDUSTRY</h1>
    </div>
        <div style={{ marginTop: '100px' }}>
            <h1 style={{ textAlign: "center" }}>
                <span style={{ color: "rgb(236 115 34)" }}> Regulatory   </span>Compliance FAQ's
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
                       IEC 62443 (International Electro-technical Commission Standard 62443)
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
                       NIST Cybersecurity Framework (National Institute of Standards and Technology)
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
                        CEA Guidelines on Cyber Security in Power Sector, 2021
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
                     CERT-In Guidelines (India)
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
                      Critical Information Infrastructure Protection (CIIP) Framework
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
                       Industrial Control Systems (ICS) Security Guidelines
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
                      GDPR (General Data Protection Regulation)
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
                        US Cybersecurity Maturity Model Certification (CMMC)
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
                       SWIFT Customer Security Controls Framework (CSCF)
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
                                //         ? "150px"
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
                                    <div className="p-3 mt-2 bg-light rounded" style={{ width: "100%", boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",textAlign: "justify" }}>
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

export default DocumentManftabone;
