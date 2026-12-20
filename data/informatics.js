window.NURSING_CONTENT = window.NURSING_CONTENT || {};

window.NURSING_CONTENT.informatics = {
  notes: [
    {
      id: "info-introduction",
      emoji: "💻",
      title: "1. Health & Nursing Informatics (स्वास्थ्य सूचना विज्ञान)",
      subtitle: "Meaning, Importance, Computer Basics & Data-Information-Knowledge",
      keywords: "nursing informatics health informatics computer data information knowledge hardware software internet ehr",
      points: [
        "<strong>Nursing Informatics:</strong> Nursing data, information aur knowledge ko computer aur information technology ke through manage, communicate aur use karne ka science. Isse patient care safe, efficient aur evidence-based hoti hai.",
        "<strong>DIK Model:</strong> <em>Data</em> (raw facts, jaise BP 120/80) → <em>Information</em> (processed data, jaise BP normal hai) → <em>Knowledge</em> (information ka application, jaise clinical decision).",
        "<strong>Computer Basics:</strong> <em>Hardware</em> (physical parts — CPU, monitor, keyboard, printer) aur <em>Software</em> (programs — operating system, application). Input → Processing → Output → Storage.",
        "<strong>Internet & Networks:</strong> LAN, WAN, Wi-Fi, internet — doctors, nurses aur patients ke beech fast communication aur telemedicine enable karte hain.",
        "<strong>Importance in Nursing:</strong> Accurate documentation, medication safety, quick access to records, patient education, research aur remote monitoring."
      ],
      highYield: "Data = raw facts; Information = processed data; Knowledge = information ka meaningful use. Nursing informatics patient safety aur quality care improve karti hai."
    },
    {
      id: "info-ehr-telemedicine",
      emoji: "🏥",
      title: "2. EHR, EMR & Telemedicine (इलेक्ट्रॉनिक रिकॉर्ड और टेलीमेडिसिन)",
      subtitle: "Electronic Records, HIS, Telehealth & mHealth",
      keywords: "ehr emr electronic health record hospital information system telemedicine telehealth mhealth e-prescription confidentiality",
      points: [
        "<strong>EMR vs EHR:</strong> <em>EMR (Electronic Medical Record)</em> — ek hospital/clinic ke andar patient ka digital record. <em>EHR (Electronic Health Record)</em> — patient ke sabhi providers ke beech share hone wala comprehensive record.",
        "<strong>Hospital Information System (HIS):</strong> Registration, OPD/IPD, lab, pharmacy, billing, inventory aur nursing documentation ko integrate karta hai. Modules: ADT (Admission-Discharge-Transfer), LIS, RIS/PACS.",
        "<strong>Telemedicine / Telehealth:</strong> Remote consultation, diagnosis aur monitoring — video call, phone, store-and-forward. Rural areas me specialist access aur follow-up me madad karta hai. <em>e-Sanjeevani</em> India ka national telemedicine platform hai.",
        "<strong>mHealth:</strong> Mobile apps, SMS reminders, wearable devices — medication adherence, vaccination reminder aur chronic disease monitoring.",
        "<strong>e-Prescription & CPOE:</strong> Computerized Physician Order Entry se illegible handwriting ki galtiyan kam hoti hain aur medication safety badhti hai."
      ],
      highYield: "EHR = comprehensive record shared across providers; EMR = single organisation ka record. e-Sanjeevani = India ka telemedicine platform."
    },
    {
      id: "info-nursing-documentation",
      emoji: "📝",
      title: "3. Digital Documentation & Decision Support (डिजिटल दस्तावेज़ीकरण)",
      subtitle: "Nursing Process Automation, CDSS, Barcode & e-Mar",
      keywords: "digital documentation nursing process cdss clinical decision support barcode medication administration emar soap charting",
      points: [
        "<strong>Digital Nursing Documentation:</strong> Assessment, nursing diagnosis, care plan, medication chart, vitals aur progress notes electronically record hote hain. Legible, timely aur complete documentation.",
        "<strong>Barcode Medication Administration (BCMA):</strong> Patient ID band aur medicine barcode scan karke 5 rights verify hote hain — wrong patient/drug errors kam hote hain.",
        "<strong>Clinical Decision Support System (CDSS):</strong> Alerts aur reminders deta hai — drug interaction, allergy, abnormal lab values aur fall risk. Nurse ko alert review karna chahiye.",
        "<strong>e-Mar (Electronic Medication Administration Record):</strong> Medication schedule, dose aur administration time electronically track hota hai.",
        "<strong>Benefits & Challenges:</strong> Benefits — accuracy, accessibility, legibility, data for research. Challenges — training, cost, downtime, alert fatigue aur data entry burden."
      ],
      highYield: "BCMA = barcode scanning se 5 rights verify karke medication error kam karna. CDSS alerts deta hai par nurse ka clinical judgment zaroori hai."
    },
    {
      id: "info-data-security",
      emoji: "🔒",
      title: "4. Data Security, Privacy & Ethics (डेटा सुरक्षा और नैतिकता)",
      subtitle: "Confidentiality, HIPAA, Password Safety & Cyber Hygiene",
      keywords: "data security privacy confidentiality password hipaa encryption access control phishing malware backup cyber hygiene consent",
      points: [
        "<strong>Confidentiality:</strong> Patient ka health data sirf authorized logon ke saath share karein. Electronic records bhi legal medical record hote hain — privacy zaroori hai.",
        "<strong>Access Control:</strong> Role-based access, strong passwords (mix of letters, numbers, symbols), do not share passwords, auto-logout aur screen lock.",
        "<strong>Threats:</strong> Phishing emails, malware/ransomware, unauthorized access, lost devices aur weak passwords. Suspicious links/open attachments se bachna.",
        "<strong>Security Measures:</strong> Encryption, firewall, antivirus, regular backups, audit trails aur secure Wi-Fi. Data breach hone par turant report karein.",
        "<strong>Ethics:</strong> Patient consent, minimum necessary information share karna, research me anonymization aur data integrity maintain karna."
      ],
      highYield: "Strong password + screen lock + role-based access = basic data security. Patient ka electronic record bhi confidential legal document hai."
    },
    {
      id: "info-applications",
      emoji: "📊",
      title: "5. Technology in Nursing Practice & Education (नर्सिंग में तकनीक)",
      subtitle: "Simulation, e-Learning, Tele-ICU, Wearables & Research",
      keywords: "simulation e-learning lms nursing education telehealth icu monitoring wearable devices research statistics software nursing process",
      points: [
        "<strong>Simulation & Skill Lab:</strong> Mannequins aur virtual simulation se CPR, catheterization, injection practice safe environment me hoti hai — patient risk kam.",
        "<strong>e-Learning & LMS:</strong> Online courses, video lectures, quizzes aur learning management systems se nursing education flexible hoti hai.",
        "<strong>Patient Monitoring:</strong> Cardiac monitors, pulse oximeters, tele-ICU, smart IV pumps aur wearable devices continuous monitoring aur early warning dete hain.",
        "<strong>Nursing Research & Software:</strong> SPSS/Excel se data analysis, electronic databases (PubMed, Cochrane) se literature search, citation managers aur plagiarism check.",
        "<strong>Challenges:</strong> Digital divide, training ki kami, technical glitches, cost aur patient ke saath human touch maintain karna."
      ],
      highYield: "Simulation se patient safety improve hoti hai. Tele-ICU aur wearables remote monitoring enable karte hain. PubMed/Cochrane research ke liye use hote hain."
    },
    {
      id: "info-application-practice",
      emoji: "🩺",
      title: "6. Informatics Competencies for Nurses (नर्सिंग सूचना दक्षताएँ)",
      subtitle: "Computer Literacy, Information Literacy & Clinical Judgement",
      keywords: "computer literacy information literacy competency telenursing nursing informatics standards ethical use documentation quality improvement",
      points: [
        "<strong>Computer Literacy:</strong> Basic computer operations, typing, file management, email, internet browsing aur word processor/spreadsheet use karna.",
        "<strong>Information Literacy:</strong> Zaroori information dhoondhna, evaluate karna aur ethically use karna — evidence-based practice ke liye.",
        "<strong>Tele-nursing:</strong> Telephone/video ke through patient assessment, education, triage aur follow-up. Communication skills aur documentation dono zaroori.",
        "<strong>Nursing Informatics Standards:</strong> Standardized terminology (NANDA, NIC, NOC, SNOMED) se data consistent aur comparable hota hai.",
        "<strong>Quality Improvement:</strong> Electronic data se trends identify karke care improve karna, audits aur patient safety projects."
      ],
      highYield: "Nurse ke liye 3 competencies: computer literacy, information literacy aur clinical judgment. NANDA/NIC/NOC standardized nursing terminologies hain."
    }
  ],
  mcqs: [
    {
      id: 1,
      system: "Introduction",
      question: "Which of the following correctly represents the data-information-knowledge model?",
      hint: "निम्नलिखित में से कौन डेटा-सूचना-ज्ञान मॉडल को सही दर्शाता है?",
      options: ["Data = processed facts; Information = raw facts", "Data = raw facts; Information = processed data; Knowledge = meaningful use", "Knowledge = raw facts; Data = processed information", "All are the same"],
      correctIndex: 1,
      explanation: "Data raw facts hote hain (jaise BP 120/80). Jab data ko process karke meaning di jaati hai to woh information banti hai (BP normal hai). Information ko clinical situation me apply karna knowledge hai."
    },
    {
      id: 2,
      system: "Introduction",
      question: "Physical parts of a computer such as CPU, monitor and keyboard are called:",
      hint: "कंप्यूटर के भौतिक भाग जैसे CPU, मॉनिटर और कीबोर्ड क्या कहलाते हैं?",
      options: ["Software", "Hardware", "Firmware", "Network"],
      correctIndex: 1,
      explanation: "Computer ke physical components hardware kehlate hain (CPU, monitor, keyboard, mouse, printer). Software programs aur operating systems hote hain jo hardware par chalte hain."
    },
    {
      id: 3,
      system: "EHR & Telemedicine",
      question: "What is the main difference between EMR and EHR?",
      hint: "EMR और EHR में मुख्य अंतर क्या है?",
      options: ["EMR is paper-based, EHR is digital", "EMR is limited to one organisation; EHR is shared across providers", "EHR is only for billing", "There is no difference"],
      correctIndex: 1,
      explanation: "EMR ek single hospital/clinic ka digital record hota hai. EHR patient ka comprehensive digital record hai jo different healthcare providers ke beech share kiya ja sakta hai taaki continuity of care mile."
    },
    {
      id: 4,
      system: "Telemedicine",
      question: "e-Sanjeevani is a national platform for:",
      hint: "e-Sanjeevani किस लिए राष्ट्रीय प्लेटफ़ॉर्म है?",
      options: ["Telemedicine consultation", "Hospital billing", "Nursing recruitment", "Biomedical waste tracking"],
      correctIndex: 0,
      explanation: "e-Sanjeevani India ka national telemedicine platform hai jo patients ko remote doctor consultation provide karta hai, especially rural aur underserved areas me."
    },
    {
      id: 5,
      system: "Digital Documentation",
      question: "Barcode Medication Administration (BCMA) primarily helps to:",
      hint: "बारकोड मेडिकेशन एडमिनिस्ट्रेशन (BCMA) मुख्य रूप से किसमें मदद करता है?",
      options: ["Reduce documentation time only", "Verify patient and medication before administration", "Replace doctors' orders", "Increase medicine cost"],
      correctIndex: 1,
      explanation: "BCMA me patient ke ID band aur medicine ke barcode scan karke patient identity aur medication verify ki jaati hai, jisse wrong patient ya wrong drug errors kam hote hain."
    },
    {
      id: 6,
      system: "Digital Documentation",
      question: "A Clinical Decision Support System (CDSS) is used to:",
      hint: "क्लिनिकल डिसीज़न सपोर्ट सिस्टम (CDSS) का उपयोग किस लिए होता है?",
      options: ["Entertain patients", "Provide alerts and reminders for clinical decisions", "Replace all nurses", "Store only billing data"],
      correctIndex: 1,
      explanation: "CDSS drug interactions, allergies, abnormal lab values aur fall risk ke alerts aur reminders deta hai. Ye nurse/doctor ke clinical judgment ko support karta hai, replace nahi karta."
    },
    {
      id: 7,
      system: "Data Security",
      question: "Which of the following is the best practice for password security in a hospital information system?",
      hint: "अस्पताल सूचना प्रणाली में पासवर्ड सुरक्षा के लिए सर्वोत्तम अभ्यास कौन-सा है?",
      options: ["Sharing password with colleagues", "Using strong unique passwords and logging out after use", "Writing password on the monitor", "Using the same password everywhere"],
      correctIndex: 1,
      explanation: "Strong unique password (letters, numbers, symbols), regular change aur use ke baad logout/screen lock karna chahiye. Password share karna ya likhkar rakhna data breach ka risk badhata hai."
    },
    {
      id: 8,
      system: "Data Security",
      question: "Receiving an email that asks you to click a link and enter your hospital password is an example of:",
      hint: "एक ईमेल जो आपसे लिंक पर क्लिक कर अस्पताल का पासवर्ड डालने को कहे, वह किसका उदाहरण है?",
      options: ["Telemedicine", "Phishing", "Backup", "Encryption"],
      correctIndex: 1,
      explanation: "Phishing ek cyber attack hai jisme attacker fake email/website ke through sensitive information jaise password ya OTP chura leta hai. Aise emails ke links par click nahi karna chahiye aur report karna chahiye."
    },
    {
      id: 9,
      system: "Applications",
      question: "Which technology allows continuous monitoring of a patient's vitals from a remote location?",
      hint: "कौन-सी तकनीक दूर से मरीज़ के वाइटल्स की लगातार निगरानी करती है?",
      options: ["Tele-ICU and wearable devices", "Word processor", "Spreadsheet only", "Printer"],
      correctIndex: 0,
      explanation: "Tele-ICU, cardiac monitors aur wearable devices vitals ko continuously monitor karke remote location par healthcare team ko data bhejte hain, jisse early warning aur timely intervention possible hoti hai."
    },
    {
      id: 10,
      system: "Competencies",
      question: "Standardized nursing terminologies such as NANDA, NIC and NOC are used for:",
      hint: "NANDA, NIC और NOC जैसी मानकीकृत नर्सिंग शब्दावली किस लिए उपयोग होती है?",
      options: ["Consistent nursing documentation and data comparison", "Increasing medicine doses", "Replacing patient consent", "Billing only"],
      correctIndex: 0,
      explanation: "NANDA (nursing diagnoses), NIC (nursing interventions) aur NOC (nursing outcomes) standardized terminologies hain. Inse nursing documentation consistent hoti hai aur data ko compare/research karna aasan hota hai."
    }
  ]
};
