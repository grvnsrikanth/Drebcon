import React, { useState, useEffect, useRef } from "react";
import Tab1Image from "../img/envision/homeservices/updated/HEALTHCARE & LIFE SCIENCES - 05(MDR).jpg";
import Tab2Image from "../img/envision/homeservices/updated/HEALTHCARE & LIFE SCIENCES - 07(IVDR).jpg";
import Tab3Image from "../img/envision/homeservices/updated/HEALTHCARE & LIFE SCIENCES - 09(WEEE).jpg";
import Tab4Image from "../img/envision/homeservices/updated/HEALTHCARE & LIFE SCIENCES - 09(HIPPAA).jpg";
import Tab5Image from "../img/envision/homeservices/updated/HEALTHCARE & LIFE SCIENCES - 10(FDA).jpg";
import Tab6Image from "../img/envision/healthcare/new/GMP.jpg";
import Tab7Image from "../img/envision/healthcare/new/GCP.jpg";
import Tab8Image from "../img/envision/healthcare/new/canadamediacal.jpg";
import Tab9Image from "../img/envision/healthcare/GMP.jpg"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faTruck, faGear, faMicrochip, faSlidersH, faWifi, faCogs, faCloud, faVial, faTablet, faNetworkWired, faDesktop, faLaptop } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
const Healthverticalcards = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [isAutoPlayActive, setIsAutoPlayActive] = useState(true); // State to manage autoplay
  const tabContainerRef = useRef(null);
  // const handleTabClick = (tab) => setActiveTab(tab);

  const navigate = useNavigate(); // Initialize navigate
  // const handleKnowMoreClick = () => {
  //   // Navigate to the documentaerospacepage with the specific hash
  //   navigate("/documentHealthcarePage#documentHealthcarePageone");
  // };
  const handleKnowMoreClick = (tabId) => {
    console.log("Navigating to:", tabId);
    navigate(`/documentHealthcarePage?activeTab=${tabId}#documentHealthcarePageone`);

    setTimeout(() => {
      const targetElement = document.getElementById("documentHealthcarePageone");
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 700);
  };


  const [isHovered, setIsHovered] = useState(false);
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsAutoPlayActive(false); // Stop auto-play when tab is clicked
  };
  // Autoplay effect to change tabs every 3 seconds (3000ms)
  useEffect(() => {
    let tabInterval;

    if (!isHovered && isAutoPlayActive) {
      tabInterval = setInterval(() => {
        setActiveTab((prevTab) => {
          const nextTabNum = parseInt(prevTab.replace("tab", "")) % 8 + 1;
          return `tab${nextTabNum}`;
        });
      }, 3000);
    }

    return () => clearInterval(tabInterval);
  }, [activeTab, isHovered, isAutoPlayActive]);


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
      alignItems: "center",
      padding: "20px",
      borderRadius: "15px",
      backgroundColor: "#fff",
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
      width: "100%",
      // marginLeft:"10px",
      cursor: "pointer",
      height: "350px",
      overflowY: "auto",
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
      height:"290px"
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
    <div>
      <h1 style={{ textAlign: "center" }}>
        <span style={{ color: "rgb(236 115 34)" }}>Regulatory Compliance </span>Services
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
            'MDR - EU’s Medical Device Regulation (MDR 2017/745)',
            'IVDR - EU’s IVDR - In Vitro Diagnostic Medical Device Regulation (IVDR)',
            'WEEE - EU’s Waste Electrical and Electronic Equipment (WEEE)',
            'HIPPAA',
            'FDA Regulations (21 CFR Part 11/820)',
            'DPDP Act 2023 compliance',
            'GMP (Good manufacturing practices) compliance',
            'GCP (Good Clinical Practices) compliance',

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
                    e.currentTarget.style.backgroundColor = ''; // Revert background on mouse leave
                    e.currentTarget.style.color = ''; // Revert text color on mouse leave
                  }
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div style={styles.card} className="card-data-vertica-tabs"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={{ tab1: Tab1Image, tab2: Tab2Image, tab3: Tab3Image, tab4: Tab4Image, tab5: Tab5Image, tab6: Tab8Image, tab7: Tab9Image, tab8: Tab6Image, tab9: Tab7Image }[activeTab]}
            alt="Healthcare"
            style={styles.image}
            className="tab-image-data"
          />
          {/* <div style={styles.textContent}>
            <p style={{textAlign:"justify"}}>
              {[ 
                "The EU Medical Device Regulation (MDR 2017/745) ensures the safety and quality of medical devices in the European market through strict requirements for clinical evaluation, risk management, and post-market surveillance. Compliance is verified via Notified Body assessments, with only certified devices allowed for sale. \n \n MDR mandates robust post-market surveillance, cybersecurity measures, and Unique Device Identification (UDI) for traceability. Manufacturers must maintain continuous clinical evaluations and risk management plans while adhering to strict vigilance reporting and transparency requirements. \n \n MDR mandates robust post-market surveillance, cybersecurity measures, and Unique Device Identification (UDI) for traceability. Manufacturers must maintain continuous clinical evaluations and risk management plans while adhering to strict vigilance reporting and transparency requirements.\n \n Regular audits and inspections by Notified Bodies and Competent Authorities assess ongoing compliance. Failure to meet MDR standards can result in corrective actions, recalls, or loss of market authorization, ensuring patient safety and regulatory integrity ",
                "The EU In Vitro Diagnostic Medical Device Regulation (IVDR 2017/746) establishes strict regulatory requirements for the safety, performance, and quality of in vitro diagnostic (IVD) medical devices in the European market. It mandates rigorous risk-based classification, clinical evidence, and post-market surveillance to ensure compliance before products are placed on the market, with assessments conducted by Notified Bodies for higher-risk IVDs. \n \n   IVDR enforces robust performance evaluation, traceability through Unique Device Identification (UDI), and strengthened post-market surveillance. Manufacturers must continuously generate clinical and analytical performance data, implement risk management plans, and adhere to strict reporting and vigilance requirements to ensure ongoing regulatory alignment.",
                "The EU Waste Electrical and Electronic Equipment (WEEE) Directive mandates the collection, recycling, and environmentally responsible disposal of electronic and electrical waste to reduce environmental impact. Producers of electrical and electronic equipment (EEE) must ensure proper waste management, product labeling, and extended producer responsibility (EPR) to comply with WEEE regulations. \n \n WEEE enforces strict take-back schemes, recycling targets, and tracking systems to ensure sustainable waste disposal. Manufacturers must register with national authorities, implement proper labeling (crossed-out wheeled bin symbol), and maintain records of waste collection, treatment, and recycling processes to support compliance. \n \n Regular audits and inspections by national regulatory bodies assess compliance with WEEE obligations. Non-compliance can lead to fines, product restrictions, or penalties, reinforcing the directive’s commitment to environmental sustainability and responsible e-waste management ",
                "The Health Insurance Portability and Accountability Act (HIPAA) establishes privacy, security, and breach notification standards to protect sensitive health information (PHI/ePHI) in the U.S. Healthcare providers, insurers, and business associates must implement administrative, physical, and technical safeguards to ensure data confidentiality and prevent unauthorized access. \n \n HIPAA mandates risk assessments, access controls, encryption, and incident response measures to secure electronic health records (EHRs) and prevent breaches. Organizations must follow strict policies for data sharing, patient rights, and breach reporting, ensuring compliance with the Privacy Rule, Security Rule, and Breach Notification Rule. \n \n Regular audits and enforcement actions by the Office for Civil Rights (OCR) verify compliance. Non-compliance can result in fines, corrective action plans, and legal penalties, reinforcing HIPAA’s commitment to data protection and patient privacy in healthcare. ",
                "The U.S. Food and Drug Administration (FDA) enforces 21 CFR Part 11 for electronic records and signatures and 21 CFR Part 820 for medical device quality systems, ensuring data integrity, product safety, and regulatory compliance. Manufacturers must establish documented controls, validation procedures, and quality management systems (QMS) to meet FDA requirements. \n \n 21 CFR Part 11 mandates secure electronic records, audit trails, user authentication, and data integrity controls for systems managing regulated information. 21 CFR Part 820 (Quality System Regulation - QSR) requires design controls, risk management, supplier oversight, CAPA (Corrective and Preventive Actions), and post-market surveillance to ensure medical device safety and effectiveness. \n \n FDA audits and inspections assess compliance with these regulations. Non-compliance can result in warning letters, product recalls, fines, or regulatory actions, reinforcing the agency’s focus on public health, patient safety, and quality assurance in the medical device industry.",
                "The Digital Personal Data Protection (DPDP) Act 2023 establishes a comprehensive legal framework for processing and protecting personal data in India. It mandates organizations to ensure lawful data collection, informed consent, data minimization, and security safeguards while handling digital personal data. The Act applies to both Indian and foreign entities processing data of individuals in India. \n \n Organizations must implement robust data protection measures, including purpose limitation, storage restrictions, grievance redressal mechanisms, and breach reporting. The Act introduces the Data Protection Board of India (DPBI) to oversee compliance, enforce penalties, and handle disputes. Entities handling significant volumes of personal data may be designated as Significant Data Fiduciaries (SDFs) and must adhere to stricter security and accountability obligations, including data audits and impact assessments. \n \n Non-compliance with DPDP Act provisions can lead to penalties up to ₹250 crore for data breaches, unauthorized processing, or failure to protect user rights. Regular audits, consent management, and privacy-by-design principles are crucial for organizations to ensure compliance, fostering trust, accountability, and responsible data handling in India’s digital ecosystem.",
                "Good Manufacturing Practices (GMP) ensure that products, especially in pharmaceuticals, medical devices, food, and cosmetics, are consistently produced and controlled according to quality standards. GMP regulations focus on hygiene, documentation, process validation, and quality control to minimize risks of contamination, defects, and regulatory non-compliance. \n \n Manufacturers must implement standard operating procedures (SOPs), raw material testing, personnel training, equipment calibration, and cleanroom practices to ensure product safety and consistency. Batch records, quality audits, and deviation handling are essential for maintaining compliance with global GMP regulations such as WHO GMP, US FDA GMP (21 CFR Part 210/211), EU GMP, and Indian Schedule M GMP. \n \n Regulatory inspections and audits by agencies like the FDA, EMA, WHO, and CDSCO verify GMP adherence. Non-compliance can lead to warning letters, production shutdowns, product recalls, or market bans, reinforcing the importance of quality assurance, risk management, and regulatory oversight in manufacturing",
                "Good Clinical Practices (GCP) is an international ethical and scientific quality standard for designing, conducting, recording, and reporting clinical trials involving human participants. GCP ensures data integrity, participant safety, and regulatory compliance across pharmaceutical, biotechnology, and medical device trials. It is enforced by regulatory agencies such as the US FDA, EMA, ICMR (India), CDSCO, and ICH-GCP guidelines. \n \n Compliance requires ethical approval (Institutional Review Board/Independent Ethics Committee - IRB/IEC), informed consent, risk assessment, protocol adherence, and adverse event reporting. Sponsors, investigators, and clinical research organizations (CROs) must maintain accurate documentation, data monitoring, and trial transparency to ensure scientific validity and regulatory approval. \n \n Regulatory audits and inspections assess compliance with GCP guidelines. Non-compliance can lead to trial suspension, data rejection, legal penalties, or sponsor disqualification, reinforcing the importance of participant rights, safety, and ethical research conduct in clinical trials",
                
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
                // marginTop: "350px",
                whiteSpace: "pre-line",
              }}
              // className="health-card-one-data"
              className={` 
                ${activeTab === "tab2" } 
          
                `


              }
            >
              {
                [
                  "The EU Medical Device Regulation (MDR 2017/745) ensures the safety and quality of medical devices in the European market through strict requirements for clinical evaluation, risk management, and post-market surveillance. Compliance is verified via Notified Body assessments, with only certified devices allowed for sale. \n \n MDR mandates robust post-market surveillance, cybersecurity measures, and Unique Device Identification (UDI) for traceability. Manufacturers must maintain continuous clinical evaluations and risk management plans while adhering to strict vigilance reporting and transparency requirements. \n \n Regular audits and inspections by Notified Bodies and Competent Authorities assess ongoing compliance. Failure to meet MDR standards can result in corrective actions, recalls, or loss of market authorization, ensuring patient safety and regulatory integrity ",
                  "The EU In Vitro Diagnostic Medical Device Regulation (IVDR 2017/746) establishes strict regulatory requirements for the safety, performance, and quality of in vitro diagnostic (IVD) medical devices in the European market. It mandates rigorous risk-based classification, clinical evidence, and post-market surveillance to ensure compliance before products are placed on the market, with assessments conducted by Notified Bodies for higher-risk IVDs. \n \n   IVDR enforces robust performance evaluation, traceability through Unique Device Identification (UDI), and strengthened post-market surveillance. Manufacturers must continuously generate clinical and analytical performance data, implement risk management plans, and adhere to strict reporting and vigilance requirements to ensure ongoing regulatory alignment. IVDR enforces robust performance evaluation, traceability through Unique Device Identification (UDI).It mandates rigorous risk-based classification, clinical evidence, and post-market surveillance to ensure compliance before products are placed on the market, with assessment. \n \n Regular audits and inspections by Notified Bodies and Competent Authorities verify compliance with IVDR. Non-compliance can result in corrective actions, product recalls, or market withdrawal, reinforcing the regulation’s focus on patient safety, diagnostic accuracy, and regulatory integrity .",
                  "The EU Waste Electrical and Electronic Equipment (WEEE) Directive mandates the collection, recycling, and environmentally responsible disposal of electronic and electrical waste to reduce environmental impact. Producers of electrical and electronic equipment (EEE) product labeling, and extended producer responsibility (EPR) to comply with WEEE regulations. \n \n WEEE enforces strict take-back schemes, recycling targets, and tracking systems to ensure sustainable waste disposal. Manufacturers must register with national authorities, implement proper labeling (crossed-out wheeled bin symbol), and maintain records of waste collection, treatment, and recycling processes to support compliance. \n \n Regular audits and inspections by national regulatory bodies assess compliance with WEEE obligations. Non-compliance can lead to fines, product restrictions, or penalties, reinforcing the directive’s commitment to environmental sustainability and responsible e-waste management .",
                  "The Health Insurance Portability and Accountability Act (HIPAA) establishes privacy, security, and breach notification standards to protect sensitive health information (PHI/ePHI) in the U.S. Healthcare providers, insurers, and business associates must implement administrative, physical, and technical safeguards to ensure data confidentiality and prevent unauthorized access. \n \n HIPAA mandates risk assessments, access controls, encryption, and incident response measures to secure electronic health records (EHRs) and prevent breaches. Organizations must follow strict policies for data sharing, patient rights, and breach reporting, ensuring compliance with the Privacy Rule, Security Rule, and Breach Notification Rule. \n \n Regular audits and enforcement actions by the Office for Civil Rights (OCR) verify compliance. Non-compliance can result in fines, corrective action plans, and legal penalties, reinforcing HIPAA’s commitment to data protection and patient privacy in healthcare. ",
                  "The U.S. Food and Drug Administration (FDA) enforces 21 CFR Part 11 for electronic records and signatures and 21 CFR Part 820 for medical device quality systems, ensuring data integrity, product safety, and regulatory compliance. Manufacturers must establish documented controls, validation procedures, and quality management systems (QMS) to meet FDA requirements. \n \n 21 CFR Part 11 mandates secure electronic records, audit trails, user authentication, and data integrity controls for systems managing regulated information. 21 CFR Part 820 (Quality System Regulation - QSR) requires design controls, risk management, supplier oversight, CAPA (Corrective and Preventive Actions), and post-market surveillance to ensure medical device safety and effectiveness. \n \n FDA audits and inspections assess compliance with these regulations. Non-compliance can result in warning letters, product recalls, fines, or regulatory actions, reinforcing the agency’s focus on public health, patient safety, and quality assurance in the medical device industry.",
                  "The Digital Personal Data Protection (DPDP) Act 2023 establishes a comprehensive legal framework for processing and protecting personal data in India. It mandates organizations to ensure lawful data collection, informed consent, data minimization. The Act applies to both Indian and foreign entities processing data of individuals in India. \n \n Organizations must implement robust data protection measures, including purpose limitation, storage restrictions. The Act introduces the Data Protection Board of India (DPBI) to oversee compliance, enforce penalties, and handle disputes. Entities handling significant volumes of personal data may be designated as Significant Data Fiduciaries (SDFs) and must adhere. including data audits and impact assessments. \n \n Non-compliance with DPDP Act provisions can lead to penalties up to ₹250 crore for data breaches, unauthorized processing, or failure to protect user rights. Regular audits, consent management, and privacy-by-design principles are crucial for organizations to ensure compliance, fostering trust, accountability, and responsible data handling in India’s digital ecosystem.",
                  "Good Manufacturing Practices (GMP) ensure that products, especially in pharmaceuticals, medical devices, food, and cosmetics, are consistently produced and controlled according to quality standards. GMP regulations focus on hygiene, documentation, process validation, and quality control to minimize risks of contamination, defects, and regulatory non-compliance. \n \n Manufacturers must implement standard operating procedures (SOPs), raw material testing, personnel training, equipment calibration, and cleanroom practices to ensure product safety and consistency. Batch records, quality audits, and deviation handling are essential for maintaining compliance with global GMP regulations such as WHO GMP. \n \n Regulatory inspections and audits by agencies like the FDA, EMA, WHO, and CDSCO verify GMP adherence. Non-compliance can lead to warning letters, production shutdowns, product recalls, or market bans, reinforcing the importance of quality assurance, risk management, and regulatory oversight in manufacturing",
                  "Good Clinical Practices (GCP) is an international ethical and scientific quality standard for designing, conducting, recording, and reporting clinical trials involving human participants. GCP ensures data integrity, participant safety, and regulatory compliance across pharmaceutical, biotechnology, and medical device trials. It is enforced by regulatory agencies such as the US FDA, EMA, ICMR (India), CDSCO, and ICH-GCP guidelines. \n \n Compliance requires ethical approval (Institutional Review Board/Independent Ethics Committee - IRB/IEC), informed consent, risk assessment, protocol adherence, and adverse event reporting. Sponsors, investigators, and clinical research organizations (CROs) must maintain accurate documentation, data monitoring, and trial transparency to ensure scientific validity and regulatory approval. \n \n Regulatory audits and inspections assess compliance with GCP guidelines. Non-compliance can lead to trial suspension, data rejection, legal penalties, or sponsor disqualification, reinforcing the importance of participant rights, safety, and ethical research conduct in clinical trials",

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

            {Array.from({ length: 8 }, (_, index) => {
              const tabId = `tab${index + 1}`;
              return (
                activeTab === tabId && (
                  <button key={tabId} onClick={() => handleKnowMoreClick(tabId)}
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

export default Healthverticalcards;
