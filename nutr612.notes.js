/* =====================================================================
   NUTR-612 Research Methodology — Study Notes
   Faithful study summaries of the course lectures, organised by module.
   Rendered by notes.html. Each module: { id, title, sections[], takeaways[] }
   `id` matches the quiz topic anchor so "Review this topic" links land here.
   `alias` = extra anchors (e.g. exam-question topic labels) that map here.
   ===================================================================== */
var NOTES = [

{ id:"foundations-of-nutrition-research", title:"1 · Foundations of Nutrition Research",
  sections:[
    { h:"What nutrition research is", points:[
      "The systematic scientific investigation of dietary patterns, nutrient metabolism, and the impact of food and nutrition on health outcomes.",
      "It spans basic, applied, clinical, public-health, and policy-oriented research.",
      "It informs evidence-based practice and helps address obesity, diabetes, cardiovascular disease, and more." ]},
    { h:"Why it matters / why it is complex", points:[
      "Nutrition is complex because food interacts with metabolism, genes, environment, and lifestyle.",
      "People differ in their response to the same diet — interindividual variability.",
      "Without research, dietary advice would rest on opinion or tradition, not evidence." ]},
    { h:"Types of questions it answers", points:[
      "Which nutrients/dietary patterns reduce disease risk?",
      "How do different populations respond to certain diets?",
      "What are the biological mechanisms linking diet to disease?",
      "How effective is a nutritional intervention?" ]},
    { h:"Implications", points:[
      "Clinical practice: tailored interventions (e.g. low-FODMAP diet in IBS); personalised nutrition.",
      "Public health: national dietary guidelines, school meals, food-labelling and fortification.",
      "Policy & legislation: sugar taxes, trans-fat regulation, mandatory calorie labelling.",
      "Innovation: functional foods, nutraceuticals, digital nutrition tools, sustainable food systems." ]}
  ],
  takeaways:[
    "Nutrition research = systematic study of diet, nutrient metabolism, and health outcomes.",
    "Its purpose is to make practice, public health, and policy evidence-based.",
    "Interindividual variability is a core reason the science is complex." ]},

{ id:"steps-for-conducting-research", title:"2 · Steps for Conducting Research",
  sections:[
    { h:"The research process", points:[
      "Research is systematic, cyclical, and goal-oriented.",
      "It looks linear but is iterative — researchers revisit and revise earlier steps." ]},
    { h:"The 8 general phases (in order)", points:[
      "1. Identify a research problem — define the knowledge gap or health issue.",
      "2. Conduct a literature review — explore what is known and where gaps exist.",
      "3. Specify purpose and objectives — frame research questions or hypotheses.",
      "4. Select a research design — observational, experimental, qualitative, etc.",
      "5. Define population and sampling — participants, sampling method, sample size.",
      "6. Choose data collection tools — surveys, interviews, dietary assessment methods.",
      "7. Conduct analysis and interpret — analyse data and draw conclusions.",
      "8. Disseminate findings — publish, present, or share with stakeholders." ]},
    { h:"Aligning methodology with objectives", points:[
      "The approach must match the question. Effect of an intervention → RCT. Exploring eating behaviours → qualitative interviews. Mixed-methods can combine both.",
      "Theory guides question formulation, variable selection, and interpretation of results." ]}
  ],
  takeaways:[
    "Memorise the order: problem → literature → objectives → design → sampling → tools → analysis → dissemination.",
    "Identifying the problem = defining the knowledge gap. Specifying objectives = framing questions/hypotheses.",
    "The process is iterative, not strictly one-way." ]},

{ id:"literature-review", title:"3 · Planning & Writing a Literature Review",
  sections:[
    { h:"Purpose", points:[
      "Justifies the study by showing what is known and where the gaps are; refines the question; prevents duplication; guides design and methods." ]},
    { h:"Types of review", points:[
      "Narrative — descriptive summary; background/context.",
      "Systematic — structured, reproducible review of a focused question; for guidelines/policy.",
      "Scoping — maps concepts and gaps in a broad area.",
      "Rapid — streamlined systematic review when time is limited.",
      "Meta-analysis — quantitative synthesis of results across studies (effect sizes, consistency)." ]},
    { h:"The 6 steps", points:[
      "1. Define the scope (e.g. PICO for intervention questions; inclusion/exclusion criteria).",
      "2. Search the literature (PubMed, Scopus, Web of Science, Google Scholar; Boolean AND/OR/NOT; filters).",
      "3. Screen and evaluate sources (title/abstract → full text; assess quality and bias).",
      "4. Extract and organise (literature matrix: author, year, design, findings, limitations).",
      "5. Synthesize findings (compare, identify gaps, state your contribution).",
      "6. Write the review (Introduction → Body → Conclusion; critical, not just summary)." ]}
  ],
  takeaways:[
    "PICO frames intervention-question scope; AND/OR/NOT are the Boolean operators.",
    "A meta-analysis is the quantitative synthesis type.",
    "Write critically (compare/evaluate/identify gaps), not as a list of summaries." ]},

{ id:"research-ethics", title:"4 · Research Ethics",
  sections:[
    { h:"The four core duties", points:[
      "Autonomy — each person makes a free, informed choice (basis of informed consent; right to withdraw).",
      "Beneficence — aim to do good / maximise benefit.",
      "Non-maleficence — avoid harm ('do no harm'; monitor adverse events).",
      "Justice — fair selection, fair treatment, fair sharing of benefits and burdens." ]},
    { h:"Consent is a process, not a signature", points:[
      "Plain-language information sheet (≈ Year 8–9 reading level); two-way discussion; teach-back ('in your words, what will happen?').",
      "Cooling-off period before enrolment; document who took consent, date/time, version; re-consent if the protocol changes.",
      "Use professional interpreters (not family); adapt materials for low literacy/vision/hearing.",
      "Special populations: children give assent + parental/guardian consent; limited capacity needs a consultee/legal representative." ]},
    { h:"Approval & frameworks", points:[
      "Independent review by a Research Ethics Committee (REC) / Institutional Review Board (IRB).",
      "Key documents: protocol, informed consent form, participant information sheet, data management plan.",
      "International frameworks: Declaration of Helsinki, Belmont Report, CIOMS Guidelines, national codes (e.g. Saudi Bioethics Law / NCBE)." ]},
    { h:"Common dilemmas & terms", points:[
      "Disclosing incidental findings (e.g. undiagnosed hypertension); adherence to dietary protocols; under-/mis-reporting of intake.",
      "Incentive = benefit for participating. Undue inducement = an offer so large it clouds free choice.",
      "Animal research follows the 3Rs (see Animal Models)." ]}
  ],
  takeaways:[
    "Autonomy = free informed choice; Justice = fairness in selection/treatment/benefits.",
    "Consent is an ongoing process; minors give assent plus guardian consent.",
    "CONSORT/STROBE are reporting guidelines, NOT ethics frameworks." ]},

{ id:"research-paradigms", title:"5 · Research Paradigms (Quantitative, Qualitative, Mixed)",
  sections:[
    { h:"Three paradigms", points:[
      "Positivism — reality is objective and measurable; knowledge via observation/measurement; quantitative methods (RCTs, surveys).",
      "Interpretivism — reality is subjective and socially constructed; knowledge co-created with participants; qualitative methods (interviews, focus groups).",
      "Pragmatism — reality is complex/contextual; truth is what works to answer the question; mixed-methods." ]},
    { h:"Quantitative research", points:[
      "Numerical data to test hypotheses, find relationships, assess interventions. Designs: cross-sectional, case-control, cohort, RCT.",
      "Strengths: generalisable (when well-designed), reproducible, objective; good for prevalence, effect sizes, causal inference.",
      "Limitations: may overlook context/beliefs; not ideal for 'how/why' questions." ]},
    { h:"Qualitative research", points:[
      "Explores meaning, experience, and context with non-numerical data. Methods: interviews, focus groups, ethnographic observation. Analysis: thematic analysis.",
      "Applications: barriers to healthy eating, cultural food practices, patient experiences, attitudes to supplementation.",
      "Strengths: depth, gives voice, generates hypotheses. Limitations: limited generalisability, subjective interpretation, needs reflexivity." ]},
    { h:"Mixed-methods", points:[
      "Combines both. Designs: Sequential (one informs the next), Concurrent (both at once), Embedded (one inside a larger study).",
      "Strengths: span + depth, credibility. Challenges: time-consuming, needs dual expertise." ]}
  ],
  takeaways:[
    "Positivism→quantitative; Interpretivism→qualitative; Pragmatism→mixed-methods.",
    "Thematic analysis is the qualitative analysis method.",
    "Method must align with the research question, not convenience." ]},

{ id:"animal-models", title:"6 · Animal Models in Nutrition Research",
  sections:[
    { h:"Why use them", points:[
      "Understand nutrient metabolism/absorption; explore disease mechanisms; test dietary patterns/nutrients; assess safety of novel foods; run controlled experiments not feasible in humans.",
      "Especially useful for early-stage mechanistic research, dose-response testing, and generating hypotheses for human trials." ]},
    { h:"Common models", points:[
      "Rodents (mice/rats) — most widely used; genetic modification; cheap; fast breeding.",
      "Pigs — human-like digestive physiology; gut microbiome and absorption studies.",
      "Primates — closest to humans; rare and expensive; specialised cases.",
      "Zebrafish — metabolic and developmental nutrition.",
      "Drosophila (fruit flies) — genetic and metabolic pathway studies." ]},
    { h:"Ethics & limits", points:[
      "Follow the 3Rs: Replacement (use alternatives), Reduction (fewer animals), Refinement (reduce suffering). Approval from Animal Ethics Committees.",
      "Limitations: species differences, dosing translation, ethical concerns, cost/complexity — not all animal data generalise to humans." ]}
  ],
  takeaways:[
    "3Rs = Replacement, Reduction, Refinement.",
    "Pigs ≈ human digestion; rodents are the workhorse model.",
    "Animal findings must be translated to humans with caution." ]},

{ id:"study-designs", title:"7 · Study Designs", alias:["choosing-the-right-design"],
  sections:[
    { h:"Why design matters", points:[
      "Determines strength of evidence; influences feasibility, cost, time; affects validity and reliability; shapes translation into policy/practice." ]},
    { h:"Observational vs experimental", points:[
      "Observational — no intervention; researcher only observes (cross-sectional, case-control, cohort). Limited causal inference; lower ethical constraints.",
      "Experimental — researcher assigns the exposure (RCT). Strong causal inference; higher ethical constraints." ]},
    { h:"Observational designs", points:[
      "Case report/series — describes one or a few cases; useful for new/rare conditions.",
      "Cross-sectional — snapshot; measures exposure & outcome at once; prevalence; quick & cheap; cannot infer causality (temporal ambiguity).",
      "Case-control — starts with outcome, looks back at exposure; efficient for rare diseases; prone to recall bias.",
      "Cohort — starts with exposure, follows forward for outcomes; establishes temporality; time-consuming, costly, loss to follow-up." ]},
    { h:"Experimental designs", points:[
      "RCT — random allocation to intervention vs control; gold standard for causality; expensive, ethical limits, may not generalise.",
      "Quasi-experimental — no randomisation; groups may differ at baseline.",
      "Community trial — intervention delivered to whole communities; real-world but hard to control confounding." ]},
    { h:"Choosing", points:[
      "Prevalence question → cross-sectional. Causal/risk question → cohort or RCT. Rare outcome → case-control." ]}
  ],
  takeaways:[
    "Experimental = researcher controls the exposure; observational = only observes.",
    "Cross-sectional = prevalence/snapshot; case-control = look back; cohort = follow forward; RCT = gold standard for causality.",
    "Cross-sectional cannot establish temporality." ]},

{ id:"epidemiological-measures", title:"8 · Epidemiological Measures",
  sections:[
    { h:"Measures of disease frequency", points:[
      "Prevalence = existing cases ÷ total population × 100, at a point (point prevalence) or over a period (period prevalence).",
      "Incidence = NEW cases over a period. Cumulative incidence (proportion) = new cases ÷ population at risk. Incidence rate = new cases ÷ person-time.",
      "Attack rate = ill ÷ exposed (outbreak settings). Mortality rate = deaths ÷ population over time." ]},
    { h:"Worked examples", points:[
      "Point prevalence: 280 deficient of 1,000 tested = 28%.",
      "Cumulative incidence: 3 new nausea cases in 20 started = 15% over 4 weeks.",
      "Attack rate (shawarma): 56 ill of 80 who ate = 70%." ]},
    { h:"Measures of association", points:[
      "Relative Risk (RR) — risk in exposed ÷ risk in unexposed; cohort/RCT. RR=1 no association, >1 increases risk, <1 protective.",
      "Risk Difference (RD) — absolute difference in risk (exposed − unexposed); cohort/RCT.",
      "Odds Ratio (OR) — odds of exposure in cases vs controls; standard for case-control & cross-sectional.",
      "Hazard Ratio (HR) — relative rate of events over time (survival/time-to-event; Cox regression)." ]},
    { h:"Choosing the measure", points:[
      "Cohort/RCT → RR, RD, HR. Case-control → OR. Cross-sectional → Prevalence Ratio or OR." ]}
  ],
  takeaways:[
    "Prevalence = existing cases now; incidence = new cases over time.",
    "RR/RD for cohorts & RCTs; OR for case-control; HR for time-to-event.",
    "RR (or OR) = 1 means no association." ]},

{ id:"sampling-sample-size-bias", title:"9 · Sampling, Sample Size & Bias", alias:["sampling"],
  sections:[
    { h:"Sampling basics", points:[
      "Sampling = selecting a subset of a population to estimate characteristics of the whole; it decides who is studied and to whom results apply." ]},
    { h:"Probability sampling (known, non-zero chance)", points:[
      "Simple random — equal chance for all; needs a full sampling frame; minimises selection bias.",
      "Systematic — every kth individual after a random start; risk if periodicity exists.",
      "Stratified — divide into strata (age, sex, region) then sample within each; improves representativeness.",
      "Cluster — randomly select groups (e.g. schools) then study within; cost-effective for dispersed populations." ]},
    { h:"Non-probability sampling (unknown chance)", points:[
      "Convenience — easiest to reach (e.g. a local gym); quick/cheap but high bias.",
      "Purposive — specific relevant characteristics (e.g. only diagnosed type 2 diabetes).",
      "Snowball — participants recruit others; for hard-to-reach groups." ]},
    { h:"Sample size", points:[
      "Too small → underpowered → more Type II error (misses real effects). Too large → wasted resources/ethical concern.",
      "Driven by: design, effect size, variability, significance level α (usually 0.05), power 1−β (usually 80–90%), expected dropout.",
      "Adjust for finite population and for dropout. Tools: G*Power, OpenEpi, Epi Info, R." ]},
    { h:"Bias & confounding", points:[
      "Selection bias (non-representative sample), information/misclassification bias, recall bias (case-control memory), observer bias.",
      "Confounding — a third variable linked to both exposure and outcome (e.g. smoking in the coffee–heart disease link).",
      "Minimise: randomisation, restriction, matching, blinding, standardised/validated tools; analysis-stage stratification and multivariable regression." ]}
  ],
  takeaways:[
    "Probability sampling → stronger external validity; non-probability suits exploratory/qualitative work.",
    "Underpowered (too small) → Type II error. Power is usually 80%.",
    "A confounder is related to BOTH exposure and outcome and distorts the association." ]},

{ id:"data-collection-questionnaires", title:"10 · Data Collection, Questionnaires & Data Management", alias:["data-collection"],
  sections:[
    { h:"Data domains", points:[
      "Anthropometric — physical measurements (BMI, waist-hip ratio, skinfolds).",
      "Biochemical — lab biomarkers from blood/urine/saliva (serum vitamin D, urinary sodium).",
      "Clinical — examination, diagnosis, blood pressure, dental health.",
      "Dietary intake — what/when/how much is eaten.",
      "Lifestyle & behavioural — activity, sleep, smoking, alcohol. Combine domains for a comprehensive assessment." ]},
    { h:"Dietary assessment methods", points:[
      "24-hour recall — recalls past day (multi-pass); detailed, low literacy, quick; relies on memory and one day may not be typical (use multiple non-consecutive days).",
      "Food Frequency Questionnaire (FFQ) — habitual intake; cost-effective for large studies; limited food list, needs literacy/cultural adaptation.",
      "Diet diaries / weighed records — no memory reliance, accurate portions; high burden, possible reactivity.",
      "Technology — apps, image-assisted records, wearables; reduce entry/recall bias but need tech literacy." ]},
    { h:"Questionnaire development", points:[
      "Define purpose & population → generate items → choose question types (closed: MCQ/Likert/yes-no; open-ended; ranking/rating).",
      "Wording: clear/simple; avoid double-barrelled ('fruits AND exercise?') and leading questions; logical layout.",
      "Pre-test (cognitive interviewing 5–10) and pilot (10–20) for clarity, timing, acceptability; then refine." ]},
    { h:"Validation", points:[
      "Reliability — internal consistency (Cronbach's alpha > 0.7); test–retest (re-administer ~2 weeks; r ≥ 0.7).",
      "Validity — content validity (expert review; CVI ≥ 0.8).",
      "Cultural adaptation — translation & back-translation for linguistic accuracy." ]},
    { h:"Data management", points:[
      "Data management plan; coding (predefine missing codes, e.g. −99); double-entry for paper to cut transcription errors; cleaning (range & logic checks).",
      "Store identifiable data separately with unique study IDs; encryption; restricted access; informed-consent documentation; right to withdraw." ]}
  ],
  takeaways:[
    "FFQ = habitual intake, large studies; 24-hour recall = short-term detail but memory-dependent.",
    "Anthropometric = body measurements; biochemical = lab biomarkers.",
    "Cronbach's alpha > 0.7 = internal consistency; double-barrelled questions are a wording fault." ]},

{ id:"statistics-in-nutrition-research", title:"11 · Statistics: From Description to Inference",
  sections:[
    { h:"Descriptive statistics", points:[
      "Central tendency: Mean (arithmetic average, sensitive to extreme values), Median (middle ordered value, better for skewed data), Mode (most frequent).",
      "Dispersion: Range, Interquartile Range (IQR — middle 50%, robust to outliers), Variance & Standard Deviation (deviation from the mean).",
      "Distribution shape: Normal (symmetrical, mean ≈ median); Skewed (positive = right tail, negative = left tail) — affects parametric vs non-parametric choice.",
      "Graphs: histograms (continuous), bar charts (categorical), boxplots (median, IQR, outliers)." ]},
    { h:"Inferential statistics", points:[
      "Generalise from sample to population, quantify uncertainty, test hypotheses.",
      "Population vs sample; parameter (true, unknown) vs statistic (sample estimate); sampling error.",
      "Estimation: point estimate + confidence interval (CI — plausible range, usually 95%).",
      "Hypothesis testing: H₀ (no effect/difference) vs H₁ (effect). Decide by p-value vs α (0.05): p ≤ 0.05 → reject H₀ (significant); p > 0.05 → fail to reject H₀." ]},
    { h:"Descriptive vs inferential", points:[
      "Descriptive summarises the sample (age, sex, BMI, intake). Inferential draws conclusions about the population or compares groups." ]},
    { h:"Correlation & tests", points:[
      "Correlation: Pearson's r (parametric, continuous, normal), Spearman's rho (non-parametric/ordinal), Kendall's tau (small samples/ties). r: 0–0.19 very weak … 0.80–1.0 very strong.",
      "Correlation ≠ causation (watch confounding/spurious correlation).",
      "Tests: independent t-test (means, two separate groups), paired t-test (same people, pre/post), ANOVA (3+ groups), chi-square (categorical data), correlation tests." ]}
  ],
  takeaways:[
    "Mean = average (outlier-sensitive); Median = middle value (skew-robust); IQR is robust to outliers.",
    "Inferential stats = generalise/compare; descriptive = summarise the sample.",
    "p ≤ 0.05 → reject H₀ (significant). Chi-square = categorical; t-test = compare means." ]},

{ id:"reporting-guidelines-critical-appraisal", title:"12 · Reporting Guidelines",
  sections:[
    { h:"Match the guideline to the design", points:[
      "CONSORT — randomised controlled trials.",
      "STROBE — observational studies (Strengthening the Reporting of Observational Studies in Epidemiology).",
      "PRISMA — systematic reviews.",
      "COREQ — qualitative studies." ]}
  ],
  takeaways:[
    "STROBE = observational; CONSORT = RCTs; PRISMA = systematic reviews; COREQ = qualitative.",
    "STROBE stands for Strengthening the Reporting of Observational Studies in Epidemiology." ]}

];
