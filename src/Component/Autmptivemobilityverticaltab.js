import React, { useState, useEffect, useRef } from "react";
import Tab1Image from "../img/envision/automobilitytab/csms.jpg";
import Tab2Image from "../img/envision/automobilitytab/shutterstock_2191845069.jpg";
import Tab3Image from "../img/envision/automobilitytab/automobility3.JPG";
import Tab4Image from "../img/envision/automobilitytab/shutterstock_2219825323.jpg";
import Tab5Image from "../img/envision/automobilitytab/shutterstock_1814335016.jpg";
import Tab6Image from "../img/envision/automobilitytab/shutterstock_2450817821.jpg";
import Tab7Image from "../img/envision/automobilitytab/emerginf us.jpg";
import Tab8Image from "../img/envision/automobilitytab/charging infrastructure security.jpg";
import Tab9Image from "../img/envision/automobilitytab/data protection compliance.jpg";
import Tab10Image from "../img/envision/automobilitytab/smart grid protection.jpg";
import Tab11Image from "../img/envision/automobilitytab/nhtsa.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faTruck, faGear, faMicrochip, faSlidersH, faWifi, faCogs, faCloud, faVial, faTablet, faNetworkWired, faDesktop, faLaptop } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
const Autmptivemobilityverticaltab = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [isAutoPlayActive, setIsAutoPlayActive] = useState(true); // State to manage autoplay

  const tabContainerRef = useRef(null);
  const navigate = useNavigate(); // Initialize navigate

  // const handleKnowMoreClick = () => {
  //   // Navigate to the documentaerospacepage with the specific hash
  //   navigate("/documentautomotivapage#documentAutomotivaPageone");
  // };

  //   const handleKnowMoreClick = (tabId, sectionId) => {
  //     navigate(`/documentAutomotivaPage?activeTab=${tabId}#${sectionId}`);

  //     setTimeout(() => {
  //         const targetElement = document.getElementById(sectionId);
  //         if (targetElement) {
  //             targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  //         }
  //     }, 600); // Increased timeout to allow content to load
  // };

  const handleKnowMoreClickss = (tabId) => {
    console.log("Navigating to:", tabId);
    navigate(`/documentAutomotivaPage?activeTab=${tabId}#documentAutomotivaPageone`);
  
    setTimeout(() => {
      const targetElement = document.getElementById("documentAutomotivaPageone");
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 700);
  };
  
  

  const [isHovered, setIsHovered] = useState(false);
  // const handleTabClick = (tabId) => {
  //   setActiveTab(tabId);
  // };
  // Autoplay effect to change tabs every 3 seconds (3000ms)
  useEffect(() => {
    let tabInterval;

    if (!isHovered && isAutoPlayActive) {
      tabInterval = setInterval(() => {
        setActiveTab((prevTab) => {
          const nextTabNum = parseInt(prevTab.replace("tab", "")) % 9 + 1;
          return `tab${nextTabNum}`;
        });
      }, 3000);
    }

    return () => clearInterval(tabInterval);
  }, [activeTab, isHovered, isAutoPlayActive]);


  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsAutoPlayActive(false); // Stop auto-play when tab is clicked
  };


  useEffect(() => {
    if (tabContainerRef.current) {
      const container = tabContainerRef.current;
      const activeTabElement = document.getElementById(activeTab);

      if (activeTabElement) {
        // Get the position of the active tab within the container
        const activeTabOffsetTop = activeTabElement.offsetTop;

        // Smoothly scroll the container to that position
        container.scrollTo({
          top: activeTabOffsetTop - container.offsetTop, // Adjust based on the container's offset
          behavior: 'smooth', // Smooth scroll
        });
      }
    }
  }, [activeTab]);

  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      // display: "flex",
      width: "80%",
      margin: "50px auto",
    },
    tabNav: {
      // display: "flex",
      flexDirection: "column",
      borderRight: "1px solid #fff",
      height: "350px",
      overflowY: "auto", // Ensure only vertical scrolling
      scrollbarWidth: "thin", // For Firefox
      scrollbarColor: "#ccc transparent", // For Firefox
      direction: "rtl", // This makes the scrollbar appear on the left side
    },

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
      // display: "flex",
      height: '350px ',
      alignItems: "center",
      padding: "20px",
      borderRadius: "15px",
      backgroundColor: "#fff",
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
      width: "100%",
      // marginLeft:"10px",
      cursor: "pointer",
      overflow: "auto"
    },
    image: {
      width: "382px",
      height: "274px",
      borderRadius: "10px",
      marginRight: "20px",
    },
    textContent: {
      flex: 1,
      textAlign: "left",
      color: "#333",
      height:"685px",
    },
    icon: {
      marginRight: "10px",
      fontSize: "24px",
      color: "#009ca5",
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
      // marginLeft: "150px"
    },
    knowMoreButtonHover: {
      backgroundColor: "#e68a00",
    },
  };

  return (
    <div style={{ marginTop: "80px" }}>
      <h1 style={{ textAlign: "center" }}>
        <span style={{ color: "rgb(236 115 34)" }}>Regulatory Compliance </span> Services
      </h1>
      <div style={styles.container} className="tabclass-container-data">
      
        <div
          style={{
            ...styles.tabNav,
            overflowY: 'auto', // Allow scrolling within the container
            scrollBehavior: 'smooth', // Enable smooth scrolling within the container
          }}
          ref={tabContainerRef}
          className="tabdata"
        >
          {[
            'UNECE WP.29 (UN R155) – Cybersecurity and Cyber Security Management System (CSMS)',
            'ISO/SAE 21434 – Road Vehicles Cybersecurity Engineering',
            'NHTSA Cybersecurity Best Practices for Modern Vehicles',
            'IEC 62443 – Industrial Communication Networks – Network and System Security',
            'GDPR – General Data Protection Regulation',
            'Emerging U.S. Regulations on Foreign Technology in Connected Vehicles',
            'EV Cybersecurity – Charging Infrastructure Security',
            'EV Cybersecurity – Data Protection Compliance',
            'EV Cybersecurty – Smart Grid Protection'
          ].map((tab, index) => {
            const tabId = `tab${index + 1}`;
            return (
              <button
                key={tabId}
                id={tabId}
                style={{
                  ...styles.tabButton,
                  ...(activeTab === tabId
                    ? { ...styles.activeTabButton, backgroundColor: 'rgb(236 115 34)', color: '#fff' }
                    : {}),
                }}
                onClick={() => handleTabClick(tabId)}
                className="tab-button-width"
                onMouseEnter={(e) => {
                  if (activeTab !== tabId) {
                    e.currentTarget.style.backgroundColor = '#000'; // Change background to black on hover
                    e.currentTarget.style.color = '#fff'; // Change text to white on hover
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tabId) {
                    e.currentTarget.style.backgroundColor = '#fff'; // Revert background on mouse leave
                    e.currentTarget.style.color = ''; // Revert text color on mouse leave
                  }
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div style={styles.card} className="card-data-vertica-tabs" onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}>
          <img
            src={{ tab1: Tab1Image, tab2: Tab2Image, tab3: Tab11Image, tab4: Tab4Image, tab5: Tab5Image, tab6: Tab7Image, tab7: Tab8Image, tab8: Tab9Image, tab9: Tab10Image }[activeTab]}
            alt="Healthcare"
            style={styles.image}
            className="tab-image-data"
          />
          {/* <div style={styles.textContent}>
            <p style={{textAlign:"justify", marginTop:"280px",}}>
              {[ 
                "The UNECE WP.29 (UN R155) Cybersecurity and Cyber Security Management System (CSMS) regulation mandates cyber risk management, real-time threat detection, and secure lifecycle management for connected vehicles. It ensures OEMs, suppliers, and mobility providers integrate cybersecurity into V2X, ADAS, telematics, and digital vehicle systems to prevent cyber threats and unauthorized access. \n \n For Indian vehicle manufacturers exporting to UNECE member countries, compliance is mandatory, requiring annual cybersecurity audits covering risk assessments, supply chain security, incident detection, and secure software updates. Non-compliance can lead to vehicle recalls, market bans, and regulatory penalties, making cybersecurity a critical aspect of automotive design and production. \n \n Beyond automotive, WP.29 (UN R155) principles benefit rail, EV infrastructure, and autonomous mobility by ensuring secure digital connectivity. By adopting cybersecurity-by-design and continuous monitoring, Indian manufacturers can enhance global competitiveness, secure next-gen transport systems, and lead in safe, intelligent mobility solutions. ",
                "ISO/SAE 21434 – Road Vehicles Cybersecurity Engineering is an internationally recognized standard that establishes cybersecurity risk management practices for the entire vehicle lifecycle, from design and development to production, operation, and decommissioning. It provides OEMs, Tier-1 suppliers, and automotive software developers with a structured framework for identifying, assessing, and mitigating cybersecurity threats in modern vehicles. As connected and autonomous vehicles increasingly rely on V2X communication, telematics, over-the-air (OTA) updates, and advanced driver assistance systems (ADAS), ISO/SAE 21434 ensures that cybersecurity is embedded at every stage of vehicle development. \n \n For Indian automotive manufacturers and mobility solution providers, compliance with ISO/SAE 21434 is crucial, especially for companies exporting to markets with stringent cybersecurity regulations, such as the EU, Japan, and the US. The standard mandates threat analysis, cybersecurity testing, incident response frameworks, and secure software development for all electronic components in road vehicles. It aligns with UNECE WP.29 (UN R155), making it essential for securing vehicle type approvals and ensuring market access. Non-compliance could lead to security vulnerabilities, regulatory penalties, or cyberattacks that compromise vehicle safety and data integrity. \n \n Beyond passenger cars, ISO/SAE 21434 also applies to electric vehicles (EVs), fleet management systems, rail transport, and autonomous mobility solutions, ensuring that cybersecurity threats are managed across smart mobility ecosystems. By integrating cybersecurity-by-design, AI-driven risk assessment, and continuous monitoring, Indian automotive and mobility firms can enhance global competitiveness, build consumer trust, and ensure resilient, future-ready transportation solutions. ",
                "The NHTSA (National Highway Traffic Safety Administration) Cybersecurity Best Practices for Modern Vehicles is a framework designed to enhance cyber resilience in connected and automated vehicles. It provides guidance for OEMs, suppliers, and software developers to integrate cybersecurity risk management into the entire vehicle lifecycle, covering design, manufacturing, operation, maintenance, and decommissioning. The guidelines emphasize secure software development, intrusion detection, over- the-air (OTA) security updates, and supply chain risk management to prevent cyberattacks targeting ECUs, telematics, V2X communication, and ADAS systems. \n \n For Indian automakers exporting to the U.S., NHTSA cybersecurity compliance is crucial to ensure market access and consumer trust. The guidelines recommend a layered cybersecurity approach, including threat modeling, vulnerability assessments, encryption, and penetration testing. While not legally binding, adherence to these best practices helps OEMs avoid potential cybersecurity liabilities, recalls, and reputational damage. The NHTSA also encourages collaboration between automakers, regulatory bodies, and cybersecurity researchers to proactively mitigate emerging threats. \n \n Beyond traditional automobiles, NHTSA’s cybersecurity principles are relevant to electric vehicles (EVs), fleet management, and autonomous mobility solutions. Indian OEMs, Tier-1 suppliers, and smart mobility providers can leverage these best practices to enhance vehicle cybersecurity, align with international standards like ISO/SAE 21434 and UNECE WP.29, and strengthen cybersecurity defenses for next-gen transportation systems. By adopting a proactive cybersecurity strategy, real-time monitoring, and AI-driven threat detection, Indian manufacturers can improve resilience, reduce cyber risks, and position themselves as leaders in secure automotive innovation",
                "IEC 62443 – Industrial Communication Networks – Network and System Security is a globally recognized cybersecurity standard that defines best practices for protecting industrial automation and control systems (IACS). It provides a risk-based cybersecurity framework to secure industrial networks, SCADA systems, IoT-enabled infrastructure, and OT (Operational Technology) environments.  The standard applies to industrial sectors such as energy, manufacturing, transportation, and critical infrastructure, ensuring protection against cyber threats, unauthorized access, and system disruptions. By implementing network segmentation, secure remote access, and threat detection, IEC 62443 helps organizations build resilient and cyber-secure industrial environments. \n\n For Indian energy, rail, and next-gen mobility sectors, IEC 62443 is critical for securing smart grids, automated metro systems, and intelligent transport infrastructure. The standard mandates risk assessments, security policies, and secure integration of IT and OT networks, reducing the risks of ransomware, supply chain attacks, and industrial espionage. Compliance with IEC 62443 ensures that OEMs, utility providers, and infrastructure operators align with international best practices while meeting cybersecurity mandates from CERT-In, NCIIPC, and the Central Electricity Authority (CEA) in India. \n\nenhance security, ensure regulatory compliance, and future-proof industrial operations. By integrating Zero Trust principles, continuous monitoring, and robust network security, organizations can reduce cyber risks and improve overall system resilience in an increasingly interconnected world.",
                "The General Data Protection Regulation (GDPR) is a European Union (EU) data protection law that mandates strict privacy controls, data security measures, and user consent requirements for organizations handling personal data of EU citizens. For the Automotive, Rail, and Next-Gen Mobility sectors, GDPR is critical as connected vehicles, smart rail systems, and autonomous mobility solutions collect vast amounts of user data, including GPS locations, driving patterns, biometric authentication, and in-vehicle communications. This regulation ensures that automakers, railway operators, and mobility providers implement secure data processing practices, encryption, and user rights management to prevent unauthorized access, data breaches, and privacy violations. \n \n For Indian automakers, railway operators, and smart mobility companies exporting to or operating in the EU, GDPR compliance is mandatory. Companies must establish Privacy by Design frameworks, obtain explicit user consent for data collection, and implement robust data protection mechanisms. GDPR also mandates data anonymization, secure cloud storage, third-party data processor accountability, and rapid breach notification. Non-compliance can result in severe financial penalties, up to €20 million or 4% of global revenue, and reputational damage for companies failing to safeguard user data.",
                "Emerging U.S. regulations on foreign technology in connected vehicles aim to restrict foreign-made hardware, software, and digital infrastructure in automated, electric, and smart vehicles due to national security risks. Agencies like NHTSA, the Department of Commerce, and the FCC are tightening controls on foreign telematics, GPS, V2X systems, and AI-driven components to prevent cybersecurity threats and unauthorized data access in U.S. markets. \n \n For Indian automakers and Tier-1 suppliers exporting to the U.S., these regulations demand stricter supply chain compliance, cybersecurity assurance, and removal of restricted foreign components. Companies must align with NHTSA cybersecurity best practices, the CHIPS Act (for semiconductor sourcing), and FCC telecom restrictions to avoid regulatory barriers or bans on non-compliant products. \n \n This impacts India’s automotive, rail, and smart mobility sectors, requiring greater supply chain transparency, alternative sourcing for critical vehicle systems, and adherence to U.S. cybersecurity laws. By complying with U.S. trade policies and cybersecurity frameworks, Indian firms can maintain market access while enhancing vehicle security and data protection.",
                "The rise of electric vehicles (EVs) and charging infrastructure has introduced new cybersecurity challenges, as charging stations, smart grids, and vehicle-to-grid (V2G) networks become increasingly interconnected. EV charging systems rely on cloud-based platforms, IoT sensors, and digital payment gateways, making them potential targets for cyberattacks, data breaches, and unauthorized remote access. Attackers could exploit vulnerabilities in charging station software, RFID-based authentication, or  \n\n To mitigate these risks, EV charging providers, utility companies, and automotive OEMs must implement end-to-end cybersecurity measures, including network segmentation, encryption, secure firmware updates, and Zero Trust authentication. Compliance with cybersecurity standards like IEC 62443 (industrial network security), ISO 27001 (data security), and NIST guidelines is essential for securing charging stations, payment systems, and V2G integrations. Additionally, penetration testing, real-time threat monitoring, and anomaly detection can help identify and prevent unauthorized access or malware attacks targeting EV infrastructure. \n\nFor India’s EV ecosystem, securing public and private charging networks is critical as the country accelerates EV adoption and smart grid development. Utility providers, charging station operators, and automakers must align with global cybersecurity best practices to ensure resilient, tamper-proof, and secure charging ecosystems. Strengthening cloud security, securing wireless communication, and ensuring regulatory compliance will help Indian EV companies maintain global competitiveness while protecting users from cyber risks associated with connected charging infrastructure",
                "As EVs become more connected, they generate vast amounts of personal and operational data, including GPS locations, driving behavior, payment transactions, and vehicle diagnostics. Ensuring data protection compliance is critical to prevent unauthorized access, cyberattacks, and privacy breaches. Regulations like GDPR (EU), CCPA (U.S.), India’s DPDP Act, and ISO 27001 mandate secure data collection, storage, and sharing practices \n\n To comply, EV manufacturers, charging operators, and mobility service providers must implement end-to-end encryption, user consent management, secure cloud storage, and role-based access control (RBAC). ISO 15118 (secure V2G communication), PCI DSS (payment security), and NIST cybersecurity frameworks define best practices for data encryption, authentication, and breach response mechanisms. Regular data audits, penetration testing, and incident reporting protocols help ensure compliance with global data protection laws. \n\n For India’s EV and smart mobility sectors, aligning with global and national data protection regulations is crucial to secure user data, prevent cyber risks, and enable cross-border market access. Strengthening secure OTA updates, AI-driven anomaly detection, and privacy-by-design principles will help Indian automakers and charging network operators meet compliance standards while enhancing consumer trust in EV data security \n\n As electric vehicles (EVs) become more interconnected with smart grids, cybersecurity threats to energy distribution, grid stability, and charging infrastructure are rising. Smart grids enable real-time communication between EVs, charging stations, and power utilities, making them potential targets for cyberattacks such as grid manipulation, ransomware, data breaches, and denial-of-service (DoS) attacks. If compromised, attackers could disrupt EV charging operations, overload power grids, or even manipulate energy pricing, leading to widespread blackouts and financial losses. \n \n ",
                "Mandatory cybersecurity lifecycle assessments for connected aerospace systems, focusing on risk analysis, threat management, and vulnerability mitigation.\n \n As electric vehicles (EVs) become more interconnected with smart grids, cybersecurity threats to energy distribution, grid stability, and charging infrastructure are rising. Smart grids enable real-time communication between EVs, charging stations, and power utilities, making them potential targets for cyberattacks such as grid manipulation, ransomware, data breaches, and denial-of-service (DoS) attacks. If compromised, attackers could disrupt EV charging operations, overload power grids, or even manipulate energy pricing, leading to widespread blackouts and financial losses. \n \n To mitigate these risks, utilities, charging infrastructure providers, and automotive OEMs must implement robust cybersecurity measures in smart grid-connected EV ecosystems. This includes network segmentation, Zero Trust security models, encryption for V2G (Vehicle-to-Grid) communications, AI-driven anomaly detection, and real-time monitoring. Standards like IEC 62443 (industrial cybersecurity), ISO 15118 (secure V2G communication), and NIST Smart Grid Cybersecurity Guidelines define best practices for securing grid-connected EVs.",
              
              ][parseInt(activeTab.replace("tab", "")) - 1]}
            </p>
            <button
              style={styles.knowMoreButton}
              onClick={handleKnowMoreClick}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68a00")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "rgb(236 115 34)")}
            >
              Know More
            </button>
          </div> */}

          <div style={styles.textContent}>
            {/* Render content based on the activeTab */}
            <p
  style={{
    textAlign: "justify",
    whiteSpace: "pre-line",
    // marginTop: window.innerWidth >= 1330 && activeTab === "tab2" ? "800px" : "0px",
  }}
  className={`autotabone 
    ${activeTab === "tab2" ? "tab2" : ""} 
    ${activeTab === "tab3" ? "tab3" : ""}
    ${activeTab === "tab4" ? "tab4" : ""}
    ${activeTab === "tab5" ? "tab5" : ""}
    ${activeTab === "tab7" ? "tab7" : ""} 
    ${activeTab === "tab8" ? "tab8" : ""} 
    ${activeTab === "tab9" ? "tab9" : ""}
  `.trim()} // Trim removes extra spaces
>








              {
                [
                  "The UNECE WP.29 (UN R155) Cybersecurity and Cyber Security Management System (CSMS) regulation mandates cyber risk management, real-time threat detection, and secure lifecycle management for connected vehicles. It ensures OEMs, suppliers, and mobility providers integrate cybersecurity into V2X, ADAS, telematics, and digital vehicle systems to prevent cyber threats and unauthorized access. \n\n For Indian vehicle manufacturers exporting to UNECE member countries, compliance is mandatory, requiring annual cybersecurity audits covering risk assessments, supply chain security, incident detection, and secure software updates. Non-compliance can lead to vehicle recalls, market bans, and regulatory penalties, making cybersecurity a critical aspect of automotive design and production. \n\n Beyond automotive, WP.29 (UN R155) principles benefit rail, EV infrastructure, and autonomous mobility by ensuring secure digital connectivity. By adopting cybersecurity-by-design and continuous monitoring, Indian manufacturers can enhance global competitiveness, secure next-gen transport systems, and lead in safe, intelligent mobility solutions.",

                  "ISO/SAE 21434 – Road Vehicles Cybersecurity Engineering is an internationally recognized standard that establishes cybersecurity risk management practices for the entire vehicle lifecycle, from design and development to production, operation, and decommissioning. It provides OEMs, Tier-1 suppliers, and automotive software developers with a structured framework for identifying, assessing, and mitigating cybersecurity threats in modern vehicles.\n\n For Indian automotive manufacturers and mobility solution providers, compliance with ISO/SAE 21434 is crucial, especially for companies exporting to markets with stringent cybersecurity regulations, such as the EU, Japan, and the US. The standard mandates threat analysis, cybersecurity testing, incident response frameworks, and secure software development for all electronic components in road vehicles. It aligns with UNECE WP.29 (UN R155), making it essential for securing vehicle type approvals and ensuring market access. Non-compliance could lead to security vulnerabilities, regulatory penalties, or cyberattacks that compromise vehicle safety and data integrity. \n Beyond passenger cars, ISO/SAE 21434 also applies to electric vehicles (EVs), fleet management systems, rail transport, and autonomous mobility solutions, ensuring that cybersecurity threats are managed across smart mobility ecosystems. By integrating cybersecurity-by-design, AI-driven risk assessment, and continuous monitoring, Indian automotive and mobility firms can enhance global competitiveness, build consumer trust, and ensure resilient, future-ready transportation solutions.",

                  "The NHTSA (National Highway Traffic Safety Administration) Cybersecurity Best Practices for Modern Vehicles is a framework designed to enhance cyber resilience in connected and automated vehicles. It provides guidance for OEMs, suppliers, and software developers to integrate cybersecurity risk management into the entire vehicle lifecycle, covering design, manufacturing, operation, maintenance, and decommissioning. The guidelines emphasize secure software development, intrusion detection, over-the-air (OTA) security updates, and supply chain risk management to prevent cyberattacks targeting ECUs, telematics, V2X communication, and ADAS systems. \n\n For Indian automakers exporting to the U.S., NHTSA cybersecurity compliance is crucial to ensure market access and consumer trust. The guidelines recommend a layered cybersecurity approach, including threat modeling, vulnerability assessments, encryption, and penetration testing. While not legally binding, adherence to these best practices helps OEMs avoid potential cybersecurity liabilities, recalls, and reputational damage. The NHTSA also encourages collaboration between automakers, regulatory bodies, and cybersecurity researchers to proactively mitigate emerging threats. \n \n Beyond traditional automobiles, NHTSA’s cybersecurity principles are relevant to electric vehicles (EVs), fleet management, and autonomous mobility solutions. Indian OEMs, Tier-1 suppliers, and smart mobility providers can leverage these best practices to enhance vehicle cybersecurity, align with international standards like ISO/SAE 21434 and UNECE WP.29, and strengthen cybersecurity defenses for next-gen transportation systems. By adopting a proactive cybersecurity strategy, real-time monitoring, and AI-driven threat detection, Indian manufacturers can improve resilience, reduce cyber risks, and position themselves as leaders in secure automotive innovation.",

                  "IEC 62443 – Industrial Communication Networks – Network and System Security is a globally recognized cybersecurity standard that defines best practices for protecting industrial automation and control systems (IACS). It provides a risk-based cybersecurity framework to secure industrial networks, SCADA systems, IoT-enabled infrastructure, and OT (Operational Technology) environments.  \n\n The standard applies to industrial sectors such as energy, manufacturing, transportation, and critical infrastructure, ensuring protection against cyber threats, unauthorized access, and system disruptions. By implementing network segmentation, secure remote access, and threat detection, IEC 62443 helps organizations build resilient and cyber-secure industrial environments. \n\n For Indian energy, rail, and next-gen mobility sectors, IEC 62443 is critical for securing smart grids, automated metro systems, and intelligent transport infrastructure. The standard mandates risk assessments, security policies, and secure integration of IT and OT networks, reducing the risks of ransomware, supply chain attacks, and industrial espionage. Compliance with IEC 62443 ensures that OEMs, utility providers, and infrastructure operators align with international best practices while meeting cybersecurity mandates from CERT-In, NCIIPC, and the Central Electricity Authority (CEA) in India. \n \n As industries adopt AI-driven automation, IoT connectivity, and cloud-based industrial management, IEC 62443 plays a key role in ensuring secure and resilient digital transformation. Indian power grids, automotive manufacturing plants, metro rail systems, and next-gen smart city projects can leverage this framework to enhance security, ensure regulatory compliance, and future-proof industrial operations. By integrating Zero Trust principles, continuous monitoring, and robust network security, organizations can reduce cyber risks and improve overall system resilience in an increasingly interconnected world.",

                  "The General Data Protection Regulation (GDPR) is a European Union (EU) data protection law that mandates strict privacy controls, data security measures, and user consent requirements for organizations handling personal data of EU citizens. For the Automotive, Rail, and Next-Gen Mobility sectors, GDPR is critical as connected vehicles, smart rail systems, and autonomous mobility solutions collect vast amounts of user data, including GPS locations, driving patterns, biometric authentication, and in-vehicle communications. This regulation ensures that automakers, railway operators, and mobility providers implement secure data processing practices, encryption, and user rights management to prevent unauthorized access, data breaches, and privacy violations. \n\n For Indian automakers, railway operators, and smart mobility companies exporting to or operating in the EU, GDPR compliance is mandatory. Companies must establish Privacy by Design frameworks, obtain explicit user consent for data collection, and implement robust data protection mechanisms. GDPR also mandates data anonymization, secure cloud storage, third-party data processor accountability, and rapid breach notification. Non-compliance can result in severe financial penalties, up to €20 million or 4% of global revenue, and reputational damage for companies failing to safeguard user data. \n \n Beyond compliance, GDPR sets a global benchmark for automotive and mobility data privacy, influencing Indian data protection laws such as the Digital Personal Data Protection (DPDP) Act, 2023. As smart mobility expands with IoT-enabled transport systems, connected EVs, and AI-driven fleet management, adhering to GDPR principles helps Indian businesses build consumer trust, strengthen cybersecurity posture, and enable seamless market entry into GDPR-regulated regions. By adopting Privacy by Design, strong encryption, and user-centric data policies, Indian companies can position themselves as leaders in ethical and secure data  management in the global automotive and transportation industry",

                  "Emerging U.S. regulations on foreign technology in connected vehicles aim to restrict foreign-made hardware, software, and digital infrastructure in automated, electric, and smart vehicles due to national security risks. Agencies like NHTSA, the Department of Commerce, and the FCC are tightening controls on foreign telematics, GPS, V2X systems, and AI-driven components to prevent cybersecurity threats and unauthorized data access in U.S. markets. \n\n For Indian automakers and Tier-1 suppliers exporting to the U.S., these regulations demand stricter supply chain compliance, cybersecurity assurance, and removal of restricted foreign components. Companies must align with NHTSA cybersecurity best practices, the CHIPS Act (for semiconductor sourcing), and FCC telecom restrictions to avoid regulatory barriers or bans on non-compliant products. \n \n This impacts India’s automotive, rail, and smart mobility sectors, requiring greater supply chain transparency, alternative sourcing for critical vehicle systems, and adherence to U.S. cybersecurity laws. By complying with U.S. trade policies and cybersecurity frameworks, Indian firms can maintain market access while enhancing vehicle security and data protection.",

                  "The rise of electric vehicles (EVs) and charging infrastructure has introduced new cybersecurity challenges, as charging stations, smart grids, and vehicle-to-grid (V2G) networks become increasingly interconnected. EV charging systems rely on cloud-based platforms, IoT sensors, and digital payment gateways, making them potential targets for cyberattacks, data breaches, and unauthorized remote access. Attackers could exploit vulnerabilities in charging station software, RFID-based authentication, or  communication protocols (OCPP, ISO 15118) to steal user data, disrupt charging networks, or manipulate grid demand. \n\n To mitigate these risks, EV charging providers, utility companies, and automotive OEMs must implement end-to-end cybersecurity measures, including network segmentation, encryption, secure firmware updates, and Zero Trust authentication. Compliance with cybersecurity standards like IEC 62443 (industrial network security), ISO 27001 (data security), and NIST guidelines is essential for securing charging stations, payment systems, and V2G integrations. Additionally, penetration testing, real-time threat monitoring, and anomaly detection can help identify and prevent unauthorized access or malware attacks targeting EV infrastructure. \n \n For India’s EV ecosystem, securing public and private charging networks is critical as the country accelerates EV adoption and smart grid development. Utility providers, charging station operators, and automakers must align with global cybersecurity best practices to ensure resilient, tamper-proof, and secure charging ecosystems. Strengthening cloud security, securing wireless communication, and ensuring regulatory compliance will help Indian EV companies maintain global competitiveness while protecting users from cyber risks associated with connected charging infrastructure.",

                  "As EVs become more connected, they generate vast amounts of personal and operational data, including GPS locations, driving behavior, payment transactions, and vehicle diagnostics. Ensuring data protection compliance is critical to prevent unauthorized access, cyberattacks, and privacy breaches. Regulations like GDPR (EU), CCPA (U.S.), India’s DPDP Act, and ISO 27001 mandate secure data collection, storage, and sharing practices to protect user privacy in EV ecosystems, particularly in charging networks, cloud-based telematics, and V2G communication. \n\n To comply, EV manufacturers, charging operators, and mobility service providers must implement end-to-end encryption, user consent management, secure cloud storage, and role-based access control (RBAC). ISO 15118 (secure V2G communication), PCI DSS (payment security), and NIST cybersecurity frameworks define best practices for data encryption, authentication, and breach response mechanisms. Regular data audits, penetration testing, and incident reporting protocols help ensure compliance with global data protection laws. \n \n For India’s EV and smart mobility sectors, aligning with global and national data protection regulations is crucial to secure user data, prevent cyber risks, and enable cross-border market access. Strengthening secure OTA updates, AI-driven anomaly detection, and privacy-by-design principles will help Indian automakers and charging network operators meet compliance standards while enhancing consumer trust in EV data security",

                  "As electric vehicles (EVs) become more interconnected with smart grids, cybersecurity threats to energy distribution, grid stability, and charging infrastructure are rising. Smart grids enable real-time communication between EVs, charging stations, and power utilities, making them potential targets for cyberattacks such as grid manipulation, ransomware, data breaches, and denial-of-service (DoS) attacks. If compromised, attackers could disrupt EV charging operations, overload power grids, or even manipulate energy pricing, leading to widespread blackouts and financial losses. \n\n To mitigate these risks, utilities, charging infrastructure providers, and automotive OEMs must implement robust cybersecurity measures in smart grid-connected EV ecosystems. This includes network segmentation, Zero Trust security models, encryption for V2G (Vehicle-to-Grid) communications, AI-driven anomaly detection, and real-time monitoring. Standards like IEC 62443 (industrial cybersecurity), ISO 15118 (secure V2G communication), and NIST Smart Grid Cybersecurity Guidelines define best practices for securing grid-connected EVs, charging networks, and energy management platforms. Additionally, multi-factor authentication (MFA), intrusion detection systems (IDS), and secure firmware updates are essential to prevent unauthorized grid access and cyberattacks. \n\n For India’s EV and power sectors, securing smart grid interactions is crucial as the country scales EV adoption and renewable energy integration. Utility providers, grid operators, and charging network providers must align with global cybersecurity frameworks to protect against cyber threats that could impact energy supply, EV fleet operations, and public infrastructure. Strengthening secure grid architectures, adopting AI-driven cybersecurity tools, and ensuring regulatory compliance will help India develop a resilient, cyber-secure EV ecosystem while maintaining stable and efficient energy distribution"
                ][parseInt(activeTab.replace("tab", "")) - 1]
              }
            </p>

            {/* <button
              style={styles.knowMoreButton}
              onClick={handleKnowMoreClick}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68a00")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "rgb(236 115 34)")}
              className="know-more-btn"
            >
              Know More
            </button> */}

            {Array.from({ length: 9 }, (_, index) => {
              const tabId = `tab${index + 1}`;
              return (
                activeTab === tabId && (
                  <button key={tabId} onClick={() => handleKnowMoreClickss(tabId)}
                    style={{ ...styles.knowMoreButton, ...(window.innerWidth <= 768 ? styles.mobileKnowMoreButton : {}) }}
                    className="know-more-btn"
                  >
                    Know More
                  </button>
                )
              );
            })}


          </div>

        </div>
      </div>

      {/* Dot Navigation */}
      <div style={styles.dotNav}>
        {[...Array(9)].map((_, index) => {
          const tab = `tab${index + 1}`;
          return (
            <div
              key={tab}
              style={{
                ...styles.dot,
                ...(activeTab === tab ? styles.activeDot : {}),
              }}
              onClick={() => handleTabClick(tab)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Autmptivemobilityverticaltab;
