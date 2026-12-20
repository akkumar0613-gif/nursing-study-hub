window.NURSING_CONTENT = window.NURSING_CONTENT || {};

window.NURSING_CONTENT.pharmacology = {
  notes: [
    {
      id: "pharm-general",
      emoji: "💊",
      title: "1. General Pharmacology (सामान्य औषधि विज्ञान)",
      subtitle: "Pharmacokinetics (ADME), Pharmacodynamics & Routes",
      keywords: "pharmacology pharmacokinetics absorption distribution metabolism excretion adme pharmacodynamics agonist antagonist receptor bioavailability half life routes",
      points: [
        "<strong>Pharmacokinetics (Body ka drug par asar):</strong> <em>ADME</em> — Absorption (drug blood me), Distribution (tissues me), Metabolism (liver me biotransformation), Excretion (kidney/bile/lungs se bahar).",
        "<strong>Pharmacodynamics (Drug ka body par asar):</strong> Drug receptor se judkar action dikhati hai. <em>Agonist</em> receptor ko activate karta hai; <em>Antagonist</em> receptor ko block karta hai.",
        "<strong>Bioavailability:</strong> Drug ka woh fraction jo systemic circulation me pahunchta hai. IV = 100%, oral <100% (first-pass metabolism liver me).",
        "<strong>Half-life (t½):</strong> Drug ki plasma concentration aadhi hone ka time. Isse dosing frequency decide hoti hai. Steady state ~4–5 half-lives me aata hai.",
        "<strong>Routes:</strong> Oral (safest, slow), Sublingual (Nitroglycerin — first pass bypass), IV (fastest, 100% bioavailability), IM, SC, Inhalation, Topical, Rectal.",
        "<strong>Adverse Drug Reactions:</strong> Side effect, toxicity, allergy, idiosyncrasy, tolerance, dependence, teratogenicity. <em>Narrow therapeutic index</em> drugs (Digoxin, Lithium, Warfarin, Aminoglycosides) ka level monitoring zaroori hai."
      ],
      highYield: "Pharmacokinetics = ADME (body drug ke saath kya karta hai). Agonist activates receptor, antagonist blocks. IV route = 100% bioavailability."
    },
    {
      id: "pharm-autonomic",
      emoji: "⚡",
      title: "2. Autonomic Nervous System Drugs (स्वायत्त तंत्रिका तंत्र)",
      subtitle: "Cholinergic, Anticholinergic, Adrenergic & Beta Blockers",
      keywords: "autonomic cholinergic anticholinergic atropine neostigmine adrenaline noradrenaline dopamine beta blocker propranolol atenolol alpha blocker",
      points: [
        "<strong>Sympathetic (Fight or Flight):</strong> Adrenaline, Noradrenaline — heart rate aur BP badhate hain, bronchodilation, pupil dilation. Receptors: alpha-1 (vasoconstriction), beta-1 (heart), beta-2 (bronchodilation, uterine relaxation).",
        "<strong>Parasympathetic (Rest and Digest):</strong> Acetylcholine — heart rate kam, salivation, pupil constriction, gut motility badhana. Receptors: muscarinic aur nicotinic.",
        "<strong>Cholinergic Drugs:</strong> <em>Direct</em> — Pilocarpine (glaucoma), Bethanechol (urinary retention). <em>Anticholinesterase</em> — Neostigmine (myasthenia gravis, postoperative ileus), Physostigmine. Side effects: SLUDGE (Salivation, Lacrimation, Urination, Diarrhea, GI upset, Emesis).",
        "<strong>Anticholinergic Drugs:</strong> Atropine (bradycardia, organophosphate poisoning, pre-anesthetic), Hyoscine (motion sickness), Ipratropium (COPD/asthma inhaler). Side effects: dry mouth, blurred vision, urinary retention, tachycardia, constipation ('blind as bat, dry as bone, mad as hatter').",
        "<strong>Adrenergic Drugs:</strong> <em>Adrenaline</em> — anaphylaxis, cardiac arrest; <em>Noradrenaline</em> — hypotension/shock; <em>Dopamine</em> — shock, low BP; <em>Dobutamine</em> — cardiogenic shock; <em>Salbutamol</em> — asthma (beta-2 agonist); <em>Phenylephrine</em> — nasal decongestant, hypotension.",
        "<strong>Adrenergic Blockers:</strong> <em>Alpha blockers</em> — Prazosin (hypertension, BPH). <em>Beta blockers</em> — Propranolol (non-selective), Atenolol/Metoprolol (beta-1 selective — hypertension, angina, MI). <em>Labetalol</em> — alpha+beta blocker (pregnancy hypertension)."
      ],
      highYield: "Adrenaline = anaphylaxis aur cardiac arrest ka drug. Atropine = anticholinergic (bradycardia, organophosphate poisoning). Salbutamol = beta-2 agonist (asthma)."
    },
    {
      id: "pharm-cvs",
      emoji: "❤️",
      title: "3. Cardiovascular Drugs (हृदय रोगों की औषधियाँ)",
      subtitle: "Antihypertensives, Antianginals, Diuretics & Digoxin",
      keywords: "antihypertensive ace inhibitor ramipril amlodipine diuretic furosemide thiazide nitroglycerin digoxin atorvastatin warfarin heparin aspirin clopidogrel",
      points: [
        "<strong>Antihypertensives:</strong> <em>ACE inhibitors</em> (-pril: Ramipril, Enalapril — dry cough, hyperkalemia; pregnancy me contraindicated), <em>ARBs</em> (-sartan: Losartan, Telmisartan), <em>Calcium channel blockers</em> (Amlodipine — ankle edema; Verapamil/Diltiazem — constipation, bradycardia), <em>Beta blockers</em> (Atenolol, Metoprolol), <em>Diuretics</em>.",
        "<strong>Diuretics:</strong> <em>Loop diuretics</em> (Furosemide — acts on ascending loop of Henle; hypokalemia, dehydration, ototoxicity with rapid IV), <em>Thiazides</em> (Hydrochlorothiazide — distal tubule; hyperglycemia, hyperuricemia), <em>Potassium-sparing</em> (Spironolactone — aldosterone antagonist; hyperkalemia, gynecomastia).",
        "<strong>Antianginals:</strong> <em>Nitroglycerin</em> sublingual — venodilation se preload kam karta hai. Har 5 min par max 3 doses; Sildenafil ke saath contraindicated. <em>Beta blockers</em> aur <em>CCBs</em> bhi use hote hain.",
        "<strong>Digoxin:</strong> Heart failure me inotropic effect, AF me ventricular rate control. <em>Narrow therapeutic index</em> — dene se pehle apical pulse 1 min check karein; <60 bpm par hold. Toxicity: nausea, yellow-green halos, arrhythmias; hypokalemia toxicity badhata hai. Antidote = Digoxin-specific antibody.",
        "<strong>Anticoagulants & Antiplatelets:</strong> <em>Heparin</em> (IV/SC, aPTT monitor, antidote Protamine sulfate), <em>Warfarin</em> (oral, PT/INR monitor, antidote Vitamin K), <em>Aspirin</em> (antiplatelet — GI upset, bleeding), <em>Clopidogrel</em> (ADP inhibitor).",
        "<strong>Statins (Atorvastatin, Rosuvastatin):</strong> Cholesterol synthesis inhibit karte hain (HMG-CoA reductase). Side effects: myopathy/rhabdomyolysis, liver enzyme elevation. Raat me lene ki salah."
      ],
      highYield: "Digoxin se pehle apical pulse check karein (<60 hold). Heparin antidote = Protamine sulfate; Warfarin antidote = Vitamin K. Nitroglycerin sublingual, max 3 doses."
    },
    {
      id: "pharm-antimicrobials",
      emoji: "🧫",
      title: "4. Antimicrobial Drugs (रोगाणुरोधी औषधियाँ)",
      subtitle: "Antibiotics, Anti-TB, Antimalarial & Antiviral Drugs",
      keywords: "antibiotic penicillin cephalosporin macrolide aminoglycoside fluoroquinolone tetracycline antitubercular ripe isoniazid rifampicin metronidazole acyclovir",
      points: [
        "<strong>Beta-Lactam Antibiotics:</strong> <em>Penicillins</em> (Amoxicillin, Benzylpenicillin — cell wall synthesis inhibit; allergy/anaphylaxis ka risk, hypersensitivity test zaroori), <em>Cephalosporins</em> (Cefazolin, Ceftriaxone — generations ke saath gram-negative coverage badhti hai), <em>Carbapenems</em> (Meropenem — broad spectrum).",
        "<strong>Other Antibiotics:</strong> <em>Macrolides</em> (Azithromycin, Erythromycin — atypical pneumonia, pertussis; GI upset), <em>Aminoglycosides</em> (Gentamicin, Amikacin — nephrotoxic aur ototoxic; blood level monitoring), <em>Tetracyclines</em> (Doxycycline — teeth/bone staining, children <8 yrs aur pregnancy me avoid), <em>Fluoroquinolones</em> (Ciprofloxacin, Levofloxacin — tendon rupture, children me avoid), <em>Sulfonamides</em> (Cotrimoxazole — PCP, UTI), <em>Metronidazole</em> (anaerobes, amoebiasis, trichomoniasis — metallic taste, alcohol se disulfiram-like reaction).",
        "<strong>Anti-Tubercular (RIPE):</strong> <em>Rifampicin</em> (orange-red urine/body fluids — normal; enzyme inducer), <em>Isoniazid</em> (peripheral neuropathy — Pyridoxine/B6 ke saath), <em>Pyrazinamide</em> (hyperuricemia, hepatotoxicity), <em>Ethambutol</em> (optic neuritis — color vision check). DOTS therapy.",
        "<strong>Antimalarials:</strong> <em>Chloroquine</em> (vivax), <em>Artemisinin-based combination therapy (ACT)</em> — falciparum, <em>Primaquine</em> (gametocyte/liver stage — G6PD deficiency me hemolysis).",
        "<strong>Antivirals & Antifungals:</strong> <em>Acyclovir</em> (herpes), <em>Oseltamivir</em> (influenza), <em>ART</em> (HIV — Zidovudine, Lamivudine, Nevirapine, Efavirenz), <em>Fluconazole</em> (Candida), <em>Amphotericin B</em> (severe fungal — nephrotoxicity).",
        "<strong>Antibiotic Stewardship:</strong> Culture & sensitivity ke basis par antibiotic chunein, full course complete karein, unnecessary antibiotics se resistance (AMR) rokhein."
      ],
      highYield: "Penicillin allergy/anaphylaxis ka risk. INH ke saath Pyridoxine dena. Rifampicin se urine orange-red. Metronidazole ke saath alcohol avoid. Aminoglycosides nephro/ototoxic."
    },
    {
      id: "pharm-cns",
      emoji: "🧠",
      title: "5. CNS Drugs (केंद्रीय तंत्रिका तंत्र की औषधियाँ)",
      subtitle: "Analgesics, Sedatives, Antiepileptics, Antipsychotics & Antidepressants",
      keywords: "analgesic morphine paracetamol nsaid sedative benzodiazepine diazepam phenytoin carbamazepine valproate antipsychotic haloperidol olanzapine antidepressant fluoxetine amitriptyline levodopa",
      points: [
        "<strong>Analgesics:</strong> <em>Opioids</em> (Morphine — severe pain; respiratory depression, constipation, dependence; antidote Naloxone), <em>NSAIDs</em> (Ibuprofen, Diclofenac — GI ulcer, renal impairment), <em>Paracetamol</em> (mild-moderate pain, antipyretic — overdose me hepatotoxicity; antidote N-acetylcysteine).",
        "<strong>Sedatives & Hypnotics:</strong> <em>Benzodiazepines</em> (Diazepam, Lorazepam, Midazolam — anxiety, seizure, sedation; respiratory depression with alcohol/opioids; antidote Flumazenil). Barbiturates ab kam use hote hain.",
        "<strong>Antiepileptics:</strong> <em>Phenytoin</em> (gum hyperplasia, ataxia, nystagmus; IV me slow infusion, NS ke saath — dextrose me precipitate), <em>Carbamazepine</em> (trigeminal neuralgia, hyponatremia), <em>Valproate</em> (broad spectrum, hepatotoxicity, teratogenic — neural tube defects), <em>Levetiracetam</em>, <em>Ethosuximide</em> (absence seizure).",
        "<strong>Antipsychotics:</strong> <em>Typical</em> (Haloperidol, Chlorpromazine — extrapyramidal symptoms, tardive dyskinesia, neuroleptic malignant syndrome), <em>Atypical</em> (Olanzapine, Risperidone, Clozapine — weight gain, metabolic syndrome; Clozapine me agranulocytosis monitoring).",
        "<strong>Antidepressants & Mood Stabilizers:</strong> <em>SSRIs</em> (Fluoxetine, Sertraline — nausea, sexual dysfunction, serotonin syndrome), <em>TCAs</em> (Amitriptyline — anticholinergic, cardiotoxic overdose), <em>MAOIs</em> (tyramine/cheese reaction). <em>Lithium</em> — mood stabilizer; narrow therapeutic index, level monitoring, toxicity (tremor, ataxia), sodium/fluid balance maintain karein.",
        "<strong>Anti-Parkinsonism:</strong> <em>Levodopa + Carbidopa</em> (dopamine precursor), <em>Amantadine</em>, <em>Trihexyphenidyl</em> (anticholinergic). Levodopa ko protein-rich meal ke saath na dein (absorption kam hoti hai)."
      ],
      highYield: "Morphine overdose antidote = Naloxone. Paracetamol overdose antidote = N-acetylcysteine. Phenytoin IV slow in NS. Lithium ka level monitor karein."
    },
    {
      id: "pharm-endocrine",
      emoji: "🩸",
      title: "6. Endocrine & Metabolic Drugs (अंतःस्रावी औषधियाँ)",
      subtitle: "Insulin, Oral Hypoglycemics, Thyroid & Corticosteroids",
      keywords: "insulin oral hypoglycemic metformin glibenclamide levothyroxine carbimazole corticosteroid prednisolone insulin types hypoglycemia",
      points: [
        "<strong>Insulin Types:</strong> <em>Rapid-acting</em> (Lispro, Aspart, Glulisine — 10–15 min onset), <em>Short-acting</em> (Regular — 30 min, IV use), <em>Intermediate</em> (NPH — 1–2 hrs, cloudy), <em>Long-acting</em> (Glargine, Detemir, Degludec — basal). SC injection, site rotation.",
        "<strong>Insulin Nursing Care:</strong> Correct type, dose aur timing; SC site rotate karein (lipodystrophy se bachne ke liye); hypoglycemia ke signs (sweating, tremor, confusion) aur 15-15 rule; insulin ko fridge me store karein (freeze na karein).",
        "<strong>Oral Hypoglycemics:</strong> <em>Metformin</em> (biguanide — first-line Type 2; GI upset, lactic acidosis in renal impairment; contrast ke baad hold), <em>Sulfonylureas</em> (Glibenclamide, Glimepiride — hypoglycemia risk), <em>DPP-4 inhibitors</em> (Sitagliptin), <em>SGLT-2 inhibitors</em> (Empagliflozin — UTI, genital infection), <em>Pioglitazone</em> (weight gain, edema).",
        "<strong>Thyroid Drugs:</strong> <em>Levothyroxine</em> — hypothyroidism; khali pet subah lein, calcium/iron ke saath gap rakhein. <em>Carbimazole/Methimazole, PTU</em> — hyperthyroidism; agranulocytosis ka risk (sore throat par CBC).",
        "<strong>Corticosteroids:</strong> Prednisolone, Dexamethasone, Hydrocortisone — anti-inflammatory, immunosuppressive. Side effects: hyperglycemia, hypertension, osteoporosis, weight gain, infection risk, Cushingoid features. Long-term me abruptly stop na karein (adrenal crisis); tapering zaroori.",
        "<strong>Other Hormones:</strong> <em>Oxytocin</em> — labor induction, postpartum hemorrhage; <em>Misoprostol</em> — PPH, induction; <em>Terbutaline</em> — tocolytic; <em>Calcium & Vitamin D</em> — bone health."
      ],
      highYield: "Metformin = Type 2 diabetes first-line (lactic acidosis risk). Levothyroxine khali pet subah. Steroids abruptly band nahi karte — tapering zaroori."
    },
    {
      id: "pharm-gi-resp",
      emoji: "🫁",
      title: "7. GI, Respiratory & Anti-Allergic Drugs (पाचन और श्वसन औषधियाँ)",
      subtitle: "Antacids, PPI, Antiemetics, Bronchodilators & Antihistamines",
      keywords: "antacid ppi omeprazole ranitidine antiemetic ondansetron metoclopramide laxative enema salbutamol ipratropium aminophylline antihistamine cetirizine montelukast",
      points: [
        "<strong>Acid-Suppressing Drugs:</strong> <em>Antacids</em> (Aluminium/Magnesium hydroxide — neutralize acid; aluminium constipation, magnesium diarrhea), <em>H2 blockers</em> (Ranitidine, Famotidine — acid secretion kam), <em>PPIs</em> (Omeprazole, Pantoprazole — gastric proton pump inhibit; long-term me B12/calcium/magnesium deficiency, fracture risk).",
        "<strong>Antiemetics:</strong> <em>Ondansetron</em> (5-HT3 antagonist — chemotherapy/post-op vomiting; constipation, QT prolongation), <em>Metoclopramide</em> (prokinetic — gastroparesis; extrapyramidal symptoms), <em>Domperidone</em>, <em>Promethazine</em> (motion sickness).",
        "<strong>Laxatives & Antidiarrheals:</strong> <em>Bulk-forming</em> (Isabgol — fiber), <em>Stimulant</em> (Bisacodyl — long-term use se dependence), <em>Osmotic</em> (Lactulose — hepatic encephalopathy me ammonia kam karta hai), <em>Stool softener</em> (Docusate). <em>ORS + Zinc</em> diarrhea ke liye; Loperamide severe diarrhea me avoid.",
        "<strong>Respiratory Drugs:</strong> <em>SABA</em> (Salbutamol — rescue inhaler, tremor/tachycardia), <em>LABA</em> (Salmeterol/Formoterol — maintenance), <em>Inhaled corticosteroids</em> (Budesonide — maintenance; rinse mouth after use to prevent oral thrush), <em>Anticholinergic inhaler</em> (Ipratropium — COPD), <em>Methylxanthines</em> (Aminophylline/Theophylline — narrow therapeutic index, monitor levels), <em>Leukotriene antagonist</em> (Montelukast — prophylaxis).",
        "<strong>Antihistamines:</strong> <em>First generation</em> (Chlorpheniramine, Promethazine, Diphenhydramine — sedation, anticholinergic), <em>Second generation</em> (Cetirizine, Loratadine — non-sedating, allergy/rhinitis ke liye). <em>Adrenaline</em> anaphylaxis me first-line.",
        "<strong>Inhaler Technique:</strong> Shake karein, exhale karein, actuation ke saath slow deep inhale, 10 sec breath hold, spacer use karein; steroid ke baad mouth rinse."
      ],
      highYield: "Salbutamol = rescue bronchodilator; Budesonide = controller inhaler (mouth rinse after use). Ondansetron = chemotherapy-induced vomiting. Lactulose = hepatic encephalopathy."
    },
    {
      id: "pharm-emergency",
      emoji: "🚨",
      title: "8. Emergency & Miscellaneous Drugs (आपातकालीन औषधियाँ)",
      subtitle: "Emergency Drugs, Vaccines, Immunoglobulins & Antidotes",
      keywords: "emergency drugs adrenaline atropine dopamine dobutamine noradrenaline sodium bicarbonate calcium gluconate naloxone flumazenil antidote vaccines immunoglobulin",
      points: [
        "<strong>Emergency Drugs (Crash Cart):</strong> <em>Adrenaline</em> (cardiac arrest, anaphylaxis), <em>Atropine</em> (symptomatic bradycardia), <em>Dopamine/Dobutamine/Noradrenaline</em> (shock, hypotension), <em>Sodium Bicarbonate</em> (severe metabolic acidosis), <em>Calcium Gluconate</em> (hyperkalemia, calcium channel blocker overdose), <em>Amiodarone/Lidocaine</em> (ventricular arrhythmias), <em>Magnesium Sulfate</em> (torsades de pointes, eclampsia).",
        "<strong>Antidotes:</strong> Opioid → Naloxone; Benzodiazepine → Flumazenil; Paracetamol → N-acetylcysteine; Heparin → Protamine sulfate; Warfarin → Vitamin K; Digoxin → Digoxin-specific antibody; Organophosphate → Atropine + Pralidoxime; Iron → Desferrioxamine; Cyanide → Sodium nitrite + Sodium thiosulfate.",
        "<strong>Vaccines:</strong> Live attenuated (BCG, OPV, MMR, Varicella — immunocompromised/pregnancy me contraindicated), Inactivated/killed (IPV, Hepatitis A, Rabies, Pertussis), Toxoids (Tetanus, Diphtheria), Subunit/Conjugate (Hep B, Hib, PCV, HPV), mRNA (COVID-19). Cold chain 2–8°C maintain karein (OPV/MMR freeze allowed).",
        "<strong>Immunoglobulins:</strong> TIG (tetanus), RIG (rabies), Anti-D (Rh negative pregnancy), Hepatitis B immunoglobulin — passive immunity dete hain.",
        "<strong>IV Fluids:</strong> <em>0.9% Normal Saline</em> (isotonic — resuscitation), <em>Ringer Lactate</em> (isotonic — burns, dehydration), <em>Dextrose 5%</em> (hypoglycemia, energy), <em>0.45% Saline</em> (hypotonic), <em>Dextrose Normal Saline</em>, <em>Colloids</em> (albumin, plasma expanders).",
        "<strong>High-Alert Medications:</strong> Insulin, Heparin, KCl, concentrated electrolytes, chemotherapy, opioids — double-check aur independent verification zaroori."
      ],
      highYield: "Adrenaline = cardiac arrest + anaphylaxis. Organophosphate poisoning = Atropine + Pralidoxime. Warfarin antidote = Vitamin K; Heparin antidote = Protamine sulfate."
    },
    {
      id: "pharm-nursing-legal",
      emoji: "📋",
      title: "9. Medication Safety, Calculations & Legal Aspects (दवा सुरक्षा और कानून)",
      subtitle: "10 Rights, Calculations, Prescription & Drug Laws",
      keywords: "medication safety 10 rights dosage calculation iv drip rate prescription legal narcotic drug act schedule h prescription audit error reporting",
      points: [
        "<strong>10 Rights of Medication:</strong> Right patient, right drug, right dose, right route, right time, right documentation, right reason, right response, right to refuse, right education.",
        "<strong>Dosage Calculations:</strong> Dose = (Desired/Have) × Quantity. IV drip rate = (Volume × drop factor) / time (min). Examples: 1 g = 1000 mg; 1 mg = 1000 mcg; 1 tsp = 5 mL; 1 tbsp = 15 mL; 1 kg = 2.2 lb.",
        "<strong>Prescription Parts:</strong> Patient name/age/weight, date, superscription (Rx), inscription (drug name/dose), subscription (dispensing directions), signa (directions for use), prescriber signature aur registration number.",
        "<strong>Legal Aspects:</strong> <em>Drugs and Cosmetics Act 1940</em> — drug quality, sale aur import regulate karta hai. <em>NDPS Act 1985</em> — narcotics aur psychotropic substances. Schedule H drugs sirf prescription par; narcotic register maintain karna zaroori.",
        "<strong>Medication Error Reporting:</strong> Wrong patient, wrong drug, wrong dose, wrong route, wrong time, omission, unauthorized drug. Error hone par turant patient safety ensure karein, doctor ko inform karein aur incident report bhar dein — blame nahi, system improvement focus.",
        "<strong>Patient Education:</strong> Medicine ka naam, purpose, dose, timing, side effects, interactions aur storage samjhana; discharge par medication reconciliation aur follow-up."
      ],
      highYield: "10 Rights me right patient, drug, dose, route, time sabse core hain. Drugs and Cosmetics Act 1940 drug regulation ka main law hai; NDPS Act narcotics ke liye."
    }
  ],
  mcqs: [
    {
      id: 1,
      system: "General Pharmacology",
      question: "Which of the following is NOT part of pharmacokinetics (ADME)?",
      hint: "निम्नलिखित में से कौन फार्माकोकाइनेटिक्स (ADME) का भाग नहीं है?",
      options: ["Absorption", "Distribution", "Receptor activation", "Excretion"],
      correctIndex: 2,
      explanation: "Pharmacokinetics me ADME aata hai — Absorption, Distribution, Metabolism, Excretion. Receptor activation pharmacodynamics ka hissa hai (drug body par kya karta hai)."
    },
    {
      id: 2,
      system: "General Pharmacology",
      question: "A drug that binds to a receptor and activates it is called:",
      hint: "वह दवा जो रिसेप्टर से जुड़कर उसे सक्रिय करती है, क्या कहलाती है?",
      options: ["Antagonist", "Agonist", "Inhibitor", "Placebo"],
      correctIndex: 1,
      explanation: "Agonist receptor se judkar usko activate karta hai aur response paida karta hai. Antagonist receptor ko block karta hai bina activate kiye. Placebo bina active drug wala treatment hota hai."
    },
    {
      id: 3,
      system: "Autonomic Drugs",
      question: "Which drug is the first-line treatment for anaphylaxis?",
      hint: "एनाफिलैक्सिस का पहली पसंद उपचार कौन-सी दवा है?",
      options: ["Atropine", "Adrenaline (Epinephrine)", "Salbutamol", "Hydrocortisone"],
      correctIndex: 1,
      explanation: "Adrenaline IM (thigh) anaphylaxis ki first-line drug hai. Ye bronchodilation karti hai, BP badhati hai aur mast cell mediators ko rok ti hai. Antihistamine aur steroid baad me use hote hain."
    },
    {
      id: 4,
      system: "Autonomic Drugs",
      question: "Atropine is classified as:",
      hint: "एट्रोपिन किस श्रेणी की दवा है?",
      options: ["Cholinergic agonist", "Anticholinergic", "Beta blocker", "ACE inhibitor"],
      correctIndex: 1,
      explanation: "Atropine ek anticholinergic (antimuscarinic) drug hai jo symptomatic bradycardia, organophosphate poisoning aur pre-anesthetic medication me use hoti hai. Side effects me dry mouth, blurred vision aur urinary retention hote hain."
    },
    {
      id: 5,
      system: "Cardiovascular Drugs",
      question: "Before administering Digoxin, the nurse should check:",
      hint: "डिगॉक्सिन देने से पहले नर्स को क्या जाँचना चाहिए?",
      options: ["Respiratory rate for 1 minute", "Apical pulse for 1 full minute", "Blood glucose", "Urine output only"],
      correctIndex: 1,
      explanation: "Digoxin dene se pehle apical pulse 1 full minute check karna chahiye. Agar adult me pulse <60/min ho to drug hold karein aur doctor ko report karein. Digoxin toxicity me nausea aur visual halos hote hain."
    },
    {
      id: 6,
      system: "Cardiovascular Drugs",
      question: "What is the antidote for heparin overdose?",
      hint: "हेपरिन ओवरडोज़ का मारक (Antidote) क्या है?",
      options: ["Vitamin K", "Protamine sulfate", "Naloxone", "Flumazenil"],
      correctIndex: 1,
      explanation: "Heparin ke overdose ka antidote Protamine sulfate hai. Warfarin ka antidote Vitamin K hai. Naloxone opioid overdose ke liye aur Flumazenil benzodiazepine overdose ke liye use hota hai."
    },
    {
      id: 7,
      system: "Cardiovascular Drugs",
      question: "Nitroglycerin is administered by which route for acute angina?",
      hint: "तीव्र एंजाइना के लिए नाइट्रोग्लिसरीन किस मार्ग से दी जाती है?",
      options: ["Oral", "Sublingual", "Intramuscular", "Rectal"],
      correctIndex: 1,
      explanation: "Acute angina me Nitroglycerin sublingual (jeebh ke neeche) di jaati hai kyunki ye first-pass metabolism bypass karke jaldi blood me pahunchti hai. Har 5 min par max 3 doses di ja sakti hain."
    },
    {
      id: 8,
      system: "Antimicrobials",
      question: "Which drug should be given with Isoniazid to prevent peripheral neuropathy?",
      hint: "आइसोनियाज़िड के साथ परिधीय न्यूरोपैथी रोकने के लिए कौन-सी दवा दी जाती है?",
      options: ["Vitamin C", "Pyridoxine (Vitamin B6)", "Vitamin K", "Folic acid"],
      correctIndex: 1,
      explanation: "Isoniazid (INH) Vitamin B6 (Pyridoxine) ki kami kar sakta hai jisse peripheral neuropathy hoti hai. Isliye TB treatment me Pyridoxine saath me di jaati hai. Rifampicin se urine orange-red hota hai."
    },
    {
      id: 9,
      system: "Antimicrobials",
      question: "Metronidazole should be avoided with which substance due to disulfiram-like reaction?",
      hint: "डिसल्फिराम जैसी प्रतिक्रिया के कारण मेट्रोनिडाज़ोल के साथ किस चीज़ से बचना चाहिए?",
      options: ["Milk", "Alcohol", "Vitamin C", "Water"],
      correctIndex: 1,
      explanation: "Metronidazole ke saath alcohol lene par disulfiram-like reaction ho sakti hai — facial flushing, nausea, vomiting, tachycardia aur hypotension. Isliye treatment ke dauraan aur baad me kuch din alcohol avoid karna chahiye."
    },
    {
      id: 10,
      system: "CNS Drugs",
      question: "Which drug is the antidote for morphine overdose?",
      hint: "मॉर्फिन ओवरडोज़ का मारक कौन-सी दवा है?",
      options: ["Naloxone", "Flumazenil", "Atropine", "Vitamin K"],
      correctIndex: 0,
      explanation: "Naloxone opioid receptor antagonist hai jo morphine overdose se hone wali respiratory depression aur sedation ko reverse karta hai. Flumazenil benzodiazepine overdose ke liye use hota hai."
    },
    {
      id: 11,
      system: "CNS Drugs",
      question: "Which antiepileptic drug commonly causes gum hyperplasia?",
      hint: "कौन-सी मिर्गी की दवा आमतौर पर मसूड़ों की वृद्धि (Gum Hyperplasia) करती है?",
      options: ["Valproate", "Phenytoin", "Carbamazepine", "Levetiracetam"],
      correctIndex: 1,
      explanation: "Phenytoin long-term use se gum hyperplasia (gingival overgrowth), ataxia aur nystagmus ho sakte hain. Isliye oral hygiene aur regular dental check-up zaroori hai. Phenytoin IV ko NS me slow dena chahiye."
    },
    {
      id: 12,
      system: "CNS Drugs",
      question: "Which mood stabilizer requires regular blood level monitoring due to its narrow therapeutic index?",
      hint: "किस मूड स्टेबलाइज़र की संकीर्ण चिकित्सीय सीमा के कारण नियमित रक्त स्तर निगरानी आवश्यक है?",
      options: ["Fluoxetine", "Lithium", "Haloperidol", "Diazepam"],
      correctIndex: 1,
      explanation: "Lithium ka therapeutic index narrow hota hai, isliye blood lithium levels (0.6–1.2 mEq/L) regular monitor karte hain. Toxicity me tremor, ataxia, confusion aur seizures ho sakte hain. Sodium aur fluid balance maintain karna zaroori hai."
    },
    {
      id: 13,
      system: "Endocrine Drugs",
      question: "Which oral antidiabetic drug is the first-line treatment for Type 2 diabetes?",
      hint: "टाइप 2 डायबिटीज़ का पहली पसंद ओरल एंटीडायबिटिक कौन-सी दवा है?",
      options: ["Metformin", "Glibenclamide", "Pioglitazone", "Insulin"],
      correctIndex: 0,
      explanation: "Metformin biguanide hai aur Type 2 diabetes ki first-line therapy maani jaati hai. Isse hepatic glucose production kam hota hai aur insulin sensitivity badhti hai. Renal impairment me lactic acidosis ka risk hota hai."
    },
    {
      id: 14,
      system: "Endocrine Drugs",
      question: "Levothyroxine should be taken:",
      hint: "लेवोथायरॉक्सिन कैसे लेनी चाहिए?",
      options: ["With meals at night", "Empty stomach in the morning", "With calcium supplements", "With coffee"],
      correctIndex: 1,
      explanation: "Levothyroxine subah khali pet li jaati hai aur khane se 30–60 min pehle. Calcium, iron aur antacids ke saath gap rakhna chahiye kyunki ye absorption kam karte hain."
    },
    {
      id: 15,
      system: "Endocrine Drugs",
      question: "Long-term corticosteroid therapy should not be stopped abruptly because of the risk of:",
      hint: "दीर्घकालिक कॉर्टिकोस्टेरॉइड थेरेपी अचानक बंद नहीं करनी चाहिए क्योंकि किसका खतरा होता है?",
      options: ["Adrenal crisis", "Hyperthyroidism", "Hypoglycemia only", "Gout"],
      correctIndex: 0,
      explanation: "Long-term steroids se adrenal gland ki apni cortisol production dab jaati hai. Abrupt stop karne par adrenal crisis (severe hypotension, shock) ho sakta hai, isliye steroids ko gradually taper karna zaroori hai."
    },
    {
      id: 16,
      system: "GI & Respiratory",
      question: "Which drug is a rescue bronchodilator used in acute asthma?",
      hint: "तीव्र अस्थमा में रेस्क्यू ब्रोंकोडाइलेटर के रूप में कौन-सी दवा उपयोग होती है?",
      options: ["Budesonide inhaler", "Salbutamol inhaler", "Montelukast", "Ipratropium only"],
      correctIndex: 1,
      explanation: "Salbutamol ek short-acting beta-2 agonist (SABA) hai jo acute asthma attack me bronchodilation ke liye use hota hai. Budesonide inhaled corticosteroid controller hai, montelukast prophylaxis ke liye hai."
    },
    {
      id: 17,
      system: "GI & Respiratory",
      question: "Lactulose is used in hepatic encephalopathy because it:",
      hint: "हेपेटिक एन्सेफैलोपैथी में लैक्टुलोज़ का उपयोग क्यों होता है?",
      options: ["Increases ammonia absorption", "Decreases ammonia absorption by acidifying colon", "Increases protein intake", "Causes constipation"],
      correctIndex: 1,
      explanation: "Lactulose colon me acidification karta hai jisse ammonia NH4+ me convert hokar stool ke through bahar nikal jaata hai aur blood ammonia level kam hota hai. Isse hepatic encephalopathy improve hoti hai."
    },
    {
      id: 18,
      system: "Emergency Drugs",
      question: "Which is the antidote for organophosphate poisoning?",
      hint: "ऑर्गेनोफॉस्फेट विषाक्तता का मारक क्या है?",
      options: ["Atropine + Pralidoxime", "Naloxone", "Vitamin K", "Desferrioxamine"],
      correctIndex: 0,
      explanation: "Organophosphate poisoning me Atropine (muscarinic effects block karta hai) aur Pralidoxime (cholinesterase reactivate karta hai) diye jaate hain. Desferrioxamine iron overdose ke liye hai."
    },
    {
      id: 19,
      system: "Medication Safety",
      question: "Which of the following is one of the 10 rights of medication administration?",
      hint: "निम्नलिखित में से कौन दवा प्रशासन के 10 अधिकारों में से एक है?",
      options: ["Right diagnosis", "Right route", "Right hospital", "Right brand"],
      correctIndex: 1,
      explanation: "10 rights me right patient, right drug, right dose, right route, right time, right documentation, right reason, right response, right to refuse aur right education shamil hain. Right diagnosis aur right brand inme nahi hain."
    },
    {
      id: 20,
      system: "Legal Aspects",
      question: "Which law primarily regulates the quality, sale and import of drugs in India?",
      hint: "भारत में दवाओं की गुणवत्ता, बिक्री और आयात को मुख्य रूप से कौन-सा कानून नियंत्रित करता है?",
      options: ["Drugs and Cosmetics Act, 1940", "NDPS Act, 1985", "Mental Healthcare Act, 2017", "Consumer Protection Act"],
      correctIndex: 0,
      explanation: "Drugs and Cosmetics Act, 1940 drugs aur cosmetics ke quality, sale, import aur distribution ko regulate karta hai. NDPS Act, 1985 narcotic drugs aur psychotropic substances ke liye hai."
    }
  ]
};
