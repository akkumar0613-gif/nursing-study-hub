window.NURSING_CONTENT = window.NURSING_CONTENT || {};

window.NURSING_CONTENT.biochemistry = {
  notes: [
    {
      id: "biochem-cell-enzymes",
      emoji: "🧪",
      title: "1. Cell Chemistry & Enzymes (कोशिका रसायन और एंजाइम)",
      subtitle: "Biomolecules, Enzymes, Coenzymes & Factors",
      keywords: "biochemistry enzyme coenzyme cofactor substrate active site lock key specificity optimum ph temperature denaturation",
      points: [
        "<strong>Biomolecules:</strong> Carbohydrates, proteins, lipids, nucleic acids (DNA/RNA), vitamins, minerals aur water. Body ka ~60–70% water hota hai.",
        "<strong>Enzymes:</strong> Biological catalysts jo chemical reactions ki rate badhate hain bina khud consume hue. Mostly proteins hote hain (kuch RNA enzymes = ribozymes).",
        "<strong>Enzyme Specificity:</strong> 'Lock and Key' / 'Induced Fit' model — enzyme ka active site specific substrate se judta hai (E + S → ES → E + P).",
        "<strong>Coenzymes:</strong> Organic non-protein helpers — NAD⁺, FAD, CoA (vitamin B se derived), TPP. <em>Cofactors</em> inorganic ions hain (Zn²⁺, Mg²⁺, Fe²⁺).",
        "<strong>Factors Affecting Enzyme Activity:</strong> Temperature (optimum 37°C; high temp par denaturation), pH (pepsin acidic, trypsin alkaline), substrate concentration, enzyme concentration aur inhibitors (competitive/non-competitive).",
        "<strong>Clinical Enzymes:</strong> <em>ALT/AST</em> — liver damage; <em>CK-MB</em> — heart; <em>Amylase/Lipase</em> — pancreas; <em>ALP</em> — bone/liver; <em>LDH</em> — tissue damage."
      ],
      highYield: "Enzymes biological catalysts hote hain; high temperature aur extreme pH se denature ho jaate hain. Coenzymes vitamin B se bante hain (NAD, FAD, CoA)."
    },
    {
      id: "biochem-carbohydrates",
      emoji: "🍞",
      title: "2. Carbohydrate Metabolism (कार्बोहाइड्रेट उपापचय)",
      subtitle: "Glycolysis, Krebs Cycle, ETC, Gluconeogenesis & Blood Glucose",
      keywords: "carbohydrate glycolysis krebs tca etc atp gluconeogenesis glycogenesis glycogenolysis hmp shunt insulin glucagon blood glucose diabetes",
      points: [
        "<strong>Carbohydrates:</strong> Monosaccharides (glucose, fructose, galactose), Disaccharides (sucrose, lactose, maltose), Polysaccharides (starch, glycogen, cellulose). Main energy source = glucose.",
        "<strong>Glycolysis (EMP pathway):</strong> Cytoplasm me hoti hai — 1 glucose → 2 pyruvate + net 2 ATP + 2 NADH. Ye anaerobic aur aerobic dono conditions me hoti hai.",
        "<strong>Krebs Cycle (TCA Cycle):</strong> Mitochondria me — acetyl CoA se CO₂, NADH, FADH₂ aur GTP bante hain. Ye aerobic respiration ka central hub hai.",
        "<strong>Electron Transport Chain (ETC) & Oxidative Phosphorylation:</strong> Mitochondrial inner membrane me NADH/FADH₂ se ATP banta hai. 1 glucose se total ~30–32 ATP (aerobic) banti hai.",
        "<strong>Gluconeogenesis & Glycogen Metabolism:</strong> <em>Gluconeogenesis</em> — non-carbohydrates (lactate, glycerol, amino acids) se glucose banana (liver/kidney). <em>Glycogenesis</em> — glucose se glycogen banana (liver/muscle). <em>Glycogenolysis</em> — glycogen todkar glucose nikalna.",
        "<strong>Blood Glucose Regulation:</strong> Normal fasting 70–99 mg/dL. <em>Insulin</em> (beta cells) glucose ko cells me bhejta hai aur glycogen synthesis badhata hai. <em>Glucagon</em> (alpha cells) glycogenolysis aur gluconeogenesis badhata hai. Diabetes me insulin ki kami/resistance hoti hai."
      ],
      highYield: "Glycolysis cytoplasm me hoti hai (net 2 ATP); Krebs cycle mitochondria me. Insulin blood glucose kam karta hai; glucagon badhata hai."
    },
    {
      id: "biochem-proteins",
      emoji: "🥚",
      title: "3. Proteins & Amino Acids (प्रोटीन और अमीनो अम्ल)",
      subtitle: "Structure, Essential Amino Acids, Urea Cycle & Plasma Proteins",
      keywords: "protein amino acid essential structure primary secondary tertiary urea cycle albumin globulin nitrogen balance pku",
      points: [
        "<strong>Amino Acids:</strong> Protein ke building blocks (20 types). <em>Essential</em> (body nahi bana sakta — diet se chahiye: 9 amino acids jaise valine, leucine, isoleucine, lysine, methionine, phenylalanine, threonine, tryptophan, histidine) aur <em>Non-essential</em>.",
        "<strong>Protein Structure:</strong> Primary (amino acid sequence), Secondary (alpha helix/beta sheet), Tertiary (3D folding), Quaternary (multiple polypeptide chains — jaise hemoglobin).",
        "<strong>Biological Functions:</strong> Enzymes, hormones (insulin), antibodies, transport (hemoglobin, albumin), structural (collagen, keratin), clotting factors aur pH buffering.",
        "<strong>Urea Cycle:</strong> Liver me ammonia (toxic) ko urea (non-toxic) me convert karta hai jo kidney se urine me nikalta hai. Liver failure me ammonia badhta hai → hepatic encephalopathy.",
        "<strong>Plasma Proteins:</strong> <em>Albumin</em> (most abundant — oncotic pressure maintain karta hai), <em>Globulins</em> (immunoglobulins, transport), <em>Fibrinogen</em> (clotting).",
        "<strong>Inborn Errors:</strong> <em>PKU (Phenylketonuria)</em> — phenylalanine hydroxylase deficiency; <em>Alkaptonuria</em> — homogentisic acid oxidase deficiency; <em>Maple syrup urine disease</em> — branched-chain amino acids."
      ],
      highYield: "Albumin plasma ka sabse abundant protein hai aur oncotic pressure banaye rakhta hai. Urea cycle liver me hota hai; ammonia badhne par encephalopathy."
    },
    {
      id: "biochem-lipids",
      emoji: "🧈",
      title: "4. Lipid Metabolism (वसा उपापचय)",
      subtitle: "Fatty Acids, Cholesterol, Lipoproteins & Ketone Bodies",
      keywords: "lipid fatty acid triglyceride cholesterol hdl ldl vldl ketone ketogenesis beta oxidation lipoprotein atherosclerosis",
      points: [
        "<strong>Lipids:</strong> Triglycerides (energy store), phospholipids (cell membrane), steroids/cholesterol (hormones, bile salts, vitamin D), glycolipids.",
        "<strong>Beta Oxidation:</strong> Mitochondria me fatty acids tootkar acetyl CoA banta hai jo energy (ATP) deta hai. Fatty acids liver me ketone bodies me convert hote hain jab glucose available na ho.",
        "<strong>Ketone Bodies:</strong> Acetoacetate, beta-hydroxybutyrate, acetone. Starvation aur uncontrolled diabetes (DKA) me ketones badhte hain — fruity breath, ketoacidosis.",
        "<strong>Cholesterol:</strong> Cell membrane, steroid hormones, bile acids aur vitamin D ka precursor. Liver me synthesize hota hai. High LDL cholesterol atherosclerosis ka risk badhata hai.",
        "<strong>Lipoproteins:</strong> <em>Chylomicrons</em> (dietary fat transport), <em>VLDL</em> (liver se triglycerides), <em>LDL</em> ('bad cholesterol' — plaque banata hai), <em>HDL</em> ('good cholesterol' — cholesterol ko liver wapas laata hai).",
        "<strong>Nursing Relevance:</strong> Lipid profile (total cholesterol <200 mg/dL, LDL <100, HDL >40 men/>50 women, triglycerides <150). Diet, exercise aur statins se dyslipidemia manage hoti hai."
      ],
      highYield: "LDL = bad cholesterol (atherosclerosis); HDL = good cholesterol. Ketone bodies starvation aur DKA me badhte hain. Cholesterol se steroid hormones, bile salts aur vitamin D bante hain."
    },
    {
      id: "biochem-vitamins",
      emoji: "💊",
      title: "5. Vitamins (विटामिन)",
      subtitle: "Fat-Soluble & Water-Soluble Vitamins, Functions & Deficiencies",
      keywords: "vitamin fat soluble water soluble a d e k b complex c deficiency rickets scurvy beriberi night blindness anemia",
      points: [
        "<strong>Fat-Soluble Vitamins (A, D, E, K):</strong> Fat ke saath absorb hote hain aur liver/fat tissue me store hote hain. Excess toxicity ho sakti hai.",
        "<strong>Vitamin A:</strong> Vision (retinal), epithelium aur immunity. Deficiency = night blindness, xerophthalmia, Bitot's spots.",
        "<strong>Vitamin D:</strong> Calcium absorption aur bone mineralization. Deficiency = rickets (children), osteomalacia (adults). Sunlight se skin me synthesize hota hai.",
        "<strong>Vitamin E:</strong> Antioxidant (cell membrane protect). Deficiency = hemolytic anemia, neuropathy.",
        "<strong>Vitamin K:</strong> Clotting factors II, VII, IX, X ka synthesis. Deficiency = bleeding tendency; newborns ko Vitamin K injection diya jaata hai.",
        "<strong>Water-Soluble Vitamins (B-complex, C):</strong> Urine se nikalte hain, daily chahiye. <em>B1 (Thiamine)</em> — beriberi; <em>B2 (Riboflavin)</em> — angular stomatitis; <em>B3 (Niacin)</em> — pellagra (3 Ds: dermatitis, diarrhea, dementia); <em>B6</em> — peripheral neuropathy; <em>B12</em> — megaloblastic anemia + neurological signs; <em>Folate</em> — neural tube defects; <em>C</em> — scurvy (bleeding gums, poor wound healing)."
      ],
      highYield: "Vitamin A = night blindness; Vitamin D = rickets; Vitamin K = clotting; Vitamin C = scurvy; B12 = megaloblastic anemia with neuro symptoms; Niacin = pellagra."
    },
    {
      id: "biochem-minerals",
      emoji: "🧂",
      title: "6. Minerals & Electrolytes (खनिज और इलेक्ट्रोलाइट)",
      subtitle: "Macrominerals, Trace Elements & Acid-Base Balance",
      keywords: "mineral electrolyte sodium potassium calcium iron iodine zinc magnesium acid base ph bicarbonate buffer anion gap",
      points: [
        "<strong>Macrominerals:</strong> Calcium (bones, clotting, muscle), Phosphorus (ATP, bones), Sodium (fluid balance, nerve impulse), Potassium (cardiac function, intracellular), Chloride (acid-base), Magnesium (enzyme cofactor).",
        "<strong>Trace Elements:</strong> <em>Iron</em> — hemoglobin (deficiency = microcytic anemia); <em>Iodine</em> — thyroid hormones (deficiency = goiter, cretinism); <em>Zinc</em> — wound healing, immunity; <em>Fluoride</em> — teeth; <em>Selenium</em> — antioxidant; <em>Copper</em> — ceruloplasmin, iron metabolism.",
        "<strong>Calcium Homeostasis:</strong> PTH (parathyroid hormone) blood calcium badhata hai; Calcitonin kam karta hai; Vitamin D absorption badhata hai. Normal 8.5–10.5 mg/dL.",
        "<strong>Acid-Base Balance:</strong> Normal arterial pH 7.35–7.45. Buffers: bicarbonate, phosphate, proteins. Lungs CO₂ nikaal kar aur kidneys H⁺/HCO₃⁻ regulate karke pH maintain karte hain.",
        "<strong>ABG Values:</strong> pH 7.35–7.45, PaCO₂ 35–45 mmHg, HCO₃⁻ 22–26 mEq/L, PaO₂ 80–100 mmHg. <em>ROME</em> rule se respiratory/metabolic acidosis/alkalosis identify karein.",
        "<strong>Anion Gap:</strong> Na⁺ − (Cl⁻ + HCO₃⁻) = 8–16 mEq/L. Badha hua anion gap = metabolic acidosis (DKA, renal failure, lactic acidosis)."
      ],
      highYield: "Normal pH 7.35–7.45; HCO₃⁻ 22–26; PaCO₂ 35–45. Iron deficiency = anemia; iodine deficiency = goiter. PTH calcium badhata hai, calcitonin kam karta hai."
    },
    {
      id: "biochem-clinical",
      emoji: "🩺",
      title: "7. Clinical Biochemistry & Organ Function Tests (नैदानिक जैव रसायन)",
      subtitle: "LFT, KFT, Lipid Profile, Blood Glucose & Cardiac Markers",
      keywords: "liver function test bilirubin alt ast albumin kidney function urea creatinine egfr lipid profile glucose hba1c troponin ck-mb",
      points: [
        "<strong>Liver Function Tests (LFT):</strong> <em>ALT & AST</em> (liver enzymes — damage me badhte hain), <em>ALP</em> (biliary obstruction/bone), <em>Bilirubin</em> (jaundice), <em>Albumin</em> & <em>Total Protein</em> (synthetic function), <em>PT/INR</em> (clotting).",
        "<strong>Kidney Function Tests (KFT):</strong> <em>Blood Urea</em> (normal 15–45 mg/dL), <em>Serum Creatinine</em> (0.6–1.2 mg/dL), <em>eGFR</em> (kidney filtration), <em>Urine routine</em> (protein, RBC, pus cells, casts).",
        "<strong>Blood Glucose & HbA1c:</strong> Fasting 70–99 mg/dL, Postprandial <140 mg/dL, Random ≥200 with symptoms = diabetes. HbA1c 4–5.6% normal, ≥6.5% diabetes.",
        "<strong>Cardiac Markers:</strong> <em>Troponin I/T</em> (most specific for MI), <em>CK-MB</em>, <em>Myoglobin</em>, <em>BNP</em> (heart failure), <em>hs-CRP</em> (inflammation risk).",
        "<strong>Lipid Profile:</strong> Total cholesterol <200 mg/dL, LDL <100 mg/dL, HDL >40 (men)/>50 (women), Triglycerides <150 mg/dL.",
        "<strong>Specimen Collection:</strong> Fasting samples (8–12 hrs) lipid profile aur glucose ke liye; hemolysis avoid karein; tourniquet zyada der na lagayein; correct tube (red/grey/purple) use karein."
      ],
      highYield: "ALT/AST = liver damage; creatinine/eGFR = kidney function; Troponin = MI; HbA1c = 3-month glucose control."
    },
    {
      id: "biochem-integration",
      emoji: "🔗",
      title: "8. Metabolism Integration & Nursing Role (उपापचय एकीकरण)",
      subtitle: "Fed-Fast Cycle, Diabetes Biochemistry & Sample Handling",
      keywords: "fed state fasting state metabolism insulin glucagon diabetes hypoglycemia sample collection universal precautions biomedical",
      points: [
        "<strong>Fed State (Absorptive):</strong> Khane ke baad insulin badhta hai — glucose uptake, glycogenesis, lipogenesis aur protein synthesis promote hote hain.",
        "<strong>Fasting State:</strong> Insulin kam, glucagon/cortisol/epinephrine badhte hain — glycogenolysis, gluconeogenesis, lipolysis aur ketogenesis se energy milti hai.",
        "<strong>Diabetes Biochemistry:</strong> Type 1 — insulin deficiency → DKA (ketones, acidosis). Type 2 — insulin resistance. Hypoglycemia (<70 mg/dL) me confusion, sweating, tremor; 15-15 rule se treat karein.",
        "<strong>Laboratory Safety:</strong> Universal precautions, gloves, sharps disposal, biohazard labeling aur spill management.",
        "<strong>Sample Handling:</strong> Correct patient identification, fasting status confirm karna, labeled tubes, timely transport (glucose sample me sodium fluoride grey tube), refrigeration jab zaroori ho.",
        "<strong>Nurse's Role:</strong> Patient ko test ke liye samjhana, fasting instructions dena, sample quality ensure karna aur critical values doctor ko turant report karna."
      ],
      highYield: "Fed state = insulin dominant (storage); fasting state = glucagon dominant (mobilization). Glucose sample ke liye grey tube (sodium fluoride) use hota hai."
    }
  ],
  mcqs: [
    {
      id: 1,
      system: "Enzymes",
      question: "Enzymes are biological catalysts that are mostly made up of:",
      hint: "एंजाइम जैविक उत्प्रेरक हैं जो मुख्यतः किससे बने होते हैं?",
      options: ["Carbohydrates", "Proteins", "Lipids", "Nucleic acids"],
      correctIndex: 1,
      explanation: "Zyadatar enzymes proteins hote hain (kuch RNA enzymes ribozymes hote hain). Ye chemical reactions ki activation energy kam karke rate badhate hain bina khud change hue."
    },
    {
      id: 2,
      system: "Enzymes",
      question: "At very high temperatures, enzymes are inactivated due to:",
      hint: "बहुत अधिक तापमान पर एंजाइम किस कारण निष्क्रिय हो जाते हैं?",
      options: ["Increased substrate", "Denaturation of protein structure", "Low pH", "Coenzyme formation"],
      correctIndex: 1,
      explanation: "High temperature par enzyme ka protein structure (tertiary structure) denature ho jaata hai aur active site ki shape badal jaati hai, isliye substrate bind nahi kar pata. Optimum temperature mostly 37°C hota hai."
    },
    {
      id: 3,
      system: "Carbohydrate Metabolism",
      question: "Glycolysis takes place in which part of the cell?",
      hint: "ग्लाइकोलिसिस कोशिका के किस भाग में होता है?",
      options: ["Mitochondria", "Cytoplasm", "Nucleus", "Ribosome"],
      correctIndex: 1,
      explanation: "Glycolysis cytoplasm me hoti hai aur isme 1 glucose se 2 pyruvate, net 2 ATP aur 2 NADH bante hain. Krebs cycle aur electron transport chain mitochondria me hote hain."
    },
    {
      id: 4,
      system: "Carbohydrate Metabolism",
      question: "Which hormone lowers blood glucose level?",
      hint: "कौन-सा हार्मोन रक्त शर्करा स्तर को कम करता है?",
      options: ["Glucagon", "Insulin", "Cortisol", "Adrenaline"],
      correctIndex: 1,
      explanation: "Insulin pancreas ki beta cells se nikalta hai aur blood glucose ko cells me bhejkar kam karta hai. Glucagon, cortisol aur adrenaline blood glucose badhate hain."
    },
    {
      id: 5,
      system: "Proteins",
      question: "Which is the most abundant plasma protein?",
      hint: "प्लाज्मा का सबसे प्रचुर प्रोटीन कौन-सा है?",
      options: ["Globulin", "Fibrinogen", "Albumin", "Transferrin"],
      correctIndex: 2,
      explanation: "Albumin plasma ka sabse abundant protein hai aur oncotic pressure maintain karta hai. Globulins immunity aur transport me aur fibrinogen clotting me help karta hai."
    },
    {
      id: 6,
      system: "Proteins",
      question: "The urea cycle takes place mainly in which organ?",
      hint: "यूरिया चक्र मुख्य रूप से किस अंग में होता है?",
      options: ["Kidney", "Liver", "Lung", "Heart"],
      correctIndex: 1,
      explanation: "Urea cycle liver me hota hai jahan toxic ammonia ko non-toxic urea me convert kiya jaata hai. Urea phir kidney se urine ke through nikalta hai. Liver failure me ammonia badhkar encephalopathy ho sakti hai."
    },
    {
      id: 7,
      system: "Lipids",
      question: "Which lipoprotein is known as 'good cholesterol'?",
      hint: "किस लिपोप्रोटीन को 'अच्छा कोलेस्ट्रॉल' कहा जाता है?",
      options: ["LDL", "VLDL", "HDL", "Chylomicron"],
      correctIndex: 2,
      explanation: "HDL ko good cholesterol kaha jaata hai kyunki ye excess cholesterol ko tissues se liver tak wapas laata hai. LDL bad cholesterol hai jo artery walls me plaque bana sakta hai."
    },
    {
      id: 8,
      system: "Lipids",
      question: "Ketone bodies are produced in the liver during:",
      hint: "यकृत में कीटोन बॉडी किस स्थिति में बनती हैं?",
      options: ["After a heavy carbohydrate meal", "Prolonged starvation or uncontrolled diabetes", "Immediately after exercise", "During high protein digestion"],
      correctIndex: 1,
      explanation: "Jab glucose ki kami hoti hai (starvation ya uncontrolled diabetes), liver fatty acids ko ketone bodies (acetoacetate, beta-hydroxybutyrate, acetone) me convert karta hai. Diabetes me isse ketoacidosis ho sakta hai."
    },
    {
      id: 9,
      system: "Vitamins",
      question: "Deficiency of Vitamin A causes:",
      hint: "विटामिन A की कमी से क्या होता है?",
      options: ["Rickets", "Night blindness", "Scurvy", "Beriberi"],
      correctIndex: 1,
      explanation: "Vitamin A deficiency se night blindness aur xerophthalmia hoti hai. Vitamin D deficiency se rickets, Vitamin C deficiency se scurvy aur Vitamin B1 deficiency se beriberi hota hai."
    },
    {
      id: 10,
      system: "Vitamins",
      question: "Which vitamin is essential for the synthesis of clotting factors II, VII, IX and X?",
      hint: "कौन-सा विटामिन क्लॉटिंग फैक्टर II, VII, IX और X के निर्माण के लिए आवश्यक है?",
      options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
      correctIndex: 3,
      explanation: "Vitamin K liver me clotting factors II, VII, IX aur X ke synthesis ke liye zaroori hai. Isliye newborns ko Vitamin K injection diya jaata hai aur warfarin ka effect vitamin K se reverse hota hai."
    },
    {
      id: 11,
      system: "Vitamins",
      question: "Pellagra is caused by deficiency of which vitamin?",
      hint: "पेलाग्रा किस विटामिन की कमी से होता है?",
      options: ["Vitamin B1", "Vitamin B3 (Niacin)", "Vitamin B12", "Vitamin C"],
      correctIndex: 1,
      explanation: "Niacin (Vitamin B3) deficiency se pellagra hota hai jisme 3 Ds hote hain — dermatitis, diarrhea aur dementia. Thiamine (B1) deficiency beriberi aur B12 deficiency megaloblastic anemia karti hai."
    },
    {
      id: 12,
      system: "Minerals",
      question: "Deficiency of which mineral causes goiter and cretinism?",
      hint: "किस खनिज की कमी से गॉयटर और क्रेटिनिज़्म होता है?",
      options: ["Iron", "Calcium", "Iodine", "Zinc"],
      correctIndex: 2,
      explanation: "Iodine thyroid hormones (T3, T4) ke liye zaroori hai. Iski kami se thyroid gland badhta hai (goiter) aur bachpan me cretinism (mental/physical retardation) ho sakta hai. Iodized salt isse bachata hai."
    },
    {
      id: 13,
      system: "Acid-Base",
      question: "What is the normal arterial blood pH?",
      hint: "धमनी रक्त का सामान्य pH कितना होता है?",
      options: ["7.25–7.35", "7.35–7.45", "7.45–7.55", "6.8–7.0"],
      correctIndex: 1,
      explanation: "Normal arterial pH 7.35–7.45 hota hai. <7.35 acidosis aur >7.45 alkalosis kehlata hai. Lungs CO₂ aur kidneys HCO₃⁻ regulate karke pH maintain karte hain."
    },
    {
      id: 14,
      system: "Clinical Biochemistry",
      question: "Which enzyme is most specific for myocardial infarction?",
      hint: "मायोकार्डियल इन्फार्क्शन के लिए सबसे विशिष्ट एंजाइम कौन-सा है?",
      options: ["ALT", "Amylase", "Troponin I/T", "ALP"],
      correctIndex: 2,
      explanation: "Troponin I aur T cardiac muscle damage ke liye sabse specific markers hain. ALT liver ke liye, amylase pancreas ke liye aur ALP liver/bone ke liye use hota hai."
    },
    {
      id: 15,
      system: "Clinical Biochemistry",
      question: "HbA1c reflects blood glucose control over the past:",
      hint: "HbA1c पिछले कितने समय के रक्त शर्करा नियंत्रण को दर्शाता है?",
      options: ["24 hours", "1 week", "2–3 months", "1 year"],
      correctIndex: 2,
      explanation: "HbA1c pichhle 2–3 months ka average blood glucose dikhata hai kyunki RBC ka lifespan ~120 days hota hai. HbA1c ≥6.5% diabetes ka diagnostic criterion hai."
    }
  ]
};
