import React, { useState, useEffect, useRef } from "react";
import Tab1Image from "../img/envision/aerospace/tabsimages/traficaerospace.jpg";
import Tab2Image from "../img/envision/aerospace/tabsimages/cybersecurityaero.jpg";
import Tab3Image from "../img/envision/aerospace/tabsimages/ceaaero.jpg";
import Tab4Image from "../img/envision/aerospace/tabsimages/aerocyber1.jpg";
import Tab5Image from "../img/envision/aerospace/tabsimages/[freepicdownloader.com]-generative-ai-military-fighter-jets-patrol-air-launch-missiles-medium.jpg";
import Tab6Image from "../img/envision/aerospace/tabsimages/animatedaerospace.jpg";
import Tab7Image from "../img/envision/aerospace/tabsimages/jhkk.jpg";
import Tab8Image from "../img/envision/aerospace/tabsimages/futuristic-time-machine.jpg";
import Tab9Image from "../img/envision/aerospace/tabsimages/space-travel-collage-design.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faTruck, faGear, faMicrochip, faSlidersH, faWifi, faCogs, faCloud, faVial, faTablet, faNetworkWired, faDesktop, faLaptop } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
const AeroVerticalTabss = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [isAutoPlayActive, setIsAutoPlayActive] = useState(true); // State to manage autoplay

  const tabContainerRef = useRef(null);
  // const handleTabClick = (tabId) => {
  //   setActiveTab(tabId);
  // };
  const handleKnowMoreFirstClick = () => {
    navigate("/documentaerospacepage#AerospaceDocumentDatatabs");
  };

  const navigate = useNavigate(); // Initialize navigate

  const handleKnowMoreClick = () => {
    navigate("/documentaerospacepage#AerospaceDocumentDatatabs");
  };

  const [isHovered, setIsHovered] = useState(false);

  // Autoplay effect to change tabs every 3 seconds (3000ms)
  useEffect(() => {
    let tabInterval;

    // Start interval only if autoplay is active and not hovered
    if (!isHovered && isAutoPlayActive) {
      tabInterval = setInterval(() => {
        setActiveTab((prevTab) => {
          const nextTabNum = parseInt(prevTab.replace("tab", "")) % 8 + 1;
          return `tab${nextTabNum}`;
        });
      }, 3000);
    }

    return () => clearInterval(tabInterval);
  }, [activeTab, isHovered, isAutoPlayActive]); // Add isAutoPlayActive to the dependency array

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsAutoPlayActive(false); // Stop auto-play when tab is clicked
  };
  // Scroll the active tab button into view inside tabNav
  useEffect(() => {
    if (tabContainerRef.current) {
      const activeTabElement = document.getElementById(activeTab);
      if (activeTabElement) {
        activeTabElement.scrollIntoView({
          behavior: "smooth",
          block: "nearest", // Ensures only the tab button is scrolled, not the entire card
        });
      }
    }
  }, [activeTab]);


  const styles = {
    container: {
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
      width: "80%",
      margin: "50px auto",

    },
    tabNav: {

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
      backgroundColor: "rgb(254 153 0)",
      color: "#fff",
    },
    card: {
      // display: "flex",
      alignItems: "center",
      padding: "20px",
      borderRadius: "15px",
      backgroundColor: "#fff",
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
      width: "100%",
      // marginLeft: "10px",
      cursor: "pointer",
      height: "350px",
      overflowY: "auto"

    },
    image: {
      width: "382px",
      height: "274px",
      borderRadius: "10px",
      marginRight: "20px",
      marginTop: "50px"
    },
    textContent: {
      flex: 1,
      textAlign: "justify !important",
      color: "#333",
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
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
      backgroundColor: "rgb(254 153 0)",
    },
    knowMoreButton: {
      marginTop: "15px",
      padding: "10px 20px",
      backgroundColor: "rgb(254 153 0)",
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
    tabdata: {
      overflowx: "auto",
      whiteSpace: "nowrap"

    }


  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        <span style={{ color: "rgb(254 153 0)" }}>Regulatory Compliance</span> Services
      </h1>
      <div style={styles.container}
        className="tabclass-container-data"
      >
        {/* <div style={styles.tabNav} className="tabdata"  ref={tabContainerRef}>
          <button
            style={{
              ...styles.tabButton,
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
            className="tab-button-width"
          >
            ITAR (International Traffic in Arms Regulations) compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab2" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab2")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab2") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab2") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            Cybersecurity Maturity Model Certification (CMMC) compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab3" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab3")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab3") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab3") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            ICAO Cybersecurity Guidelines compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab4" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab4")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab4") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab4") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            EU GDPR (General Data Protection Regulation) compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab5" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab5")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab5") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab5") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            SWIFT Customer Security Controls Framework (CSCF) compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab6" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab6")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab6") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab6") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            DO-326A (Airworthiness Security Process for Aircraft Systems) compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab7" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab7")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab7") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab7") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            Industrial Control Systems (ICS) Security Guidelines compliance
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "tab8" ? styles.activeTabButton : {}),
            }}
            onClick={() => handleTabClick("tab8")}
            onMouseEnter={(e) => {
              if (activeTab !== "tab8") {
                e.currentTarget.style.backgroundColor = "#000";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "tab8") {
                e.currentTarget.style.backgroundColor = "";
                e.currentTarget.style.color = "";
              }
            }}
            className="tab-button-width"
          >
            ISO/SAE 21434 (Cybersecurity for Automotive/Aerospace Systems) compliance
          </button>
        </div> */}


        <div style={styles.tabNav} ref={tabContainerRef} className="tabdata">
          {[
            "ITAR (International Traffic in Arms Regulations) ",
            "Cybersecurity Maturity Model Certification (CMMC)",
            "ICAO Cybersecurity Guidelines",
            "EU GDPR (General Data Protection Regulation)",
            "SWIFT Customer Security Controls Framework (CSCF)",
            "DO-326A (Airworthiness Security Process for Aircraft Systems)",
            "Industrial Control Systems (ICS) Security Guidelines",
            "ISO/SAE 21434 (Cybersecurity for Automotive/Aerospace Systems)",
          ].map((tab, index) => {
            const tabId = `tab${index + 1}`;
            return (
              <button
                key={tabId}
                id={tabId}
                style={{
                  ...styles.tabButton,
                  ...(activeTab === tabId ? styles.activeTabButton : {}),
                }}
                onClick={() => handleTabClick(tabId)}
                className="tab-button-width"
              >
                {tab} compliance
              </button>
            );
          })}
        </div>


        <div
          style={styles.card}
          className="card-data-vertica-tabs"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={{
              tab1: Tab1Image,
              tab2: Tab2Image,
              tab3: Tab3Image,
              tab4: Tab4Image,
              tab5: Tab5Image,
              tab6: Tab6Image,
              tab7: Tab7Image,
              tab8: Tab8Image,
              tab9: Tab9Image,
            }[activeTab]}
            alt="Healthcare"
            style={styles.image}
            className="tab-image-data"
          />

          <div style={styles.textContent}>
            {/* Render content based on the activeTab */}
            <p
              style={{
                textAlign: "justify",
                // marginTop: "320px",
                whiteSpace: "pre-line",
                fontFamily: '"Helvetica Neue", Arial, sans-serif',
              }}
              className="aero-tab-one-data"
            >
              {
                [
                  "The International Traffic in Arms Regulations (ITAR) is a U.S. regulatory framework ensuring that defence-related articles, services, and technical data are securely controlled to prevent unauthorized access. ITAR compliance is crucial for organizations involved in manufacturing, exporting, or handling military and defence-related products, including aerospace, defence contracting, and dual-use technologies. ITAR mandates strict export controls, licensing requirements, and access restrictions to safeguard U.S. military technologies from unauthorized foreign entities. Companies must register with the U.S. Department of State’s Directorate of Defence Trade Controls (DDTC) and implement robust security measures to protect controlled technical data from cyber threats, unauthorized disclosures, and foreign influence. Regular audits and inspections by DDTC, U.S. Customs, and compliance officers ensure adherence to ITAR requirements. Non-compliance can result in severe penalties, export bans, criminal charges, and reputational damage, reinforcing the importance of maintaining stringent access controls, proper documentation.",
                  "The Cybersecurity Maturity Model Certification (CMMC) is a U.S. Department of Defence (DoD) framework designed to enhance cybersecurity protections for defence contractors handling Federal Contract Information (FCI) and Controlled Unclassified Information (CUI). It applies to aerospace, defence, and supply chain companies working with the DoD to prevent cyber threats and safeguard national security. CMMC establishes a tiered cybersecurity maturity model (Level 1 to Level 3) with progressive security requirements, including access control, incident response, security assessments, and data encryption. Organizations must meet specific cybersecurity standards based on their contract sensitivity and undergo third-party assessments to verify compliance before securing defence contracts. Regular audits by Certified Third-Party Assessment Organizations (C3PAOs) and compliance reviews by the Cyber Accreditation Body (Cyber AB) ensure that defence contractors maintain strict cybersecurity postures. Non-compliance can lead to loss of DoD contracts, security breaches, and regulatory penalties, emphasizing the need for continuous security.",
                  "The International Civil Aviation Organization (ICAO) Cybersecurity Guidelines establish a global framework for securing aviation infrastructure, protecting critical data, and mitigating cyber threats in the civil aviation and aerospace industries. These guidelines help airlines, airports, air navigation service providers (ANSPs), and aerospace manufacturers ensure safe and resilient aviation operations against cyber risks. ICAO’s cybersecurity framework mandates risk-based security measures, information sharing, and cybersecurity governance for aviation stakeholders. Compliance requires implementation of robust cybersecurity policies, secure data communication protocols, network protection mechanisms, and real-time threat monitoring. Organizations must align with ICAO Annex 17 (Security), Annex 19 (Safety Management Systems), and the Aviation Cybersecurity Strategy (2020–2030). Regular cybersecurity audits, penetration testing, and compliance assessments are conducted by national civil aviation authorities (CAAs) and international regulatory bodies to ensure adherence. Non-compliance can result in regulatory actions, increased cyber vulnerabilities.",
                  "The EU General Data Protection Regulation (GDPR) enforces strict data privacy and security measures for aerospace and defense organizations handling personally identifiable information (PII) in defense contracts, supply chains, and cross-border collaborations. Compliance requires data encryption, access controls, consent management, and Data Protection Impact Assessments (DPIAs) for sensitive data. Organizations must implement privacy-by-design, secure international data transfers, and incident response plans to prevent breaches. Regular audits by EU Data Protection Authorities (DPAs) ensure adherence, with non-compliance leading to fines up to €20 million or 4% of global revenue. Aerospace and defence firms must adopt cyber resilience strategies and strong data governance to protect critical infrastructure and maintain regulatory integrity. protecting critical data, and mitigating cyber threats in the civil aviation and aerospace industries.",
                  "The SWIFT Customer Security Controls Framework (CSCF) is a global cybersecurity standard designed to secure financial transactions and prevent cyber fraud across banks, financial institutions, and SWIFT network users. It mandates strict security controls to protect SWIFT-connected systems from cyber threats. Compliance requires multi-factor authentication (MFA), endpoint security, access controls, secure network segmentation, and real-time threat monitoring. Organizations must implement risk-based security measures, incident response plans, and regular security testing to safeguard financial messaging operations. Regular independent audits and security attestations ensure adherence, with non-compliance leading to increased fraud risks, regulatory penalties, and reputational damage. To maintain SWIFT compliance, financial institutions must continuously enhance cybersecurity resilience, monitor evolving threats, and align with global banking security regulations.",
                  "The DO-326A standard, developed by RTCA and EUROCAE, establishes a cybersecurity framework for aircraft systems, ensuring airworthiness and protection against cyber threats. It applies to aircraft manufacturers, avionics suppliers, and maintenance organizations, addressing security risks in aviation systems, software, and communication networks. Compliance requires threat identification, risk assessment, security architecture development, and continuous monitoring throughout the aircraft lifecycle. Organizations must implement secure software development, network protection, and incident response plans to mitigate cyber vulnerabilities in onboard and connected systems. Regular compliance audits, penetration testing, and regulatory reviews by aviation authorities (FAA, EASA, and ICAO) ensure adherence. Non-compliance can result in certification delays, operational risks, and regulatory penalties, making DO-326A a critical standard for maintaining aviation cybersecurity and flight safety.",
                  "ICS security guidelines protect critical infrastructure, manufacturing, energy, aerospace, and defence from cyber threats targeting SCADA, DCS, and IIoT systems. Compliance requires network segmentation, MFA, encryption, access control, monitoring, and incident response to secure Operational Technology (OT). Organizations must conduct risk assessments, patch management, and threat intelligence integration to prevent cyberattacks. Regular audits by NIST (SP 800-82), IEC 62443, CISA (U.S.), and CERT-In (India) ensure adherence. Non-compliance can lead to downtime, penalties, and cyber risks, making ICS security critical for resilient operations.protecting critical data, and mitigating cyber threats in the civil aviation and aerospace industries.protecting critical data, and mitigating cyber threats in the civil aviation and aerospace industries.from cyber threats targeting SCADA, DCS, and IIoT systems. Compliance requires network segmentation, MFA, encryption, access control, monitoring, and incident response to secure Operational Technology (OT).",
                  "The ISO/SAE 21434 standard establishes a cybersecurity framework for automotive and aerospace electronic systems, ensuring protection against cyber threats throughout the vehicle and aircraft lifecycle. It applies to OEMs, Tier-1 & Tier-2 suppliers, avionics manufacturers, and cybersecurity service providers. Compliance mandates risk assessment, threat analysis, secure software development, encryption, penetration testing, and incident response to safeguard connected and autonomous vehicle/aircraft systems. Organizations must implement continuous monitoring, secure over-the-air (OTA) updates, and vulnerability management to mitigate cyber risks. Regular compliance audits, cybersecurity testing, and regulatory assessments ensure adherence. Non-compliance can lead to security breaches, regulatory fines, and operational failures, making ISO/SAE 21434 essential for securing modern transportation systems against cyber threats.and incident response to safeguard connected and autonomous vehicle/aircraft systems."
                ][parseInt(activeTab.replace("tab", "")) - 1]
              }
            </p>

            <button
              style={styles.knowMoreButton}
              onClick={handleKnowMoreFirstClick}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68a00")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "rgb(254 153 0)")}
              className="know-more-btn"
            >
              Know More
            </button>
          </div>



        </div>


      </div>

      {/* Dot Navigation */}
      <div style={styles.dotNav}>
        {[...Array(8)].map((_, index) => {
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

export default AeroVerticalTabss;
