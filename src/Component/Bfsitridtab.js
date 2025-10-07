import React, { useState, useEffect, useRef } from "react";
import Tab1Image from "../img/envision/healthcare/bfsinew/securedmodern.jpg";
import Tab2Image from "../img/envision/healthcare/bfsinew/robustrecovery.jpg";
import Tab3Image from "../img/envision/healthcare/bfsinew/transformedapplication.jpg";
import Tab4Image from "../img/envision/healthcare/bfsitabthree/cludbfsi.jpg";
import Tab5Image from "../img/envision/healthcare/bfsitabthree/businessaledgebfsi.jpg";
import Tab6Image from "../img/envision/healthcare/bfsinew/aipoweredcomplainces.jpg";
import Tab7Image from "../img/envision/healthcare/bfsinew/ai-dreven-security.jpg";
import Tab8Image from "../img/envision/healthcare/bfsitabthree/ai-riskmangment.jpg";
import Tab9Image from "../img/envision/healthcare/bfsitabthree/ai-process-automation.jpg";
import Tab10Image from "../img/envision/healthcare/bfsinew/ai-riskmangment.jpg";
import Tab11Image from "../img/envision/healthcare/bfsinew/ai-process-automation.jpg"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faTruck, faGear, faMicrochip, faSlidersH, faWifi, faCogs, faCloud, faVial, faTablet, faNetworkWired, faDesktop, faLaptop } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
const Bfsitridtab = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [isAutoPlayActive, setIsAutoPlayActive] = useState(true); // State to manage autoplay

  const tabContainerRef = useRef(null);
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsAutoPlayActive(false); // Stop auto-play when tab is clicked
  };
  const handleKnowMoreFirstClick = () => {
    navigate("documentBfsipage?tab=tab1#documentBfsipageSEeconddata");
  };

  const navigate = useNavigate(); // Initialize navigate

  const handleKnowMoreClick = (tabId) => {
    console.log("Navigating to:", tabId);
    navigate(`/documentBfsipage#documentBfsipageSEeconddata`);
  
    setTimeout(() => {
      const targetElement = document.getElementById("documentAutomotivaPageone");
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 700);
  };

  const [isHovered, setIsHovered] = useState(false);




  // Autoplay effect to change tabs every 3 seconds (3000ms)
  useEffect(() => {
    let tabInterval;

    if (!isHovered && isAutoPlayActive) {
      tabInterval = setInterval(() => {
        setActiveTab((prevTab) => {
          const nextTabNum = parseInt(prevTab.replace("tab", "")) % 10 + 1;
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
      // marginLeft: "10px",
      height: "350px",
      cursor: "pointer",
      overflowY: "auto"
    },
    image: {
      width: "382px",
      height: "274px",
      borderRadius: "10px",
      marginRight: "20px",
      //   marginTop:"-250px"
    },
    textContent: {
      flex: 1,
      textAlign: "justify !important",
      color: "#333",
      height: "1335px",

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
    <div style={{ marginTop: "100px" }}>
      <h1 style={{ textAlign: "center" }}>
        <span style={{ color: "rgb(236 115 34)" }}>IT Transformation  & GEN AI  </span>Service offerings
      </h1>
      <div style={styles.container}
        className="tabclass-container-data"
      >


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
            'SECURED & MODERN INFRASTRUCTURE',
            'ROBUST DISASTER RECOVERY & BUSINESS CONTINUITY',
            'Transformed Applications (Core Banking, ERP, and Fintech Integration)',
            'Cloud Adoption',
            'BUSINESS ALIGNED IT & SECURITY',
            'AI-Powered Compliance & Regulatory Automation',
            'AI-Driven Cybersecurity & Fraud Detection',
            'AI-Enabled Digital Banking & Customer Experience',
            'AI for Risk Management & Predictive Analytics',
            'AI for Process Automation & Operational Efficiency'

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
            src={{ tab1: Tab1Image, tab2: Tab2Image, tab3: Tab3Image, tab4: Tab4Image, tab5: Tab5Image, tab6: Tab6Image, tab7: Tab7Image, tab8: Tab8Image, tab9: Tab10Image, tab10: Tab11Image, tab11: Tab4Image }[activeTab]}
            alt="Healthcare"
            style={styles.image}
            className="tab-image-data"
          />
          {/* <div style={styles.textContent} >
            <p style={{ textAlign: "justify", whiteSpace: "pre-line" }}>
              {[
                "Problem: Legacy IT infrastructure in BFSI is a major security risk, with unpatched vulnerabilities, outdated security protocols, and lack of integration. Without real-time security monitoring, these systems are vulnerable to cyberattacks, data breaches, and financial fraud. Hackers exploit legacy weaknesses, leading to operational disruptions, regulatory non-compliance, and loss of customer trust.  \n \n How DREBCON Can Help: DREBCON modernizes BFSI infrastructure with AI-driven security, automated patch management, and Zero Trust architecture. We integrate real-time monitoring, advanced encryption, and API-driven interoperability, transforming fragmented legacy systems into a secure, scalable, and future-ready digital ecosystem. Our cloud adoption and fintech interoperability frameworks further enhance agility and resilience. \n \n Result: BFSI enterprises gain hardened cybersecurity, seamless compliance with PCI DSS, RBI Cybersecurity Framework, and GDPR, and real-time fraud detection. By bridging legacy constraints with AI-powered digital transformation, organizations achieve enhanced trust, operational efficiency, and sustainable growth.",
                "Problem: Unplanned disruptions, cyberattacks, and infrastructure failures can cripple BFSI operations, leading to financial losses, regulatory fines, and reputational damage. Many BFSI organizations lack real-time failover systems, automated disaster recovery (DR), and geo-distributed backups, making them vulnerable to prolonged downtimes and data loss in emergencies. \n \n How DREBCON Can Help: DREBCON ensures AI-driven disaster recovery (DR) and business continuity (BCP) with automated failover, real-time risk assessment, and cloud-based redundancy. Our geo-distributed backups, instant recovery mechanisms, and AI-powered predictive analytics proactively detect potential failures and safeguard critical banking operations and customer transactions.  \n \n Result: BFSI organizations achieve near-zero downtime, regulatory-compliant DR readiness (ISO 22301, RBI Business Continuity Guidelines, Basel III), and 24/7 operational resilience. AI-powered real-time incident response ensures continuous banking services and customer trust, even during cyber threats or system outages",
                "Problem: Legacy BFSI applications are siloed, outdated, and vulnerable, lacking scalability, AI integration, and real-time analytics capabilities. Without modernization, financial institutions struggle with high operational costs, security risks, and slow fintech adoption, leading to poor digital experiences and compliance risks. \n \n How DREBCON Can Help: DREBCON modernizes BFSI applications by implementing cloud-native architectures, microservices, and AI-driven automation. We reengineer legacy systems, integrate low-latency APIs, and ensure seamless fintech compatibility, enhancing speed, security, and interoperability across banking, payments, and insurance platforms. Our DevSecOps methodologies enable continuous innovation with built-in security and compliance.  \n \n Result: Aerospace companies gain streamlined operations, AI-powered automation, and real-time data insights. This enhances operational efficiency, reduces IT costs, and improves decision-making for future-ready aerospace enterprises.",
                "Problem: Problem: Traditional on-premise BFSI infrastructure is costly, inflexible, and difficult to scale, limiting agility in real-time banking, fintech integrations, and AI-powered fraud detection. Legacy systems face high maintenance costs, security vulnerabilities, and compliance challenges, slowing digital transformation. \n \n How DREBCON Can Help: DREBCON accelerates secure cloud adoption for BFSI enterprises, enabling hybrid, multi-cloud, and private cloud transformations. With banking-specific cloud frameworks, AI-powered automation, and Zero Trust security, we ensure scalability, cost efficiency, and high-performance banking operations. Our cloud-native fraud detection, digital lending, and AI-powered data lakes empower seamless, real-time financial transactions.  \n \n Result: Organizations achieve seamless, secure, and scalable cloud adoption with real-time AI-driven cloud security monitoring, cost-optimized cloud infrastructure, and compliance-ready cloud governance. This enhances agility, operational efficiency, and cyber resilience",
                "Problem: Many BFSI institutions suffer from misaligned IT and security strategies, where legacy processes hinder digital transformation and fragmented security policies create risk gaps. Without AI-driven risk management and compliance automation, organizations struggle to balance innovation, cost efficiency, and cybersecurity. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
"Problem:BFSI enterprises must comply with complex and evolving regulations such as RBI Cybersecurity Guidelines, PCI DSS, GDPR, ISO 27001, and Basel III. Traditional compliance processes are manual, resource-intensive, and prone to errors, leading to delays, penalties, and security breaches. With increasing audit requirements and regulatory scrutiny, financial institutions struggle to keep up with policy updates, real-time compliance monitoring, and risk assessments. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
"Problem: Today’s customers demand AI-powered digital banking experiences, but legacy banking infrastructure lacks automation, real-time decision-making, and personalized financial services. Slow loan approvals, inefficient customer service, and rigid digital banking interfaces result in poor user experiences, customer attrition, and low digital engagement. BFSI firms need to integrate AI-driven banking solutions to provide hyper-personalized, secure, and data-driven financial services. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
"Problem: Risk management in BFSI is highly complex, requiring real-time risk intelligence to prevent financial losses, credit defaults, and liquidity crises. Manual risk assessments often fail to detect market fluctuations, credit fraud, and regulatory breaches, leading to delayed responses and financial instability. Without AI-driven predictive analytics, BFSI firms struggle to anticipate risks and proactively implement countermeasures. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
"Problem: Risk management in BFSI is highly complex, requiring real-time risk intelligence to prevent financial losses, credit defaults, and liquidity crises. Manual risk assessments often fail to detect market fluctuations, credit fraud, and regulatory breaches, leading to delayed responses and financial instability. Without AI-driven predictive analytics, BFSI firms struggle to anticipate risks and proactively implement countermeasures.  \n \n How DREBCON Can Help: DREBCON leverages AI-powered predictive analytics to detect credit risk, market volatility, and financial fraud patterns in real time. Our AI-driven models analyze historical data, transactional trends, and external risk factors to forecast loan defaults, fraud risks, and market downturns. AI-powered early warning systems enable BFSI firms to optimize asset portfolios, adjust interest rates dynamically, and strengthen financial risk mitigation strategies. \n \n Result: BFSI enterprises achieve real-time, AI-driven risk intelligence, enhancing strategic decision-making, financial forecasting, and fraud prevention. AI-driven risk modeling improves credit assessments, optimizes capital allocation, and strengthens financial stability, ensuring resilient and proactive risk management.",
"Problem: Legacy BFSI workflows are highly manual, time-consuming, and error-prone, leading to delays in customer onboarding, KYC verification, underwriting, and claims processing. These inefficiencies increase compliance risks, labor costs, and operational delays. BFSI firms need AI-driven process automation to accelerate financial operations, eliminate errors, and enhance customer service speed. \n \n How DREBCON Can Help: DREBCON deploys AI-driven robotic process automation (RPA), intelligent document processing (IDP), and NLP-based automation to streamline KYC verification, claims processing, loan approvals, and regulatory reporting. AI-powered optical character recognition (OCR) automates document verification, while machine learning models identify errors, flag discrepancies, and ensure data accuracy. \n \n Result: BFSI institutions eliminate manual inefficiencies, accelerate financial workflows, and reduce operational costs. AI-driven automation improves process accuracy, compliance, and customer experience, ensuring seamless, error-free, and real-time financial operations",

             ][parseInt(activeTab.replace("tab", "")) - 1]}
            </p>

            <button
              style={styles.knowMoreButton}
              onClick={handleKnowMoreFirstClick}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68a00")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "rgb(236 115 34)")}
            >
              Know More
            </button>

          </div> */}

          <div style={styles.textContent}>
            {/* Render content based on the activeTab */}
            {/* <p
              style={{
                textAlign: "justify",
                // marginTop: "350px",
                whiteSpace: "pre-line",
              }}
              className="bfsi-third-data"
             >
              {
                [
                  "Problem: Legacy IT infrastructure in BFSI is a major security risk, with unpatched vulnerabilities, outdated security protocols, and lack of integration. Without real-time security monitoring, these systems are vulnerable to cyberattacks, data breaches, and financial fraud. Hackers exploit legacy weaknesses, leading to operational disruptions, regulatory non-compliance, and loss of customer trust.  \n \n How DREBCON Can Help: DREBCON modernizes BFSI infrastructure with AI-driven security, automated patch management, and Zero Trust architecture. We integrate real-time monitoring, advanced encryption, and API-driven interoperability, transforming fragmented legacy systems into a secure, scalable, and future-ready digital ecosystem. Our cloud adoption and fintech interoperability frameworks further enhance agility and resilience. \n \n Result: BFSI enterprises gain hardened cybersecurity, seamless compliance with PCI DSS, RBI Cybersecurity Framework, and GDPR, and real-time fraud detection. By bridging legacy constraints with AI-powered digital transformation, organizations achieve enhanced trust, operational efficiency, and sustainable growth.",
                  "Problem: Unplanned disruptions, cyberattacks, and infrastructure failures can cripple BFSI operations, leading to financial losses, regulatory fines, and reputational damage. Many BFSI organizations lack real-time failover systems, automated disaster recovery (DR), and geo-distributed backups, making them vulnerable to prolonged downtimes and data loss in emergencies. \n \n How DREBCON Can Help: DREBCON ensures AI-driven disaster recovery (DR) and business continuity (BCP) with automated failover, real-time risk assessment, and cloud-based redundancy. Our geo-distributed backups, instant recovery mechanisms, and AI-powered predictive analytics proactively detect potential failures and safeguard critical banking operations and customer transactions.  \n \n Result: BFSI organizations achieve near-zero downtime, regulatory-compliant DR readiness (ISO 22301, RBI Business Continuity Guidelines, Basel III), and 24/7 operational resilience. AI-powered real-time incident response ensures continuous banking services and customer trust, even during cyber threats or system outages",
                  "Problem: Legacy BFSI applications are siloed, outdated, and vulnerable, lacking scalability, AI integration, and real-time analytics capabilities. Without modernization, financial institutions struggle with high operational costs, security risks, and slow fintech adoption, leading to poor digital experiences and compliance risks. \n \n How DREBCON Can Help: DREBCON modernizes BFSI applications by implementing cloud-native architectures, microservices, and AI-driven automation. We reengineer legacy systems, integrate low-latency APIs, and ensure seamless fintech compatibility, enhancing speed, security, and interoperability across banking, payments, and insurance platforms. Our DevSecOps methodologies enable continuous innovation with built-in security and compliance.  \n \n Result: Aerospace companies gain streamlined operations, AI-powered automation, and real-time data insights. This enhances operational efficiency, reduces IT costs, and improves decision-making for future-ready aerospace enterprises.",
                  "Problem: Problem: Traditional on-premise BFSI infrastructure is costly, inflexible, and difficult to scale, limiting agility in real-time banking, fintech integrations, and AI-powered fraud detection. Legacy systems face high maintenance costs, security vulnerabilities, and compliance challenges, slowing digital transformation. \n \n How DREBCON Can Help: DREBCON accelerates secure cloud adoption for BFSI enterprises, enabling hybrid, multi-cloud, and private cloud transformations. With banking-specific cloud frameworks, AI-powered automation, and Zero Trust security, we ensure scalability, cost efficiency, and high-performance banking operations. Our cloud-native fraud detection, digital lending, and AI-powered data lakes empower seamless, real-time financial transactions.  \n \n Result: Organizations achieve seamless, secure, and scalable cloud adoption with real-time AI-driven cloud security monitoring, cost-optimized cloud infrastructure, and compliance-ready cloud governance. This enhances agility, operational efficiency, and cyber resilience",
                  "Problem: Many BFSI institutions suffer from misaligned IT and security strategies, where legacy processes hinder digital transformation and fragmented security policies create risk gaps. Without AI-driven risk management and compliance automation, organizations struggle to balance innovation, cost efficiency, and cybersecurity. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
                  "Problem:BFSI enterprises must comply with complex and evolving regulations such as RBI Cybersecurity Guidelines, PCI DSS, GDPR, ISO 27001, and Basel III. Traditional compliance processes are manual, resource-intensive, and prone to errors, leading to delays, penalties, and security breaches. With increasing audit requirements and regulatory scrutiny, financial institutions struggle to keep up with policy updates, real-time compliance monitoring, and risk assessments. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
                  "Problem: Today’s customers demand AI-powered digital banking experiences, but legacy banking infrastructure lacks automation, real-time decision-making, and personalized financial services. Slow loan approvals, inefficient customer service, and rigid digital banking interfaces result in poor user experiences, customer attrition, and low digital engagement. BFSI firms need to integrate AI-driven banking solutions to provide hyper-personalized, secure, and data-driven financial services. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
                  "Problem: Risk management in BFSI is highly complex, requiring real-time risk intelligence to prevent financial losses, credit defaults, and liquidity crises. Manual risk assessments often fail to detect market fluctuations, credit fraud, and regulatory breaches, leading to delayed responses and financial instability. Without AI-driven predictive analytics, BFSI firms struggle to anticipate risks and proactively implement countermeasures. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
                  "Problem: Legacy BFSI workflows are highly manual, time-consuming, and error-prone, leading to delays in customer onboarding, KYC verification, underwriting, and claims processing. These inefficiencies increase compliance risks, labor costs, and operational delays. BFSI firms need AI-driven process automation to accelerate financial operations, eliminate errors, and enhance customer service speed. \n \n How DREBCON Can Help: DREBCON deploys AI-driven robotic process automation (RPA), intelligent document processing (IDP), and NLP-based automation to streamline KYC verification, claims processing, loan approvals, and regulatory reporting. AI-powered optical character recognition (OCR) automates document verification, while machine learning models identify errors, flag discrepancies, and ensure data accuracy. \n \n Result: BFSI institutions eliminate manual inefficiencies, accelerate financial workflows, and reduce operational costs. AI-driven automation improves process accuracy, compliance, and customer experience, ensuring seamless, error-free, and real-time financial operations",
                  "Problem: Legacy BFSI applications are siloed, outdated, and vulnerable, lacking scalability, AI integration, and real-time analytics capabilities. Without modernization, financial institutions struggle with high operational costs, security risks, and slow fintech adoption, leading to poor digital experiences and compliance risks. \n \n How DREBCON Can Help: DREBCON modernizes BFSI applications by implementing cloud-native architectures, microservices, and AI-driven automation. We reengineer legacy systems, integrate low-latency APIs, and ensure seamless fintech compatibility, enhancing speed, security, and interoperability across banking, payments, and insurance platforms. Our DevSecOps methodologies enable continuous innovation with built-in security and compliance.  \n \n Result: Aerospace companies gain streamlined operations, AI-powered automation, and real-time data insights. This enhances operational efficiency, reduces IT costs, and improves decision-making for future-ready aerospace enterprises.",
                  "Problem: Many BFSI institutions suffer from misaligned IT and security strategies, where legacy processes hinder digital transformation and fragmented security policies create risk gaps. Without AI-driven risk management and compliance automation, organizations struggle to balance innovation, cost efficiency, and cybersecurity. \n \n How DREBCON Can Help: DREBCON aligns IT and security with business goals through AI-powered predictive security analytics, automated risk assessments, and real-time cybersecurity intelligence. Our Gen AI-driven Security Operations Center (SOC) ensures threat response automation, compliance enforcement, and strategic risk management. \n \n Result: Organizations benefit from proactive cybersecurity, AI-driven risk intelligence, and business-aligned IT governance. This enables faster decision-making, improved regulatory compliance, and a secure digital transformation strategy for aerospace enterprises.",
                
                  ][parseInt(activeTab.replace("tab", "")) - 1]
              }
            </p> */}

            <p
              style={{
                textAlign: "justify",
                whiteSpace: "pre-line",
              }}
              // className="bfsi-third-data"
              className={`bfsis-third-data 
                ${activeTab === "tab6" ? "tab6-largesb-screen-margin" : ""} 
             ${activeTab === "tab7" ? "tab7-largesb-screen-margin" : ""} 
            ${activeTab === "tab8" ? "tab8-largesb-screen-margin" : ""} 
            
                `

              }

              dangerouslySetInnerHTML={{
                __html: [
                  "<strong><ul><li> Problem: </ul></li> </strong> <ul><li> Legacy IT infrastructure in BFSI is a major security risk, with unpatched vulnerabilities, outdated security protocols, and lack of integration. Without real-time security monitoring, these systems are vulnerable to cyberattacks, data breaches, and financial fraud. Hackers exploit legacy weaknesses, leading to operational disruptions, regulatory non-compliance, and loss of customer trust.</li></ul> <strong> <ul><li> How DREBCON Can Help: </li></ul></strong><ul><li> DREBCON modernizes BFSI infrastructure with AI-driven security, automated patch management, and Zero Trust architecture. We integrate real-time monitoring, advanced encryption, and API-driven interoperability, transforming fragmented legacy systems into a secure, scalable, and future-ready digital ecosystem. Our cloud adoption and fintech interoperability frameworks further enhance agility and resilience. </li></ul><b><ul><li> Result:</li></ul></b><ul><li> BFSI enterprises gain hardened cybersecurity, seamless compliance with PCI DSS, RBI Cybersecurity Framework, and GDPR, and real-time fraud detection. By bridging legacy constraints with AI-powered digital transformation, organizations achieve enhanced trust, operational efficiency, and sustainable growth.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Unplanned disruptions, cyberattacks, and infrastructure failures can cripple BFSI operations, leading to financial losses, regulatory fines, and reputational damage. Many BFSI organizations lack real-time failover systems, automated disaster recovery (DR), and geo-distributed backups, making them vulnerable to prolonged downtimes and data loss in emergencies. </li></ul> <strong> <ul><li>How DREBCON Can Help: </li></ul></strong><ul><li> DREBCON ensures AI-driven disaster recovery (DR) and business continuity (BCP) with automated failover, real-time risk assessment, and cloud-based redundancy. Our geo-distributed backups, instant recovery mechanisms, and AI-powered predictive analytics proactively detect potential failures and safeguard critical banking operations and customer transactions.  </li></ul><strong><ul><li>Result:</li></ul></strong><ul><li> BFSI organizations achieve near-zero downtime, regulatory-compliant DR readiness (ISO 22301, RBI Business Continuity Guidelines, Basel III), and 24/7 operational resilience. AI-powered real-time incident response ensures continuous banking services and customer trust, even during cyber threats or system outages</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Legacy BFSI applications are siloed, outdated, and vulnerable, lacking scalability, AI integration, and real-time analytics capabilities. Without modernization, financial institutions struggle with high operational costs, security risks, and slow fintech adoption, leading to poor digital experiences and compliance risks. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong> <ul><li>DREBCON modernizes BFSI applications by implementing cloud-native architectures, microservices, and AI-driven automation. We reengineer legacy systems, integrate low-latency APIs, and ensure seamless fintech compatibility, enhancing speed, security, and interoperability across banking, payments, and insurance platforms. Our DevSecOps methodologies enable continuous innovation with built-in security and compliance. </li></ul> <strong><ul><li>Result:</li></ul></strong><ul><li>BFSI enterprises achieve application resilience, real-time data processing, and improved performance while ensuring regulatory compliance (RBI, PCI DSS, global fintech standards). AI-driven automation eliminates silos, enhances digital banking capabilities, and accelerates BFSI innovation.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Traditional on-premise BFSI infrastructure is costly, inflexible, and difficult to scale, limiting agility in real-time banking, fintech integrations, and AI-powered fraud detection. Legacy systems face high maintenance costs, security vulnerabilities, and compliance challenges, slowing digital transformation. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong><ul><li> DREBCON accelerates secure cloud adoption for BFSI enterprises, enabling hybrid, multi-cloud, and private cloud transformations. With banking-specific cloud frameworks, AI-powered automation, and Zero Trust security, we ensure scalability, cost efficiency, and high-performance banking operations. Our cloud-native fraud detection, digital lending, and AI-powered data lakes empower seamless, real-time financial transactions.  </li></ul><strong><ul><li>Result:</li></ul></strong><ul><li> Financial institutions achieve cloud-driven agility, operational resilience, and regulatory compliance (RBI Cloud Guidelines, PCI DSS, ISO 27001, GDPR). AI-powered cloud security, disaster recovery, and multi-cloud governance unlock next-gen BFSI innovation and digital banking expansion.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Many BFSI institutions suffer from misaligned IT and security strategies, where legacy processes hinder digital transformation and fragmented security policies create risk gaps. Without AI-driven risk management and compliance automation, organizations struggle to balance innovation, cost efficiency, and cybersecurity. </li></ul> <strong> <ul><li>How DREBCON Can Help:</li></ul></strong> <ul><li>DREBCON ensures IT and security strategies are fully aligned with business objectives through AI-powered cybersecurity, automated risk assessments, and adaptive security frameworks. Our Zero Trust architecture and real-time threat intelligence enable continuous compliance with RBI, PCI DSS, and global financial regulations, supporting secure digital banking transformation. </li></ul> <strong><ul><li>Result:</li></ul></strong><ul><li> BFSI enterprises achieve optimized IT investments, proactive cybersecurity risk management, and AI-driven compliance enforcement, ensuring regulatory readiness, business agility, and secure fintech growth.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>BFSI enterprises must comply with complex and evolving regulations such as RBI Cybersecurity Guidelines, PCI DSS, GDPR, ISO 27001, and Basel III. Traditional compliance processes are manual, resource-intensive, and prone to errors, leading to delays, penalties, and security breaches. With increasing audit requirements and regulatory scrutiny, financial institutions struggle to keep up with policy updates, real-time compliance monitoring, and risk assessments. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong> <ul><li>DREBCON’s AI-powered compliance automation enables BFSI firms to track regulatory changes in real-time, automate policy enforcement, and ensure audit readiness. AI-driven systems analyze compliance gaps, detect risks, and generate automated reports, ensuring seamless adherence to evolving regulatory frameworks. Our AI-powered risk monitoring proactively identifies potential compliance violations, helping BFSI firms stay ahead of regulatory changes without the burden of manual oversight. </li></ul> <strong><ul><li>Result:</li></ul></strong> <ul><li>BFSI enterprises achieve proactive, AI-driven compliance, reducing operational costs, regulatory risks, and the likelihood of financial penalties. With real-time monitoring and automated audits, institutions enhance regulatory  transparency, improve governance, and maintain uninterrupted financial operations while ensuring full compliance with RBI, GDPR, PCI DSS, and Basel III standards.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Cyber threats, financial fraud, and identity theft are becoming more sophisticated, targeting digital transactions, online banking, and payment gateways. Phishing attacks, account takeovers, and AI-driven cybercrime put financial institutions at risk, requiring proactive fraud prevention and real-time threat detection. Traditional rule-based fraud detection systems fail to detect complex fraud patterns, leading to increased financial crime exposure. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong><ul><li> DREBCON deploys AI-driven behavioral analytics, predictive fraud detection models, and real-time threat intelligence to identify anomalies across transactions, credit approvals, and payment processing. Our AI-powered Security Operations Center (SOC) automates risk assessments, fraud detection, and incident response, ensuring continuous risk mitigation. AI-based fraud detection models adapt to new fraud techniques, reducing false positives while accurately detecting real threats.</li></ul><strong><ul><li>Result:</li></ul></strong> <li><ul>BFSI institutions achieve proactive cybersecurity and fraud prevention, reducing financial losses and cyber risks. AI-powered analytics enable real-time fraud detection, faster transaction approvals, and increased security for digital banking users. By integrating Zero Trust security models and AI-driven risk assessment, financial institutions build customer trust, ensure regulatory compliance, and prevent fraud in real time.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Today’s customers demand AI-powered digital banking experiences, but legacy banking infrastructure lacks automation, real-time decision-making, and personalized financial services. Slow loan approvals, inefficient customer service, and rigid digital banking interfaces result in poor user experiences, customer attrition, and low digital engagement. BFSI firms need to integrate AI-driven banking solutions to provide hyper-personalized, secure, and data-driven financial services. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong><ul><li> DREBCON enables AI-powered chatbots, virtual financial assistants, and AI-driven financial insights to enhance customer engagement and banking automation. Our AI-powered solutions analyze customer behavior, transaction history, and financial trends to offer personalized financial recommendations, real-time credit approvals, and fraud-proof digital payments. AI-driven voice assistants and NLP-powered chatbots enhance customer support, reducing service wait times and improving banking accessibility.  </li></ul><strong><ul><li>Result:</li></ul></strong><ul><li> BFSI firms deliver hyper-personalized, AI-driven digital banking experiences, improving customer retention, engagement, and financial decision-making. AI-powered automation accelerates loan approvals, credit assessments, and digital payments, ensuring seamless, secure, and tailored banking services that meet the evolving needs of digital-first consumers.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Large hospitals and healthcare facilities consume high amounts of energy due to round-the-clock medical equipment usage, HVAC systems, and high-power-consuming diagnostic machinery. Inefficient energy utilization, lack of real-time monitoring, and reactive facility maintenance lead to unnecessary costs, operational inefficiencies, and increased environmental impact. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong><ul><li> DREBCON integrates AI-powered energy management systems, smart sensors, and predictive facility maintenance to optimize energy consumption and improve hospital sustainability. Our IoT-driven facility management platforms provide real-time monitoring of energy usage, water consumption, and infrastructure health. AI-powered predictive facility maintenance ensures proactive repairs of critical infrastructure, reducing unexpected breakdowns and downtime. </ul></li><strong><ul><li>Result:</li></ul></strong><ul><li> Hospitals achieve lower energy costs, improved sustainability, and enhanced infrastructure resilience. AI-driven energy optimization reduces waste, prevents failures, and improves the operational efficiency of healthcare facilities.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong><ul><li> Many healthcare organizations struggle with fragmented medical device ecosystems, where diagnostic tools, patient monitoring systems, and surgical robots operate in silos. Lack of interoperability between medical devices and hospital IT systems (HIS, EHRs, PACS, LIS) results in delayed diagnostics, inefficient workflows, and poor care coordination. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong><ul><li> DREBCON leverages AI-powered predictive analytics to detect credit risk, market volatility, and financial fraud patterns in real time. Our AI-driven models analyze historical data, transactional trends, and external risk factors to forecast loan defaults, fraud risks, and market downturns. AI-powered early warning systems enable BFSI firms to optimize asset portfolios, adjust interest rates dynamically, and strengthen financial risk mitigation strategies.  </li></ul><strong><ul><li>Result:</li></ul></strong><ul><li> BFSI enterprises achieve real-time, AI-driven risk intelligence, enhancing strategic decision-making, financial forecasting, and fraud prevention. AI-driven risk modeling improves credit assessments, optimizes capital allocation, and strengthens financial stability, ensuring resilient and proactive risk management.</li></ul>",
                  "<strong><ul><li> Problem:</ul></li> </strong> <ul><li>Legacy BFSI workflows are highly manual, time-consuming, and error-prone, leading to delays in customer onboarding, KYC verification, underwriting, and claims processing. These inefficiencies increase compliance risks, labor costs, and operational delays. BFSI firms need AI-driven process automation to accelerate financial operations, eliminate errors, and enhance customer service speed. </li></ul> <strong><ul><li>How DREBCON Can Help:</li></ul></strong> <ul><li>DREBCON deploys AI-driven robotic process automation (RPA), intelligent document processing (IDP), and NLP-based automation to streamline KYC verification, claims processing, loan approvals, and regulatory reporting. AI-powered optical character recognition (OCR) automates document verification, while machine learning models identify errors, flag discrepancies, and ensure data accuracy. </li></ul> <strong><ul><li>Result:</li></ul></strong><ul><li> BFSI institutions eliminate manual inefficiencies, accelerate financial workflows, and reduce operational costs. AI-driven automation improves process accuracy, compliance, and customer experience, ensuring seamless, error-free, and real-time financial operations.</li></ul>",

                ][parseInt(activeTab.replace("tab", "")) - 1],
              }}
            ></p>

            <button style={{ ...styles.knowMoreButton, ...(window.innerWidth <= 768 ? styles.mobileKnowMoreButton : {}) }}
              onClick={() => handleKnowMoreClick(activeTab)} className="know-more-btn">
              Know More
            </button>
          </div>
        </div>
      </div>

      {/* Dot Navigation */}
      <div style={styles.dotNav}>
        {[...Array(10)].map((_, index) => {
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

export default Bfsitridtab;
