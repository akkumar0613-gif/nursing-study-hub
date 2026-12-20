window.NURSING_CONTENT = window.NURSING_CONTENT || {};

window.NURSING_CONTENT.microbiology = {
  notes: [
    {
      id: "micro-introduction",
      emoji: "🦠",
      title: "1. Introduction & Classification (परिचय और वर्गीकरण)",
      subtitle: "Bacteria, Viruses, Fungi, Parasites & Normal Flora",
      keywords: "microbiology classification bacteria virus fungi parasite prokaryote eukaryote normal flora pathogen",
      points: [
        "<strong>Microbiology:</strong> Microorganisms (microbes) ka study. Anton van Leeuwenhoek ne microscope se microbes dekhe; <em>Louis Pasteur</em> ne germ theory di; <em>Robert Koch</em> ne TB ka bacillus aur anthrax discover kiya.",
        "<strong>Classification:</strong> <em>Prokaryotes</em> — Bacteria (nucleus membrane nahi hota); <em>Eukaryotes</em> — Fungi, Protozoa, Algae (true nucleus hota hai); <em>Acellular</em> — Viruses (sirf host cell ke andar reproduce karte hain).",
        "<strong>Bacteria Shapes:</strong> Cocci (spherical — Staphylococcus clusters, Streptococcus chains), Bacilli (rod — E. coli, TB), Spirilla/Spirales (spiral — Treponema), Vibrio (comma — Vibrio cholerae).",
        "<strong>Normal Flora:</strong> Body par rehne wale harmless microbes jo pathogen ko jagah nahi dete aur vitamin K/B synthesize karte hain (e.g. E. coli in gut).",
        "<strong>Pathogen vs Opportunistic:</strong> <em>Pathogen</em> hamesha disease karta hai; <em>Opportunistic</em> sirf kam immunity me disease karta hai (e.g. Candida, Pseudomonas)."
      ],
      highYield: "Bacteria = prokaryotes (no true nucleus); Viruses = acellular (obligate intracellular parasites). Robert Koch = TB bacillus & anthrax; Louis Pasteur = Germ theory."
    },
    {
      id: "micro-bacterial-structure-growth",
      emoji: "🔬",
      title: "2. Bacterial Structure & Growth (जीवाणु संरचना और वृद्धि)",
      subtitle: "Cell Wall, Gram Stain, Culture Media & Growth Curve",
      keywords: "bacteria cell wall peptidoglycan gram positive negative stain culture media nutrient agar growth curve spore capsule flagella",
      points: [
        "<strong>Bacterial Cell:</strong> Cell wall (peptidoglycan), cell membrane, cytoplasm, ribosomes (70S), nucleoid (DNA), plasmids. <em>Capsule</em> = protection, <em>Flagella</em> = motility, <em>Pili/Fimbriae</em> = attachment, <em>Spore</em> = survival in harsh conditions (Bacillus, Clostridium).",
        "<strong>Gram Stain:</strong> <em>Gram-positive</em> = thick peptidoglycan, crystal violet retain karte hain — purple/violet dikhte hain. <em>Gram-negative</em> = thin peptidoglycan + outer membrane, safranin se pink/red dikhte hain.",
        "<strong>Acid-Fast Stain (Ziehl-Neelsen):</strong> Mycobacterium tuberculosis (TB) ke liye — acid-fast bacilli red/pink dikhte hain.",
        "<strong>Culture Media:</strong> <em>Nutrient agar</em> (routine), <em>Blood agar</em> (hemolysis — Streptococcus), <em>MacConkey agar</em> (gram-negative lactose fermenters), <em>LJ medium</em> (TB), <em>Robertson's cooked meat</em> (anaerobes).",
        "<strong>Growth Curve (4 phases):</strong> Lag phase (adaptation) → Log/Exponential phase (fastest growth) → Stationary phase (growth = death) → Decline phase (death > growth).",
        "<strong>Bacterial Growth Requirements:</strong> Nutrients, moisture, temperature (37°C optimum for pathogens), pH 7.2–7.4, oxygen (aerobic/anaerobic/facultative)."
      ],
      highYield: "Gram-positive = purple/violet; Gram-negative = pink/red. TB ke liye Ziehl-Neelsen (acid-fast) stain aur LJ medium use hota hai."
    },
    {
      id: "micro-sterilization",
      emoji: "♨️",
      title: "3. Sterilization & Disinfection (निर्जलीकरण और कीटाणुशोधन)",
      subtitle: "Autoclave, Dry Heat, Chemical Disinfectants & Spaulding",
      keywords: "sterilization disinfection autoclave dry heat hot air oven ethylene oxide glutaraldehyde hypochlorite boiling pasteurization spaulding",
      points: [
        "<strong>Sterilization vs Disinfection:</strong> <em>Sterilization</em> = sabhi microorganisms (including spores) ko khatam karna; <em>Disinfection</em> = pathogenic organisms ko khatam karna (spores zaroori nahi).",
        "<strong>Autoclave (Moist Heat):</strong> 121°C, 15 psi, 15–20 min. Sabse reliable aur commonly used. <em>Bowie-Dick test</em> autoclave efficacy check karta hai. Sterile items ke liye.</p>",
        "<strong>Dry Heat:</strong> <em>Hot air oven</em> — 160°C for 2 hours (glassware, forceps, oils, powders). <em>Flaming</em> — loops. <em>Incineration</em> — waste.",
        "<strong>Low Temperature:</strong> <em>Pasteurization</em> — 63°C for 30 min (Holder) ya 72°C for 15 sec (Flash) — milk ke liye. <em>Refrigeration</em> growth slow karta hai, sterilize nahi karta.",
        "<strong>Chemical Sterilization:</strong> <em>Ethylene oxide gas</em> — heat-sensitive plastic, endoscopes. <em>Glutaraldehyde 2%</em> — instruments ke liye (10–20 min high-level disinfection, 10 hrs sterilization). <em>Chlorine/Bleach 0.5–1%</em> — surface aur blood spill. <em>70% Alcohol</em> — skin antiseptic.",
        "<strong>Spaulding Classification:</strong> <em>Critical</em> items (entering sterile tissue/body cavity — surgical instruments, catheter) = sterilization; <em>Semi-critical</em> (mucous membrane contact — endoscope, laryngoscope) = high-level disinfection; <em>Non-critical</em> (intact skin contact — BP cuff, stethoscope) = low-level disinfection."
      ],
      highYield: "Autoclave = 121°C, 15 psi, 15–20 min. Ethylene oxide heat-sensitive items ke liye. Spaulding: Critical = sterilization, Semi-critical = high-level disinfection, Non-critical = low-level."
    },
    {
      id: "micro-infection-control",
      emoji: "🛡️",
      title: "4. Infection Control & Hospital-Acquired Infections (संक्रमण नियंत्रण)",
      subtitle: "Chain of Infection, HAI, Isolation & Biomedical Waste",
      keywords: "infection chain of infection hai nosocomial hospital acquired infection isolation standard precautions ppe biomedical waste sterilization",
      points: [
        "<strong>Chain of Infection:</strong> Infectious agent → Reservoir → Portal of exit → Mode of transmission (contact, droplet, airborne, vector, vehicle) → Portal of entry → Susceptible host.",
        "<strong>Hospital-Acquired Infection (HAI / Nosocomial):</strong> Hospital me lene ke baad (48 hrs ya discharge ke baad 30 days me) hone wala infection. Common: <em>CAUTI</em> (catheter-associated UTI), <em>CLABSI</em> (central line blood infection), <em>VAP</em> (ventilator-associated pneumonia), <em>SSI</em> (surgical site infection).",
        "<strong>Common Pathogens:</strong> <em>MRSA</em> (Methicillin-resistant Staphylococcus aureus), <em>VRE</em>, <em>C. difficile</em> (pseudomembranous colitis — antibiotic ke baad), <em>Pseudomonas</em>, <em>Klebsiella</em>.",
        "<strong>Standard Precautions:</strong> Hand hygiene, PPE (gloves, gown, mask, goggles), sharps safety, respiratory hygiene, safe injection practice, sterile equipment aur waste disposal.",
        "<strong>Transmission-Based Precautions:</strong> <em>Airborne</em> — TB, measles, chickenpox (N95, negative pressure room, door closed). <em>Droplet</em> — influenza, mumps, pertussis (surgical mask, private room). <em>Contact</em> — MRSA, scabies, C. difficile (gloves + gown, dedicated equipment).",
        "<strong>Biomedical Waste:</strong> Yellow — anatomical, dressings, microbiology; Red — contaminated plastic; White — sharps; Blue — glass/metal. Waste ko color-coded bags me segregate karein."
      ],
      highYield: "CAUTI, CLABSI, VAP aur SSI common HAIs hain. TB ke liye Airborne precautions (N95 + negative pressure room) zaroori hain."
    },
    {
      id: "micro-immunity",
      emoji: "💉",
      title: "5. Immunity & Vaccines (प्रतिरक्षा और टीके)",
      subtitle: "Innate vs Adaptive, Active/Passive Immunity & Hypersensitivity",
      keywords: "immunity innate adaptive active passive vaccine antibody antigen igg igm ige hypersensitivity anaphylaxis autoimmune",
      points: [
        "<strong>Innate Immunity:</strong> Janm se present, non-specific first line defence — skin, mucous membrane, phagocytes (neutrophils, macrophages), complement, inflammation, fever.",
        "<strong>Adaptive Immunity:</strong> Specific, memory ke saath — <em>Humoral</em> (B cells → antibodies) aur <em>Cell-mediated</em> (T cells).",
        "<strong>Antibodies (Immunoglobulins):</strong> <em>IgG</em> — most abundant, placenta cross karta hai (passive immunity to newborn), long-term immunity; <em>IgM</em> — first antibody in infection, pentamer; <em>IgA</em> — mucosal immunity, breast milk/colostrum; <em>IgE</em> — allergy aur parasitic infection; <em>IgD</em> — B cell receptor.",
        "<strong>Active vs Passive Immunity:</strong> <em>Active</em> — body khud antibodies banati hai (infection ya vaccine) — long lasting, lag time hota hai. <em>Passive</em> — ready-made antibodies milte hain (maternal IgG via placenta, IgA via breast milk, antitoxin/immunoglobulin injection) — immediate but short-lived.",
        "<strong>Vaccines (National Immunization Schedule):</strong> BCG (birth — TB), OPV/IPV (polio), Hepatitis B (birth), Pentavalent DPT+HepB+Hib (6, 10, 14 weeks), Rotavirus, PCV, MR (measles-rubella 9–12 months), JE, Td. <em>Cold chain</em> 2–8°C maintain karna zaroori hai.",
        "<strong>Hypersensitivity Reactions:</strong> Type I (immediate — IgE, anaphylaxis, asthma), Type II (cytotoxic — blood transfusion reaction), Type III (immune complex — serum sickness), Type IV (delayed — TB skin test, contact dermatitis). <em>Anaphylaxis</em> ka treatment = IM Adrenaline (Epinephrine) 0.5 mg thigh me."
      ],
      highYield: "IgG placenta cross karta hai; IgA breast milk me; IgM first antibody; IgE allergy me. Anaphylaxis = IM Adrenaline. BCG birth par TB ke liye."
    },
    {
      id: "micro-gram-positive",
      emoji: "🟣",
      title: "6. Gram-Positive Bacteria (ग्राम-पॉजिटिव जीवाणु)",
      subtitle: "Staphylococcus, Streptococcus, Pneumococcus, TB & Tetanus",
      keywords: "staphylococcus aureus streptococcus pyogenes pneumococcus tuberculosis mycobacterium tetanus clostridium bacillus anthracis mrsa",
      points: [
        "<strong>Staphylococcus aureus:</strong> Gram-positive cocci in clusters. Skin infections (boils, abscess), pneumonia, osteomyelitis, endocarditis, food poisoning aur toxic shock syndrome. <em>MRSA</em> hospital-acquired infection. Coagulase-positive.",
        "<strong>Streptococcus pyogenes (Group A):</strong> Gram-positive cocci in chains. Strep throat, tonsillitis, impetigo, scarlet fever, rheumatic fever aur glomerulonephritis. Treatment = Penicillin. Bacitracin sensitive.",
        "<strong>Streptococcus pneumoniae:</strong> Gram-positive diplococci (lancet-shaped), capsulated. Lobar pneumonia, otitis media, meningitis, sinusitis. Vaccine available (PCV/PPSV).",
        "<strong>Mycobacterium tuberculosis:</strong> Acid-fast bacillus, aerobic, slow-growing. TB — cough >2 weeks, hemoptysis, evening fever, weight loss. Diagnosis: Sputum AFB, CBNAAT/GeneXpert, Mantoux (delayed hypersensitivity), Chest X-ray. Treatment: RIPE (Rifampicin, INH, Pyrazinamide, Ethambutol) + Pyridoxine.",
        "<strong>Clostridium tetani:</strong> Gram-positive spore-forming anaerobe. Tetanus — trismus (lockjaw), risus sardonicus, opisthotonus. Rusty nail injury se ho sakta hai. Treatment: wound care + Tetanus toxoid + TIG (Tetanus immunoglobulin).",
        "<strong>Other Important:</strong> <em>Corynebacterium diphtheriae</em> — diphtheria (pseudomembrane, bull neck), <em>Bacillus anthracis</em> — anthrax, <em>Clostridium botulinum</em> — botulism (flaccid paralysis), <em>Clostridium perfringens</em> — gas gangrene."
      ],
      highYield: "Staph aureus = clusters (coagulase positive); Strep pyogenes = chains (bacitracin sensitive). TB = acid-fast bacillus, RIPE therapy. Tetanus = Clostridium tetani, lockjaw."
    },
    {
      id: "micro-gram-negative",
      emoji: "🔴",
      title: "7. Gram-Negative & Other Bacteria (ग्राम-नेगेटिव जीवाणु)",
      subtitle: "E. coli, Salmonella, Vibrio, Pseudomonas, Neisseria & Spirochetes",
      keywords: "e coli salmonella vibrio cholerae pseudomonas aeruginosa neisseria gonorrhoeae meningitidis treponema pallidum leptospira helicobacter pylori uti",
      points: [
        "<strong>E. coli:</strong> Gram-negative bacillus, lactose fermenter (pink colonies on MacConkey agar). Normal gut flora; <em>UPI/UTI</em> ka commonest cause, diarrhea (ETEC), neonatal meningitis. <em>E. coli O157:H7</em> — hemorrhagic colitis.",
        "<strong>Salmonella:</strong> Gram-negative bacillus. <em>S. typhi</em> — typhoid fever (step-ladder fever, rose spots, relative bradycardia). Diagnosis: Widal test, blood culture (1st week best). Transmission: contaminated food/water.",
        "<strong>Vibrio cholerae:</strong> Comma-shaped gram-negative bacillus. Cholera — profuse painless rice-water stools, severe dehydration. Treatment: ORS + IV fluids + Doxycycline/Azithromycin. <em>TCBS agar</em> par culture.",
        "<strong>Pseudomonas aeruginosa:</strong> Gram-negative bacillus, aerobic, non-lactose fermenter, bluish-green pigment (pyocyanin), grape-like odour. Burn wound infection, VAP, UTI, otitis externa. Multidrug resistant — hospital infection ka bada cause.",
        "<strong>Neisseria:</strong> Gram-negative diplococci (kidney-bean shaped). <em>N. meningitidis</em> — meningococcal meningitis (purpuric rash, neck stiffness); <em>N. gonorrhoeae</em> — gonorrhea (STI, neonatal conjunctivitis).",
        "<strong>Others:</strong> <em>Treponema pallidum</em> — syphilis (spirochete; VDRL test); <em>Helicobacter pylori</em> — peptic ulcer (urease positive); <em>Klebsiella pneumoniae</em> — pneumonia (currant jelly sputum); <em>Proteus</em> — swarming growth, UTI."
      ],
      highYield: "E. coli = commonest UTI cause aur lactose fermenter (pink on MacConkey). Vibrio cholerae = rice-water stools, ORS main treatment. Pseudomonas = burn wound infection, bluish-green pigment."
    },
    {
      id: "micro-viruses",
      emoji: "🧬",
      title: "8. Viruses (विषाणु)",
      subtitle: "HIV, Hepatitis, Rabies, Polio, Dengue & COVID-19",
      keywords: "virus hiv aids hepatitis b c rabies polio dengue covid influenza measles cd4 antiretroviral pep",
      points: [
        "<strong>Virus Structure:</strong> Nucleic acid (DNA ya RNA) + protein coat (capsid), kuch me envelope hota hai. Viruses living cells ke andar hi replicate karte hain — obligate intracellular parasites. Antibiotics viruses par kaam nahi karte.",
        "<strong>HIV/AIDS:</strong> Retrovirus (RNA), CD4 T-lymphocytes ko infect karta hai. Transmission: unprotected sex, infected blood/needle, mother to child (pregnancy, delivery, breastfeeding). Diagnosis: ELISA screening, Western blot/confirmatory, CD4 count aur viral load. Treatment: <em>ART</em> (Antiretroviral therapy). <em>PEP</em> (Post-exposure prophylaxis) 72 hrs ke andar.",
        "<strong>Hepatitis Viruses:</strong> <em>HAV & HEV</em> — fecal-oral route (HEV pregnancy me severe). <em>HBV, HCV, HDV</em> — blood/body fluids/se×ual route. HBV vaccine available. HBsAg positive = HBV infection; anti-HBs = immunity.",
        "<strong>Rabies:</strong> Rhabdovirus, animal bite (dog, cat, monkey) se saliva ke through. Symptoms: hydrophobia, aerophobia. Prevention: wound washing 15 min soap-water, rabies vaccine (PEP schedule), RIG (Rabies immunoglobulin) deep category bites me.",
        "<strong>Polio & Measles:</strong> <em>Polio virus</em> — enterovirus, AFP (acute flaccid paralysis); OPV/IPV vaccine. <em>Measles</em> — Koplik spots, maculopapular rash, cough-coryza-conjunctivitis; MMR/MR vaccine.",
        "<strong>Dengue & COVID-19:</strong> <em>Dengue</em> — Aedes aegypti mosquito (day biter), thrombocytopenia, plasma leakage; NS1/IgM ELISA. <em>COVID-19</em> — SARS-CoV-2, respiratory droplets, RT-PCR test, vaccine aur isolation."
      ],
      highYield: "HIV CD4 cells ko attack karta hai; PEP 72 hours ke andar. Rabies = wound wash + vaccine + RIG. HBV vaccine available hai; HAV/HEV fecal-oral route se failte hain."
    },
    {
      id: "micro-fungi-parasites",
      emoji: "🍄",
      title: "9. Fungi, Parasites & Diagnostic Methods (कवक, परजीवी और जाँच)",
      subtitle: "Candida, Malaria, Amoebiasis & Culture/Antibiotic Sensitivity",
      keywords: "fungi candida albicans tinea malaria plasmodium amoebiasis entamoeba histolytica ascaris culture sensitivity gram stain elisa pcr",
      points: [
        "<strong>Fungi:</strong> Eukaryotic, chitin cell wall, heterotrophic. <em>Candida albicans</em> — oral thrush, vaginal candidiasis, diaper rash (opportunistic). <em>Tinea</em> (ringworm) — dermatophytes, skin/hair/nails. <em>Aspergillus</em> — respiratory infection in immunocompromised.",
        "<strong>Malaria:</strong> <em>Plasmodium</em> parasite, female <em>Anopheles</em> mosquito ke bite se. Species: P. falciparum (most severe — cerebral malaria), P. vivax, P. malariae, P. ovale. Symptoms: cyclic fever with chills and rigor, sweating, anemia, splenomegaly. Diagnosis: peripheral blood smear (thick & thin), rapid antigen test. Treatment: Artemisinin-based combination therapy (ACT) + Primaquine.",
        "<strong>Amoebiasis:</strong> <em>Entamoeba histolytica</em> — contaminated food/water se; dysentery (stool me mucus/blood), liver abscess. Diagnosis: stool microscopy (trophozoites/cysts). Treatment: Metronidazole.",
        "<strong>Helminths (Worms):</strong> <em>Ascaris lumbricoides</em> (roundworm — intestinal obstruction in children), <em>Ancylostoma</em> (hookworm — anemia), <em>Enterobius</em> (pinworm — perianal itching), <em>Wuchereria bancrofti</em> (filaria — elephantiasis). Diagnosis: stool/urine ova & cyst, blood smear (microfilaria).",
        "<strong>Diagnostic Methods:</strong> Microscopy (Gram stain, AFB, stool/sputum), Culture & sensitivity (bacterial growth + antibiotic sensitivity), Serology (ELISA, Widal, VDRL), Molecular (PCR, CBNAAT), Skin tests (Mantoux), Rapid antigen tests.",
        "<strong>Infection Prevention:</strong> Safe water, hand hygiene, vector control (mosquito nets, larvicides), food hygiene, deworming, vaccination aur health education."
      ],
      highYield: "Malaria = Plasmodium + female Anopheles mosquito; P. falciparum sabse severe. Amoebiasis = Entamoeba histolytica, Metronidazole. Candida = opportunistic fungal infection."
    }
  ],
  mcqs: [
    {
      id: 1,
      system: "Introduction",
      question: "Which of the following is a prokaryotic organism?",
      hint: "निम्नलिखित में से कौन-सा प्रोकैरियोटिक जीव है?",
      options: ["Fungi", "Bacteria", "Protozoa", "Algae"],
      correctIndex: 1,
      explanation: "Bacteria prokaryotes hote hain — inme true nucleus aur membrane-bound organelles nahi hote. Fungi, protozoa aur algae eukaryotes hain jinke paas true nucleus hota hai. Viruses acellular hote hain."
    },
    {
      id: 2,
      system: "Bacterial Structure",
      question: "Gram-positive bacteria appear purple/violet because they retain:",
      hint: "ग्राम-पॉजिटिव जीवाणु बैंगनी दिखते हैं क्योंकि वे क्या बनाए रखते हैं?",
      options: ["Safranin", "Crystal violet", "Iodine only", "Carbol fuchsin"],
      correctIndex: 1,
      explanation: "Gram-positive bacteria me thick peptidoglycan layer hoti hai jo crystal violet-iodine complex ko retain karti hai, isliye purple/violet dikhte hain. Gram-negative bacteria decolorize hokar safranin se pink/red dikhte hain."
    },
    {
      id: 3,
      system: "Bacterial Growth",
      question: "During which phase of the bacterial growth curve do bacteria multiply most rapidly?",
      hint: "बैक्टीरियल ग्रोथ कर्व के किस चरण में जीवाणु सबसे तेज़ी से बढ़ते हैं?",
      options: ["Lag phase", "Log phase", "Stationary phase", "Decline phase"],
      correctIndex: 1,
      explanation: "Log (exponential) phase me bacteria sabse tezi se divide karte hain kyunki nutrients abundant hote hain aur waste kam. Stationary phase me growth aur death equal hoti hai, decline phase me death badh jaati hai."
    },
    {
      id: 4,
      system: "Sterilization",
      question: "What are the standard conditions for autoclave sterilization?",
      hint: "ऑटोक्लेव निर्जलीकरण की मानक परिस्थितियाँ क्या हैं?",
      options: ["100°C, 10 psi, 10 minutes", "121°C, 15 psi, 15–20 minutes", "160°C, 20 psi, 2 hours", "134°C, 5 psi, 5 minutes"],
      correctIndex: 1,
      explanation: "Autoclave moist heat use karta hai — 121°C, 15 psi, 15–20 minutes. Ye spores ko bhi khatam kar deta hai aur sabse reliable sterilization method hai. Dry heat oven 160°C par 2 hours leta hai."
    },
    {
      id: 5,
      system: "Sterilization",
      question: "Which method is best for sterilizing heat-sensitive plastic items and endoscopes?",
      hint: "गर्मी के प्रति संवेदनशील प्लास्टिक और एंडोस्कोप के लिए सबसे अच्छा तरीका कौन-सा है?",
      options: ["Autoclave", "Hot air oven", "Ethylene oxide gas", "Boiling"],
      correctIndex: 2,
      explanation: "Ethylene oxide gas sterilization heat-sensitive items jaise plastic, endoscopes aur catheters ke liye use hota hai. Glutaraldehyde 2% chemical immersion bhi use hoti hai. Autoclave aur hot air oven heat wale items ke liye hain."
    },
    {
      id: 6,
      system: "Infection Control",
      question: "Which precautions are required for a patient with pulmonary tuberculosis?",
      hint: "फुफ्फुसीय क्षय रोग (TB) वाले मरीज़ के लिए कौन-सी सावधानियाँ आवश्यक हैं?",
      options: ["Standard only", "Contact precautions", "Airborne precautions with N95 mask", "Droplet precautions only"],
      correctIndex: 2,
      explanation: "TB airborne transmission se failta hai, isliye Airborne precautions zaroori hain — N95 respirator, negative pressure isolation room aur door closed. Droplet precautions influenza, mumps aur pertussis ke liye hain."
    },
    {
      id: 7,
      system: "Infection Control",
      question: "Which is the most common hospital-acquired infection associated with indwelling urinary catheters?",
      hint: "इंडवेलिंग यूरिनरी कैथेटर से जुड़ा सबसे आम अस्पताल-प्राप्त संक्रमण कौन-सा है?",
      options: ["VAP", "CLABSI", "CAUTI", "SSI"],
      correctIndex: 2,
      explanation: "CAUTI (Catheter-Associated Urinary Tract Infection) indwelling urinary catheter se juda common HAI hai. VAP ventilator se, CLABSI central line se aur SSI surgery ke baad hota hai."
    },
    {
      id: 8,
      system: "Immunity",
      question: "Which immunoglobulin crosses the placenta and provides passive immunity to the newborn?",
      hint: "कौन-सा इम्यूनोग्लोबुलिन अपरा (placenta) पार कर नवजात को निष्क्रिय प्रतिरक्षा देता है?",
      options: ["IgA", "IgM", "IgG", "IgE"],
      correctIndex: 2,
      explanation: "IgG placenta ke through fetus me jaata hai aur newborn ko passive immunity deta hai. IgA breast milk/colostrum me hota hai; IgM first antibody response me hota hai; IgE allergy aur parasitic infections me badhta hai."
    },
    {
      id: 9,
      system: "Immunity",
      question: "Which vaccine is given at birth to protect against tuberculosis?",
      hint: "तपेदिक (TB) से बचाव के लिए जन्म के समय कौन-सा टीका लगाया जाता है?",
      options: ["OPV", "BCG", "Hepatitis B", "DPT"],
      correctIndex: 1,
      explanation: "BCG (Bacillus Calmette-Guérin) vaccine birth par intradermal di jaati hai — ye TB (especially severe forms jaise TB meningitis) se protect karti hai. OPV aur Hepatitis B bhi birth par di jaati hain."
    },
    {
      id: 10,
      system: "Immunity",
      question: "What is the drug of choice for anaphylaxis?",
      hint: "एनाफिलैक्सिस के लिए पहली पसंद की दवा कौन-सी है?",
      options: ["IV Antihistamine", "IM Adrenaline (Epinephrine)", "Oral Steroid", "IV Antibiotic"],
      correctIndex: 1,
      explanation: "Anaphylaxis me IM Adrenaline (Epinephrine) 0.5 mg thigh (vastus lateralis) me turant di jaati hai. Ye airway constriction kam karti hai, BP badhati hai aur mast cell mediators ko rok ti hai. Antihistamine aur steroid secondary treatment hain."
    },
    {
      id: 11,
      system: "Gram-Positive Bacteria",
      question: "Staphylococcus aureus is characterized by which arrangement?",
      hint: "स्टैफिलोकोकस ऑरियस किस व्यवस्था में दिखता है?",
      options: ["Chains", "Clusters", "Diplococci", "Comma-shaped"],
      correctIndex: 1,
      explanation: "Staphylococcus aureus gram-positive cocci hain jo clusters (angoor ke guchhe jaise) me dikhte hain aur coagulase-positive hote hain. Streptococcus chains me hote hain aur Pneumococcus diplococci me."
    },
    {
      id: 12,
      system: "Gram-Positive Bacteria",
      question: "Which organism causes tetanus?",
      hint: "टिटनेस (धनुस्तंभ) किस जीवाणु से होता है?",
      options: ["Clostridium tetani", "Corynebacterium diphtheriae", "Clostridium botulinum", "Bacillus anthracis"],
      correctIndex: 0,
      explanation: "Clostridium tetani ek gram-positive spore-forming anaerobe hai jo rusty nail ya wound se body me jaata hai aur tetanospasmin toxin banata hai. Isse trismus (lockjaw) aur muscle spasms hote hain. Treatment me toxoid aur TIG di jaati hai."
    },
    {
      id: 13,
      system: "Gram-Negative Bacteria",
      question: "Which is the most common causative organism of urinary tract infection?",
      hint: "मूत्र मार्ग संक्रमण (UTI) का सबसे आम कारण कौन-सा जीवाणु है?",
      options: ["Staphylococcus aureus", "Escherichia coli", "Vibrio cholerae", "Mycobacterium tuberculosis"],
      correctIndex: 1,
      explanation: "Escherichia coli UTI ka sabse common cause hai (80–85% cases). Ye gram-negative bacillus hai jo MacConkey agar par pink lactose-fermenting colonies banata hai aur normal gut flora ka hissa hai."
    },
    {
      id: 14,
      system: "Gram-Negative Bacteria",
      question: "Rice-water stools with severe dehydration are characteristic of which disease?",
      hint: "चावल के पानी जैसी दस्त और गंभीर निर्जलीकरण किस रोग की विशेषता है?",
      options: ["Typhoid", "Cholera", "Amoebiasis", "Tuberculosis"],
      correctIndex: 1,
      explanation: "Cholera Vibrio cholerae ke karan hota hai aur isme profuse painless rice-water stools aate hain jisse severe dehydration ho jaati hai. Treatment me ORS, IV fluids aur antibiotics (Doxycycline/Azithromycin) di jaati hain."
    },
    {
      id: 15,
      system: "Gram-Negative Bacteria",
      question: "Which organism commonly causes burn wound infection and produces a bluish-green pigment?",
      hint: "जलने के घाव के संक्रमण का सामान्य कारण और नीला-हरा रंग बनाने वाला जीवाणु कौन-सा है?",
      options: ["Pseudomonas aeruginosa", "Salmonella typhi", "Neisseria meningitidis", "Streptococcus pyogenes"],
      correctIndex: 0,
      explanation: "Pseudomonas aeruginosa burn wounds, VAP aur UTI ka common cause hai. Ye pyocyanin pigment banata hai jo bluish-green rang deta hai aur grapes jaise odour ke saath multidrug resistant ho sakta hai."
    },
    {
      id: 16,
      system: "Viruses",
      question: "HIV primarily attacks which cells of the immune system?",
      hint: "HIV प्रतिरक्षा प्रणाली की किन कोशिकाओं पर हमला करता है?",
      options: ["Red blood cells", "CD4 T-lymphocytes", "Platelets", "Neutrophils"],
      correctIndex: 1,
      explanation: "HIV ek retrovirus hai jo CD4 T-lymphocytes ko infect aur destroy karta hai. Isse immune system kamzor hota jaata hai aur AIDS develop hota hai. Diagnosis ELISA aur CD4 count se hoti hai; treatment ART hai."
    },
    {
      id: 17,
      system: "Viruses",
      question: "Which virus is transmitted by the bite of an infected dog and causes hydrophobia?",
      hint: "किस वायरस के संक्रमित कुत्ते के काटने से हाइड्रोफोबिया होता है?",
      options: ["Polio virus", "Rabies virus", "Hepatitis B virus", "Dengue virus"],
      correctIndex: 1,
      explanation: "Rabies virus (Rhabdovirus) infected animal ke bite se failta hai aur hydrophobia (paani se dar), aerophobia aur neurological symptoms deta hai. Wound ko 15 min soap-water se dhona, rabies vaccine aur RIG lagwana zaroori hai."
    },
    {
      id: 18,
      system: "Viruses",
      question: "Hepatitis A and E viruses are mainly transmitted by which route?",
      hint: "हेपेटाइटिस A और E वायरस मुख्य रूप से किस मार्ग से फैलते हैं?",
      options: ["Fecal-oral route", "Blood transfusion", "Sexual contact", "Animal bite"],
      correctIndex: 0,
      explanation: "Hepatitis A aur E contaminated food aur water ke through fecal-oral route se failte hain. Hepatitis B, C aur D blood, body fluids aur sexual contact se failte hain. HBV vaccine available hai."
    },
    {
      id: 19,
      system: "Parasites",
      question: "Malaria is transmitted by the bite of which mosquito?",
      hint: "मलेरिया किस मच्छर के काटने से फैलता है?",
      options: ["Aedes aegypti", "Female Anopheles", "Culex", "Mansonia"],
      correctIndex: 1,
      explanation: "Malaria female Anopheles mosquito ke bite se failta hai jo Plasmodium parasite ko transmit karti hai. Aedes aegypti dengue, chikungunya aur Zika ke liye responsible hai; Culex filariasis aur Japanese encephalitis ke liye."
    },
    {
      id: 20,
      system: "Fungi & Parasites",
      question: "Which organism causes amoebic dysentery and liver abscess?",
      hint: "अमीबिक पेचिश और लिवर फोड़ा किस जीव से होता है?",
      options: ["Giardia lamblia", "Entamoeba histolytica", "Ascaris lumbricoides", "Plasmodium vivax"],
      correctIndex: 1,
      explanation: "Entamoeba histolytica contaminated food/water se infection karta hai aur amoebic dysentery (mucus/blood in stool) aur liver abscess cause karta hai. Diagnosis stool microscopy se hoti hai aur treatment Metronidazole hai."
    }
  ]
};
