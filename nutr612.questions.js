/* =====================================================================
   NUTR-612 Research Methodology — Question Bank
   Master of Science in Clinical Nutrition · Alrajhi University
   ---------------------------------------------------------------------
   Each question object:
     { form, u, type:"mcq", q, hint, opts:[...], a:<0-based index>, right, wrong, flag? }
       form  : "exam"  = clone of the Rehearsal Final Exam (kept in exam order)
               "practice" = extra practice questions built from the lectures
       u     : topic/module label (used for sections + "review this topic")
       q     : question text (verbatim for the exam clone)
       hint  : Arabic gloss of the HARD English keywords only (for weaker-English students)
       opts  : the four answer choices (verbatim for the exam clone)
       a     : index (0=A,1=B,2=C,3=D) of the correct answer
       right : short praise + WHY it is correct
       wrong : full feedback shown on a wrong answer (correct answer + why)
       flag  : (case-study items) true = answer is an instructor-determined best inference;
               confirm against the source paper before the real exam.
   ---------------------------------------------------------------------
   EDITABLE TEMPLATE (copy, fill, paste into the array):
     { form:"practice", u:"Topic name", type:"mcq",
       q:"Question text?",
       hint:"keyword: ترجمة · keyword: ترجمة",
       opts:["A ...","B ...","C ...","D ..."], a:0,
       right:"Correct — why.",
       wrong:"The correct answer is A. Explanation of why, and why the others are wrong." },
   ===================================================================== */

var QUESTIONS = [

/* =====================================================================
   PART 1 — EXAM CLONE  (Rehearsal Final Exam, 34 questions, in order)
   Answers were determined from the course material + standard research-
   methods knowledge. The 11 case-study questions (Q24–Q34) referred to
   source papers no longer available, so the deciding detail is now stated
   inside each question stem: the answer follows by reasoning, and the
   feedback gives the "if the report says X → the answer is Y" decision rule
   for every option. Same skill as the exam, answerable without the paper.
   ===================================================================== */

  { form:"exam", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which set of topics best reflects the main areas investigated within nutrition research?",
    hint:"reflects: تعكس · investigated: يُبحث فيها · nutrient metabolism: أيض المغذيات · outcomes: النتائج/المخرجات",
    opts:[
      "A. Food labelling, meal preparation, hospital menus, and patient satisfaction.",
      "B. Dietary patterns, nutrient metabolism, and the impact of food on health outcomes.",
      "C. Food marketing, agricultural production, catering systems, and dietary advice.",
      "D. Physical activity, medication adherence, sleep quality, and clinical diagnosis."],
    a:1,
    right:"Correct. Nutrition research centres on dietary patterns, how nutrients are metabolised, and how food affects health outcomes.",
    wrong:"The correct answer is B. Nutrition research investigates dietary patterns, nutrient metabolism, and the impact of food on health outcomes. The other options list operational, commercial, or clinical-care activities that are not the core scientific focus of nutrition research." },

  { form:"exam", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which combination correctly represents the types of research included in nutrition research?",
    hint:"combination: مجموعة/تركيبة · applied: تطبيقي · public health: الصحة العامة · policy-oriented: موجَّه للسياسات",
    opts:[
      "A. Laboratory, commercial, educational, behavioural, and environmental research.",
      "B. Diagnostic, pharmaceutical, psychological, economic, and agricultural research.",
      "C. Basic, applied, clinical, public health, and policy-oriented research.",
      "D. Preventive, surgical, genetic, therapeutic, and rehabilitation research."],
    a:2,
    right:"Correct. Nutrition research spans basic, applied, clinical, public-health, and policy-oriented research.",
    wrong:"The correct answer is C. The recognised categories are basic, applied, clinical, public-health, and policy-oriented research. The other lists mix in unrelated medical or commercial fields." },

  { form:"exam", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which factor helps explain why individuals may respond differently to the same diet?",
    hint:"factor: عامل · respond differently: يستجيبون بشكل مختلف · interindividual variability: التباين بين الأفراد",
    opts:[
      "A. Similarity in dietary advice across populations and clinical groups.",
      "B. Variation in individual responses to diet, known as interindividual variability.",
      "C. Consistency in metabolic responses across people with similar food intake.",
      "D. Dependence on traditional dietary practices rather than scientific evidence."],
    a:1,
    right:"Correct. Interindividual variability — genuine differences in how individuals respond to the same diet — explains divergent responses.",
    wrong:"The correct answer is B. People differ in how they respond to the same diet; this is called interindividual variability. The other options describe similarity/consistency, which is the opposite of what the question asks." },

  { form:"exam", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which statement best reflects the role of research in dietary advice?",
    hint:"reflects: تعكس · evidence: الأدلة · opinion: الرأي · removes the need: يلغي الحاجة",
    opts:[
      "A. Research makes dietary advice more dependent on cultural tradition.",
      "B. Research limits dietary advice to personal experience and clinical opinion.",
      "C. Research helps ensure dietary advice is based on evidence rather than opinion.",
      "D. Research removes the need to consider food, lifestyle, and environment."],
    a:2,
    right:"Correct. Research grounds dietary advice in evidence instead of opinion or tradition.",
    wrong:"The correct answer is C. The purpose of research is to make dietary advice evidence-based rather than opinion-based. A and B tie advice to tradition or personal opinion; D wrongly claims context can be ignored." },

  { form:"exam", u:"Steps for Conducting Research", type:"mcq",
    q:"In the general phases of nutrition research, what is the main activity in identifying a research problem?",
    hint:"phases: مراحل · identifying: تحديد · knowledge gap: الفجوة المعرفية · stakeholders: أصحاب المصلحة",
    opts:[
      "A. Defining the knowledge gap or health issue that needs to be addressed.",
      "B. Selecting the most appropriate tools for collecting dietary information.",
      "C. Analysing the collected data and drawing evidence-based conclusions.",
      "D. Publishing the findings or presenting them to relevant stakeholders."],
    a:0,
    right:"Correct. Identifying a research problem means defining the knowledge gap or health issue to be addressed.",
    wrong:"The correct answer is A. Identifying the problem is about defining the knowledge gap or health issue. B is the data-collection phase, C is the analysis phase, and D is the dissemination phase — all later steps." },

  { form:"exam", u:"Steps for Conducting Research", type:"mcq",
    q:"Which activity is most closely linked to specifying the purpose and objectives of a study?",
    hint:"purpose: الغرض · objectives: الأهداف · framing: صياغة · hypotheses: الفرضيات",
    opts:[
      "A. Choosing participants, sampling methods, and sample size.",
      "B. Selecting surveys, interviews, or dietary assessment methods.",
      "C. Framing the research questions or hypotheses.",
      "D. Deciding how research results will be published."],
    a:2,
    right:"Correct. Specifying purpose and objectives is expressed by framing the research questions or hypotheses.",
    wrong:"The correct answer is C. Purpose and objectives are operationalised by framing research questions/hypotheses. A and B concern study design and methods; D concerns dissemination." },

  { form:"exam", u:"Research Ethics", type:"mcq",
    q:"What is the role of ethics in research?",
    hint:"role: الدور · spine: العمود الفقري · final stage: المرحلة النهائية · statistical basis: الأساس الإحصائي",
    opts:[
      "A. Ethics acts as the spine of research.",
      "B. Ethics acts as the final stage of research.",
      "C. Ethics acts as the statistical basis of research.",
      "D. Ethics acts as the publication route of research."],
    a:0,
    right:"Correct. Ethics is the 'spine' of research — it supports and runs through every stage.",
    wrong:"The correct answer is A. Ethics is described as the spine of research: it underpins the whole process, not just one stage. It is not a final step, a statistical tool, or a publication route." },

  { form:"exam", u:"Research Ethics", type:"mcq",
    q:"Which statement best describes what ethics means in health research?",
    hint:"rules and values: القواعد والقيم · protect people: حماية الناس · trustworthy: جدير بالثقة",
    opts:[
      "A. Ethics refers to methods used to analyse research data and report findings.",
      "B. Ethics refers to rules and values that protect people and keep science trustworthy.",
      "C. Ethics refers to procedures used to recruit participants and calculate sample size.",
      "D. Ethics refers to theories used to explain disease risk and treatment outcomes."],
    a:1,
    right:"Correct. Ethics is the set of rules and values that protect participants and keep science trustworthy.",
    wrong:"The correct answer is B. Ethics is about the rules and values that protect people and maintain trust in science. A describes analysis, C describes recruitment/sampling, and D describes theory — none capture the meaning of ethics." },

  { form:"exam", u:"Research Ethics", type:"mcq",
    q:"Which ethical duty is most closely linked to a participant making a free and informed choice?",
    hint:"ethical duty: الواجب الأخلاقي · free and informed choice: اختيار حر ومستنير · autonomy: الاستقلالية",
    opts:["A. Beneficence.","B. Justice.","C. Autonomy.","D. Non-maleficence."],
    a:2,
    right:"Correct. Autonomy is respect for a person's right to make a free, informed choice (the basis of informed consent).",
    wrong:"The correct answer is C, Autonomy. Autonomy protects the participant's right to a free and informed decision. Beneficence = doing good, non-maleficence = avoiding harm, and justice = fairness — none is specifically about free choice." },

  { form:"exam", u:"Research Ethics", type:"mcq",
    q:"Which ethical duty focuses on fair selection, fair treatment, and fair sharing of benefits?",
    hint:"fair selection: الاختيار العادل · sharing of benefits: توزيع المنافع · justice: العدالة",
    opts:["A. Autonomy.","B. Beneficence.","C. Non-maleficence.","D. Justice."],
    a:3,
    right:"Correct. Justice concerns fairness in who is selected, how they are treated, and how benefits and burdens are shared.",
    wrong:"The correct answer is D, Justice. Justice is the principle of fairness in selection, treatment, and distribution of benefits. Autonomy is free choice, beneficence is doing good, and non-maleficence is avoiding harm." },

  { form:"exam", u:"Research Paradigms", type:"mcq",
    q:"Which research methods are typically associated with pragmatism?",
    hint:"associated with: مرتبطة بـ · pragmatism: البراغماتية/النفعية · mixed-methods: المناهج المختلطة",
    opts:[
      "A. Quantitative methods such as randomised controlled trials and surveys.",
      "B. Qualitative methods such as interviews and focus groups.",
      "C. Mixed-methods that address the research question.",
      "D. Measurement-based methods focused on objective outcomes."],
    a:2,
    right:"Correct. Pragmatism prioritises 'what works' to answer the question, so it is linked with mixed-methods.",
    wrong:"The correct answer is C. Pragmatism is the paradigm behind mixed-methods research: the question drives the choice of methods, combining quantitative and qualitative tools. A and D are purely quantitative; B is purely qualitative." },

  { form:"exam", u:"Research Paradigms", type:"mcq",
    q:"Which statement is presented as a strength of quantitative research in nutrition?",
    hint:"strength: نقطة قوة · generalizable: قابل للتعميم · well-designed: جيد التصميم · lived experience: التجربة المعاشة",
    opts:[
      "A. It can be generalizable when the study is well-designed.",
      "B. It prioritises personal beliefs and lived experience.",
      "C. It is mainly used to explore how participants interpret diet.",
      "D. It avoids measurement and focuses on contextual meaning."],
    a:0,
    right:"Correct. A key strength of well-designed quantitative research is that results can be generalised to a wider population.",
    wrong:"The correct answer is A. Generalisability (when the study is well-designed) is a strength of quantitative research. B, C, and D describe qualitative research — personal meaning, interpretation, and context rather than measurement." },

  { form:"exam", u:"Research Paradigms", type:"mcq",
    q:"Which application of qualitative research in nutrition focuses on identifying factors that make healthy eating difficult?",
    hint:"application: تطبيق · barriers: الحواجز/العوائق · supplementation: المكمّلات الغذائية",
    opts:[
      "A. Understanding barriers to healthy eating.",
      "B. Exploring cultural food practices.",
      "C. Examining patient dietary intervention outcomes.",
      "D. Assessing attitudes toward supplementation."],
    a:0,
    right:"Correct. Identifying what makes healthy eating difficult is exactly 'understanding barriers to healthy eating'.",
    wrong:"The correct answer is A. 'Factors that make healthy eating difficult' = barriers to healthy eating. B is about culture, C measures outcomes (quantitative framing), and D is about attitudes to supplements — none directly targets barriers." },

  { form:"exam", u:"Study Designs", type:"mcq",
    q:"Which practical factors are influenced by the choice of study design?",
    hint:"practical factors: عوامل عملية · feasibility: الجدوى · cost: التكلفة · time frame: الإطار الزمني",
    opts:[
      "A. Participant motivation, cultural beliefs, and dietary preferences.",
      "B. Feasibility, cost, and time frame.",
      "C. Publication style, conference type, and journal ranking.",
      "D. Research title, abstract structure, and referencing format."],
    a:1,
    right:"Correct. The study design shapes practical matters such as feasibility, cost, and time frame.",
    wrong:"The correct answer is B. Choosing a design directly affects how feasible, costly, and time-consuming the study is. A describes participant traits, while C and D describe publishing/formatting — not design-driven practicalities." },

  { form:"exam", u:"Study Designs", type:"mcq",
    q:"Why is study design important for the quality of research findings?",
    hint:"quality: الجودة · validity: الصدق/الصلاحية · reliability: الثبات/الموثوقية · guarantees: يضمن",
    opts:[
      "A. It ensures that all nutrition studies produce identical conclusions.",
      "B. It allows researchers to avoid revising earlier research decisions.",
      "C. It affects the validity and reliability of the findings.",
      "D. It guarantees that research findings will change public policy."],
    a:2,
    right:"Correct. A sound design protects the validity and reliability of the findings.",
    wrong:"The correct answer is C. Study design determines how valid and reliable the findings are. A and D overstate what design can guarantee (identical results / policy change), and B misstates its purpose." },

  { form:"exam", u:"Study Designs", type:"mcq",
    q:"Which study design is described as quick, inexpensive, and useful for generating prevalence data?",
    hint:"quick: سريع · inexpensive: غير مكلف · prevalence: الانتشار · cross-sectional: مقطعي",
    opts:["A. Cross-sectional study.","B. Case-control study.","C. Cohort study.","D. Community trial."],
    a:0,
    right:"Correct. A cross-sectional study takes a snapshot at one point in time — quick, cheap, and ideal for prevalence.",
    wrong:"The correct answer is A, the cross-sectional study. It measures exposure and outcome at one time point, making it fast and inexpensive and well suited to estimating prevalence. Case-control, cohort, and community trials are longer and more resource-intensive." },

  { form:"exam", u:"Sampling", type:"mcq",
    q:"Which description best defines convenience sampling?",
    hint:"convenience sampling: العينة الميسّرة/المتاحة · easily accessible: يسهل الوصول إليهم · randomly: عشوائياً",
    opts:[
      "A. Selecting participants who are easily accessible to the researcher.",
      "B. Selecting participants with specific characteristics relevant to the study.",
      "C. Asking existing participants to recruit future participants.",
      "D. Randomly selecting participants from the full target population."],
    a:0,
    right:"Correct. Convenience sampling recruits whoever is easiest to reach.",
    wrong:"The correct answer is A. Convenience sampling selects easily accessible participants. B describes purposive sampling, C describes snowball sampling, and D describes random/probability sampling." },

  { form:"exam", u:"Sampling", type:"mcq",
    q:"Which example best represents purposive sampling?",
    hint:"purposive sampling: العينة القصدية/الغرضية · diagnosed: مُشخَّص · invite/recruit: دعوة/تجنيد",
    opts:[
      "A. Recruiting participants from a local gym because they are easy to access.",
      "B. Recruiting only individuals with diagnosed type 2 diabetes.",
      "C. Asking current participants to invite other suitable participants.",
      "D. Selecting participants using a random list from the population."],
    a:1,
    right:"Correct. Purposive sampling deliberately selects people with the specific characteristic of interest (here, diagnosed type 2 diabetes).",
    wrong:"The correct answer is B. Purposive sampling targets participants with a defined, relevant characteristic. A is convenience sampling, C is snowball sampling, and D is random sampling." },

  { form:"exam", u:"Data Collection", type:"mcq",
    q:"Which statement best describes why multiple data collection domains may be used in nutrition research?",
    hint:"domains: مجالات · comprehensive assessment: تقييم شامل · biochemical: كيميائي حيوي",
    opts:[
      "A. They can be combined to provide a more comprehensive assessment.",
      "B. They can replace the need to assess dietary intake directly.",
      "C. They can remove the need for biochemical and clinical data.",
      "D. They can focus only on physical measurements of body size."],
    a:0,
    right:"Correct. Combining domains (dietary, anthropometric, biochemical, clinical) gives a fuller, more comprehensive picture.",
    wrong:"The correct answer is A. Multiple domains complement each other for a more comprehensive assessment. B, C, and D wrongly suggest one domain can replace or remove the others." },

  { form:"exam", u:"Data Collection", type:"mcq",
    q:"Which data collection domain includes physical measurements used to assess growth, development, and nutritional status?",
    hint:"physical measurements: قياسات جسدية · growth: النمو · anthropometric: القياسات الجسمية (الأنثروبومترية)",
    opts:["A. Biochemical data.","B. Anthropometric measures.","C. Clinical data.","D. Lifestyle and behavioural data."],
    a:1,
    right:"Correct. Anthropometric measures (e.g. weight, height, BMI, circumferences) assess growth, development, and nutritional status.",
    wrong:"The correct answer is B, anthropometric measures — physical body measurements such as weight, height, and BMI. Biochemical data come from lab tests, clinical data from examination/signs, and lifestyle data from behaviour." },

  { form:"exam", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which measure is described as the middle value when data are ordered?",
    hint:"middle value: القيمة الوسطى · ordered: مرتّبة · median: الوسيط · mean: المتوسط",
    opts:["A. Mean.","B. Standard deviation.","C. Median.","D. Percentage."],
    a:2,
    right:"Correct. The median is the middle value once the data are placed in order.",
    wrong:"The correct answer is C, the median — the middle value of ordered data. The mean is the arithmetic average, the standard deviation measures spread, and a percentage is a proportion." },

  { form:"exam", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which statement correctly describes a limitation of the mean?",
    hint:"limitation: قيد/عيب · sensitive: حسّاس · extreme values: القيم المتطرفة · outlying: شاذة",
    opts:[
      "A. It is always preferred when data are skewed.",
      "B. It is sensitive to extreme values.",
      "C. It represents the middle ordered value.",
      "D. It avoids the effect of outlying values."],
    a:1,
    right:"Correct. The mean is pulled by extreme values (outliers), which is its key limitation.",
    wrong:"The correct answer is B. The mean is sensitive to extreme values, so it can be misleading with skewed data — which is exactly why the median is often preferred there. C describes the median, and A and D state the opposite of the truth." },

  { form:"exam", u:"Statistics in Nutrition Research", type:"mcq",
    q:"When are inferential statistics used in nutrition research?",
    hint:"inferential statistics: الإحصاء الاستدلالي · wider population: المجتمع الأوسع · comparing groups: مقارنة المجموعات",
    opts:[
      "A. When reporting only the average intake within the study sample.",
      "B. When drawing conclusions about the wider population or comparing groups.",
      "C. When listing participant characteristics without testing differences.",
      "D. When describing age, sex, BMI, and nutrient intake in a sample."],
    a:1,
    right:"Correct. Inferential statistics let us generalise from a sample to a population and test differences between groups.",
    wrong:"The correct answer is B. Inferential statistics are used to draw conclusions about a wider population or to compare groups. A, C, and D all describe descriptive statistics (summarising the sample itself)." },

  /* ---- Case-study block 1: women's dietary-diversity survey (Q24–Q28) ---- */

  { form:"exam", u:"Applied: Quantitative Case Study", type:"mcq",
    q:"A study selected its participants by taking every tenth woman aged 15–49 from a clinic registry, after a random starting point. Which sampling method was used?",
    hint:"every tenth / kth: كل عاشرة · random start: بداية عشوائية · systematic: منتظم · convenience: ميسّرة",
    opts:[
      "A. Convenience sampling from women attending outpatient clinics.",
      "B. Systematic random sampling of women aged 15 to 49 years.",
      "C. Purposive sampling of women with poor dietary diversity.",
      "D. Snowball sampling through community-based recruitment."],
    a:1,
    right:"Correct. Taking every kth person (here every 10th) after a random start is systematic random sampling.",
    wrong:"The answer is B, systematic random sampling — every kth unit after a random start. Decision rule: if participants were taken simply because they were easy to reach → convenience (A); if chosen for a specific trait such as poor dietary diversity → purposive (C); if existing participants recruited others → snowball (D); if every kth from a list → systematic (B)." },

  { form:"exam", u:"Applied: Quantitative Case Study", type:"mcq",
    q:"Researchers collected dietary data by interviewing participants face-to-face, asking them to recall everything eaten in the previous 24 hours, and having them complete a questionnaire on how often they ate specific foods. Which combination of tools is this?",
    hint:"face-to-face: وجهاً لوجه · recall previous 24 hours: استرجاع آخر ٢٤ ساعة · how often: كم مرة (تكرار)",
    opts:[
      "A. Clinical examination, blood biomarkers, and anthropometric assessment.",
      "B. Focus groups, dietary diaries, and household food inventories.",
      "C. Direct interviews, 24-hour dietary recall, and food frequency questionnaire.",
      "D. Online surveys, hospital records, and laboratory micronutrient testing."],
    a:2,
    right:"Correct. Interviews + recalling the previous day's intake + a 'how often' questionnaire = direct interviews, a 24-hour dietary recall, and a food frequency questionnaire.",
    wrong:"The answer is C. Match each clue to a tool: 'recall everything eaten in the previous 24 hours' → 24-hour recall; 'how often you eat specific foods' → food frequency questionnaire; 'face-to-face' → direct interview. A is biochemical/clinical/anthropometric data, B and D describe different methods entirely." },

  { form:"exam", u:"Applied: Quantitative Case Study", type:"mcq",
    q:"Researchers compared the PROPORTION of women with adequate versus inadequate dietary diversity between urban and rural groups, treating p-values below 5% as significant. Which statistical approach fits this analysis?",
    hint:"proportion: نسبة · categorical: فئوي · chi-square: مربع كاي · below 5%: أقل من ٥٪",
    opts:[
      "A. Logistic regression with confidence intervals reported as significant.",
      "B. Paired t-tests with significance set at p-values below 10%.",
      "C. Analysis of variance comparing dietary scores across facilities.",
      "D. Chi-square tests with p-values below 5% considered significant."],
    a:3,
    right:"Correct. Comparing proportions of a categorical outcome between groups, with α = 5%, is a chi-square test.",
    wrong:"The answer is D, chi-square (α = 0.05). Decision rule: comparing PROPORTIONS / categorical data between groups → chi-square; comparing two MEANS → t-test; comparing 3+ means → ANOVA; predicting a binary outcome from several variables → logistic regression. Note α here is 5% (0.05), not 10%." },

  { form:"exam", u:"Applied: Quantitative Case Study", type:"mcq",
    q:"According to the table footnote, how was adequate dietary diversity defined?",
    hint:"footnote: حاشية الجدول · adequate: كافٍ · food groups: المجموعات الغذائية · within 24 hours: خلال ٢٤ ساعة",
    opts:[
      "A. Consuming five or more food groups within 24 hours.",
      "B. Consuming fewer than five food groups within 24 hours.",
      "C. Consuming five or more meals across two consecutive days.",
      "D. Consuming fewer than five meals during the previous day."],
    a:0,
    right:"Correct. The standard cut-off for adequate dietary diversity in women is consuming five or more food groups in the previous 24 hours (Minimum Dietary Diversity – Women).",
    wrong:"The correct answer is A. Adequate dietary diversity is conventionally defined as five or more food groups within 24 hours. The other options change the threshold or the time window." },

  { form:"exam", u:"Applied: Quantitative Case Study", type:"mcq",
    q:"Which comparison showed no statistically significant difference between urban and rural women?",
    hint:"no significant difference: لا فرق ذو دلالة · p=0.825 means p > 0.05 (الفرق غير دال)",
    opts:[
      "A. Lactating women, p=0.005.",
      "B. Non-pregnant, non-lactating women, p=0.024.",
      "C. Women with inadequate dietary diversity only.",
      "D. Pregnant women, p=0.825."],
    a:3,
    right:"Correct. A p-value of 0.825 is far above 0.05, so the difference is not statistically significant.",
    wrong:"The correct answer is D. A result is statistically significant only when p < 0.05. Among the options, only pregnant women (p=0.825) exceed 0.05, so that comparison shows no significant difference. A (0.005) and B (0.024) are significant." },

  /* ---- Case-study block 2: qualitative interview study (Q29–Q30) ---- */

  { form:"exam", u:"Applied: Qualitative Case Study", type:"mcq",
    q:"In a qualitative interview study, the researchers kept recruiting and interviewing until no new themes were emerging from the data. What determined when recruitment stopped?",
    hint:"no new themes: لا مواضيع جديدة · data saturation: تشبّع البيانات · stopping rule: قاعدة التوقف",
    opts:[
      "A. When all students in both clinical groups had responded.",
      "B. When data saturation had been reached during analysis.",
      "C. When the planned number of Microsoft Teams interviews ended.",
      "D. When each clinical group had recruited ten participants."],
    a:1,
    right:"Correct. 'No new themes emerging' is the definition of data saturation — the standard stopping rule in qualitative research.",
    wrong:"The answer is B, data saturation. Decision rule: if recruitment stops because no new themes appear → saturation (qualitative norm); if it stops at a pre-set count → an a priori fixed number (A, C, D). The phrase 'no new themes' is the giveaway." },

  { form:"exam", u:"Applied: Qualitative Case Study", type:"mcq",
    q:"Researchers interviewed busy clinical students and chose to hold the interviews online via Microsoft Teams. Which is the most APPROPRIATE methodological reason for using an online platform?",
    hint:"appropriate reason: السبب المناسب · flexibility: المرونة · clinical timetables: الجداول السريرية",
    opts:[
      "A. To allow several interviewers to collect data at the same time.",
      "B. To avoid the need for a participant information sheet.",
      "C. To maximise flexibility around students' clinical timetables.",
      "D. To replace consent forms with verbal agreement only."],
    a:2,
    right:"Correct. Online interviewing is appropriately used to fit around participants' busy schedules — here, students' clinical timetables.",
    wrong:"The answer is C, flexibility around clinical timetables. First eliminate the ethically wrong options: going online never removes the need for a participant information sheet (B) or written informed consent (D). A is not a reason to choose Teams. That leaves C — scheduling flexibility — as the legitimate methodological reason." },

  /* ---- Case-study block 3: transplant observational study (Q31–Q34) ---- */

  { form:"exam", u:"Applied: Observational Case Study", type:"mcq",
    q:"An observational study enrolled 71 patients who had each RECEIVED A KIDNEY FROM A DECEASED DONOR and were followed after transplantation. Which statement correctly describes the study group?",
    hint:"received: تلقّوا · kidney: كلية · deceased donor: متبرع متوفى · recipients: المتلقّون",
    opts:[
      "A. The group consisted of 71 kidney transplant recipients from deceased donors.",
      "B. The group consisted of 71 liver transplant recipients from deceased donors.",
      "C. The group consisted of 71 kidney transplant recipients from living donors.",
      "D. The group consisted of 71 dialysis patients awaiting transplantation."],
    a:0,
    right:"Correct. The group is 71 kidney transplant recipients from deceased donors — exactly as described.",
    wrong:"The answer is A. Read the description precisely on three points: the ORGAN (kidney, not liver → rules out B), the DONOR source (deceased, not living → rules out C), and the RECIPIENT status (already transplanted, not still on dialysis awaiting it → rules out D)." },

  { form:"exam", u:"Applied: Observational Case Study", type:"mcq",
    q:"Of the 71 patients in the study, 39 were WOMEN and 32 were MEN. Which statement correctly reports the sex distribution?",
    hint:"sex distribution: التوزيع حسب الجنس · 39 women / 32 men · majority: الأغلبية",
    opts:[
      "A. The group included 32 men and 39 women.",
      "B. The group included 32 women and 39 men.",
      "C. The group included equal numbers of men and women.",
      "D. The group included more men than women overall."],
    a:0,
    right:"Correct. 39 women + 32 men = 71. So the group had 32 men and 39 women, with women in the slight majority.",
    wrong:"The answer is A: 32 men and 39 women. Read the figures carefully — 39 women and 32 men. B reverses the two numbers, C claims equality (they are not equal), and D says men are the majority (in fact women are, 39 vs 32)." },

  { form:"exam", u:"Reporting Guidelines & Critical Appraisal", type:"mcq",
    q:"Which reporting guideline did the study follow?",
    hint:"reporting guideline: دليل كتابة/الإبلاغ · observational: رصدي/قائم على الملاحظة · STROBE: دليل الدراسات الرصدية",
    opts:[
      "A. CONSORT guidelines for clinical trials.",
      "B. STROBE guidelines for observational studies.",
      "C. PRISMA guidelines for systematic reviews.",
      "D. COREQ guidelines for qualitative studies."],
    a:1,
    right:"Correct. An observational transplant cohort is reported using the STROBE guidelines.",
    wrong:"The correct answer is B, STROBE — the guideline for observational studies. CONSORT is for randomised trials, PRISMA for systematic reviews, and COREQ for qualitative research." },

  { form:"exam", u:"Reporting Guidelines & Critical Appraisal", type:"mcq",
    q:"What does STROBE stand for?",
    hint:"stand for: يرمز إلى · strengthening: تعزيز · observational studies: الدراسات الرصدية · epidemiology: علم الأوبئة/الوبائيات",
    opts:[
      "A. Standardised Tool for Reporting Observational Biostatistical Evidence.",
      "B. Scientific Template for Research Outcomes in Biomedical Epidemiology.",
      "C. Strengthening the Reporting of Observational Studies in Epidemiology.",
      "D. Structured Techniques for Reviewing Outcomes Before Evaluation."],
    a:2,
    right:"Correct. STROBE = Strengthening the Reporting of Observational Studies in Epidemiology.",
    wrong:"The correct answer is C: Strengthening the Reporting of Observational Studies in Epidemiology. The other options are invented expansions that do not match the official acronym." },

/* =====================================================================
   PART 2 — PRACTICE QUESTIONS  (built from the NUTR-612 lecture material)
   Same exam style; grouped by topic so students can practise by module.
   ===================================================================== */

  /* ---------- Topic: Foundations of Nutrition Research ---------- */

  { form:"practice", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Nutrition research is best described as the systematic scientific investigation of which of the following?",
    hint:"systematic: منهجي · dietary patterns: الأنماط الغذائية · nutrient metabolism: أيض المغذيات",
    opts:[
      "A. Only the chemical composition of foods in the laboratory.",
      "B. Dietary patterns, nutrient metabolism, and the impact of food on health.",
      "C. The marketing and pricing of food products.",
      "D. The cooking and preparation techniques used in hospitals."],
    a:1,
    right:"Correct. That is the lecture's definition of nutrition research.",
    wrong:"The correct answer is B. Nutrition research systematically investigates dietary patterns, nutrient metabolism, and how food affects health. The other options are narrow or non-scientific activities." },

  { form:"practice", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Why is nutrition science considered inherently complex?",
    hint:"inherently: بطبيعته · interactions: تفاعلات · genes: الجينات · environment: البيئة",
    opts:[
      "A. Because food never affects health.",
      "B. Because everyone responds to diet in exactly the same way.",
      "C. Because of interactions between food, metabolism, genes, environment, and lifestyle.",
      "D. Because nutrients cannot be measured."],
    a:2,
    right:"Correct. Complexity arises from the many interacting factors and interindividual variability.",
    wrong:"The correct answer is C. Diet interacts with metabolism, genes, environment, and lifestyle, and people vary in their responses (interindividual variability). B is the opposite of the truth." },

  { form:"practice", u:"Foundations of Nutrition Research", type:"tf",
    q:"Without research, dietary advice would rest on opinion or tradition rather than evidence.",
    hint:"opinion: الرأي · tradition: التقاليد · evidence: الأدلة",
    a:true,
    right:"Correct. The lecture states research is what keeps dietary advice evidence-based rather than opinion- or tradition-based.",
    wrong:"This is True. The whole rationale for nutrition research is to replace opinion and tradition with evidence." },

  { form:"practice", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which is an example of the implications of nutrition research FOR POLICY AND LEGISLATION?",
    hint:"policy: السياسات · legislation: التشريع · sugar tax: ضريبة السكر · trans fats: الدهون المتحولة",
    opts:[
      "A. Tailoring a low-FODMAP diet for a patient with IBS.",
      "B. A sugar tax such as the UK Soft Drinks Industry Levy.",
      "C. Developing a new functional food product.",
      "D. Running a thematic analysis of interview data."],
    a:1,
    right:"Correct. Sugar taxes, trans-fat regulation, and mandatory calorie labelling are policy/legislation implications.",
    wrong:"The correct answer is B. Sugar taxes are a policy/legislation implication. A is clinical practice, C is innovation, and D is a qualitative analysis method." },

  { form:"practice", u:"Foundations of Nutrition Research", type:"mcq",
    q:"Which question is a typical question that nutrition research seeks to answer?",
    hint:"reduce disease risk: تقليل خطر المرض · mechanisms: الآليات · effectiveness: الفعالية",
    opts:[
      "A. What is the retail price of olive oil this month?",
      "B. What nutrients or dietary patterns reduce disease risk?",
      "C. Which celebrity endorses a supplement brand?",
      "D. How should a restaurant menu be designed for profit?"],
    a:1,
    right:"Correct. Identifying which nutrients or patterns reduce disease risk is a core research question.",
    wrong:"The correct answer is B. Nutrition research asks about disease risk, population responses, biological mechanisms, and intervention effectiveness — not pricing, marketing, or menu profitability." },

  /* ---------- Topic: Steps for Conducting Research ---------- */

  { form:"practice", u:"Steps for Conducting Research", type:"mcq",
    q:"According to the general phases of nutrition research, which step comes IMMEDIATELY AFTER identifying a research problem?",
    hint:"phases: المراحل · immediately after: مباشرة بعد · literature review: مراجعة الأدبيات",
    opts:[
      "A. Disseminate findings.",
      "B. Conduct a literature review.",
      "C. Analyse and interpret the data.",
      "D. Choose data collection tools."],
    a:1,
    right:"Correct. The order is: identify problem → literature review → objectives → design → sampling → tools → analysis → dissemination.",
    wrong:"The correct answer is B. After identifying the problem, you review the literature to see what is already known. Dissemination and analysis come much later, and choosing tools follows design and sampling." },

  { form:"practice", u:"Steps for Conducting Research", type:"tf",
    q:"The phases of nutrition research are always followed in a strict, one-way linear order with no revisiting of earlier steps.",
    hint:"strict linear: خطي صارم · revisiting: إعادة النظر · iterative: تكراري",
    a:false,
    right:"Correct. The lecture stresses the process is systematic but often iterative — researchers revisit and revise earlier steps.",
    wrong:"This is False. Although the process looks linear, it is iterative and flexible; researchers often go back and revise earlier phases." },

  { form:"practice", u:"Steps for Conducting Research", type:"mcq",
    q:"A team wants to measure the effect of a dietary intervention. Which approach best aligns the methodology with that objective?",
    hint:"align: مواءمة · measure the effect: قياس الأثر · randomized controlled trial: تجربة معشّاة محكومة",
    opts:[
      "A. A qualitative interview study.",
      "B. A randomized controlled trial.",
      "C. A narrative literature review.",
      "D. A single case report."],
    a:1,
    right:"Correct. To measure the effect of an intervention, an RCT is the aligned design.",
    wrong:"The correct answer is B. Measuring an intervention's effect calls for an RCT. Interviews explore experiences, a narrative review summarises literature, and a case report describes one case." },

  { form:"practice", u:"Steps for Conducting Research", type:"mcq",
    q:"What is the role of theory in research design?",
    hint:"theory: النظرية · guides: توجّه · variables: المتغيرات · interpretation: التفسير",
    opts:[
      "A. It replaces the need for data collection.",
      "B. It guides the formulation of questions, selection of variables, and interpretation of results.",
      "C. It is only relevant after the study is published.",
      "D. It determines the journal where the study will appear."],
    a:1,
    right:"Correct. Theory helps shape questions, choose variables, and interpret findings.",
    wrong:"The correct answer is B. Theory guides question formulation, variable selection, and interpretation — it does not replace data, appear only post-publication, or pick journals." },

  /* ---------- Topic: Literature Review ---------- */

  { form:"practice", u:"Literature Review", type:"mcq",
    q:"Which type of literature review provides a QUANTITATIVE synthesis of results from multiple studies?",
    hint:"quantitative synthesis: تجميع كمي · effect sizes: أحجام الأثر · meta-analysis: التحليل البَعدي/التلوي",
    opts:["A. Narrative review.","B. Scoping review.","C. Meta-analysis.","D. Rapid review."],
    a:2,
    right:"Correct. A meta-analysis statistically combines results to assess effect sizes and consistency.",
    wrong:"The correct answer is C, meta-analysis — a quantitative synthesis. A narrative review is descriptive, a scoping review maps concepts/gaps, and a rapid review is a streamlined systematic review." },

  { form:"practice", u:"Literature Review", type:"mcq",
    q:"Which framework is recommended for clarifying the scope of an intervention review question?",
    hint:"scope: النطاق · framework: إطار · PICO: المريض/التدخل/المقارنة/النتيجة",
    opts:["A. PICO.","B. STROBE.","C. CONSORT.","D. Cronbach's alpha."],
    a:0,
    right:"Correct. PICO (Population, Intervention, Comparison, Outcome) frames the scope for intervention questions.",
    wrong:"The correct answer is A, PICO. STROBE and CONSORT are reporting guidelines, and Cronbach's alpha is a reliability statistic — none defines review scope." },

  { form:"practice", u:"Literature Review", type:"fill",
    q:"In a literature search, the Boolean operators used to combine keywords are AND, OR, and ____.",
    hint:"Boolean operators: معاملات بوليّة · combine keywords: دمج الكلمات المفتاحية",
    accept:["NOT","not"],
    right:"Correct — NOT. The three Boolean operators are AND, OR, and NOT.",
    wrong:"The answer is NOT. Boolean operators (AND, OR, NOT) combine or exclude keywords during a database search." },

  { form:"practice", u:"Literature Review", type:"tf",
    q:"Writing a literature review means simply summarising each article one after another.",
    hint:"summarising: التلخيص · critical: نقدي · gaps: الفجوات",
    a:false,
    right:"Correct. A good review is critical — it compares, evaluates, identifies gaps, and shows how your study contributes, not just summarising.",
    wrong:"This is False. A literature review should be critical (compare, contrast, evaluate, identify gaps), not a string of summaries." },

  { form:"practice", u:"Literature Review", type:"mcq",
    q:"What is recorded in a 'literature matrix' during the extract-and-organise step?",
    hint:"literature matrix: مصفوفة الأدبيات · findings: النتائج · limitations: القيود",
    opts:[
      "A. Author, year, design, key findings, and limitations.",
      "B. The researcher's personal opinions only.",
      "C. The journal's impact factor only.",
      "D. The cost of accessing each paper."],
    a:0,
    right:"Correct. A literature matrix tabulates author, year, design, key findings, and limitations.",
    wrong:"The correct answer is A. The matrix organises author, year, design, findings, and limitations so studies can be compared systematically." },

  /* ---------- Topic: Research Ethics ---------- */

  { form:"practice", u:"Research Ethics", type:"mcq",
    q:"Which of the four core ethical duties means 'we aim to do good'?",
    hint:"do good: فعل الخير · beneficence: الإحسان/تحقيق المنفعة",
    opts:["A. Autonomy.","B. Beneficence.","C. Non-maleficence.","D. Justice."],
    a:1,
    right:"Correct. Beneficence is the duty to maximise benefit / do good.",
    wrong:"The correct answer is B, Beneficence (do good). Autonomy = free informed choice, non-maleficence = avoid harm, justice = fairness." },

  { form:"practice", u:"Research Ethics", type:"mcq",
    q:"Which statement best reflects the lecture's view that consent is 'a process, not a signature'?",
    hint:"consent: الموافقة · withdraw: الانسحاب · teach-back: إعادة الشرح · cooling-off period: فترة تفكير",
    opts:[
      "A. Once a form is signed, no further discussion is needed.",
      "B. Consent involves plain-language information, two-way discussion, time for questions, and the right to withdraw.",
      "C. Verbal agreement always replaces written consent.",
      "D. Family members should be used as translators to save time."],
    a:1,
    right:"Correct. Consent is an ongoing process: clear information, discussion, teach-back, a cooling-off period, and the right to withdraw.",
    wrong:"The correct answer is B. Consent is a process, not a one-off signature. C and D are ethically wrong, and A ignores the ongoing nature of consent." },

  { form:"practice", u:"Research Ethics", type:"mcq",
    q:"Which body independently reviews a study to protect participants' rights, safety, and wellbeing?",
    hint:"independently reviews: مراجعة مستقلة · Research Ethics Committee / IRB: لجنة أخلاقيات البحث",
    opts:[
      "A. The funding company's marketing team.",
      "B. A Research Ethics Committee (REC) / Institutional Review Board (IRB).",
      "C. The journal's editorial board.",
      "D. The participants' employers."],
    a:1,
    right:"Correct. The REC/IRB provides independent review to protect participants.",
    wrong:"The correct answer is B, the REC/IRB. It is an independent committee that safeguards participants' rights, safety, and wellbeing." },

  { form:"practice", u:"Research Ethics", type:"mcq",
    q:"For research involving children or adolescents, what is ethically required in addition to parental/guardian consent?",
    hint:"assent: موافقة القاصر · affirmative agreement: الموافقة الإيجابية · guardian: الوصي",
    opts:[
      "A. Nothing further is needed.",
      "B. The child's assent (affirmative agreement).",
      "C. A signed waiver removing all rights.",
      "D. Payment to the school."],
    a:1,
    right:"Correct. Minors give assent in addition to parental/guardian consent.",
    wrong:"The correct answer is B. Children/adolescents should give assent (their own affirmative agreement) alongside parental or guardian consent." },

  { form:"practice", u:"Research Ethics", type:"tf",
    q:"An incentive so large that it clouds a participant's free choice is called an 'undue inducement'.",
    hint:"incentive: حافز · undue inducement: إغراء غير مشروع · free choice: الاختيار الحر",
    a:true,
    right:"Correct. The lecture defines undue inducement as an offer so large it clouds free choice.",
    wrong:"This is True. An undue inducement is an incentive large enough to compromise voluntary, free choice." },

  { form:"practice", u:"Research Ethics", type:"mcq",
    q:"International frameworks that guide research ethics include all EXCEPT:",
    hint:"frameworks: أُطُر · Declaration of Helsinki: إعلان هلسنكي · Belmont Report: تقرير بلمونت",
    opts:[
      "A. The Declaration of Helsinki.",
      "B. The Belmont Report.",
      "C. The CIOMS Guidelines.",
      "D. The CONSORT statement."],
    a:3,
    right:"Correct. CONSORT is a reporting guideline for randomised trials, not an ethics framework.",
    wrong:"The correct answer is D. CONSORT is a reporting guideline (for RCTs), not an ethics framework. Helsinki, Belmont, and CIOMS are ethics frameworks." },

  /* ---------- Topic: Research Paradigms ---------- */

  { form:"practice", u:"Research Paradigms", type:"mcq",
    q:"Which paradigm holds that reality is objective and measurable, and is typically linked to quantitative methods?",
    hint:"objective: موضوعي · measurable: قابل للقياس · positivism: الوضعية",
    opts:["A. Interpretivism.","B. Positivism.","C. Pragmatism.","D. Constructivism."],
    a:1,
    right:"Correct. Positivism views reality as objective and measurable, using quantitative methods such as RCTs and surveys.",
    wrong:"The correct answer is B, Positivism. Interpretivism sees reality as socially constructed (qualitative), and pragmatism is mixed-methods." },

  { form:"practice", u:"Research Paradigms", type:"mcq",
    q:"Within interpretivism, how is knowledge described?",
    hint:"interpretivism: التفسيرية · subjective: ذاتي · socially constructed: مبني اجتماعياً · co-created: مُنتَج بالتشارك",
    opts:[
      "A. Discovered purely through objective measurement.",
      "B. Co-created between researcher and participant; reality is subjective and socially constructed.",
      "C. Whatever works to answer the question.",
      "D. Fixed and identical for everyone."],
    a:1,
    right:"Correct. Interpretivism treats reality as subjective and socially constructed, with knowledge co-created.",
    wrong:"The correct answer is B. Interpretivism sees reality as subjective/socially constructed and knowledge as co-created. A describes positivism and C describes pragmatism." },

  { form:"practice", u:"Research Paradigms", type:"mcq",
    q:"In a mixed-methods design where one method informs the next (e.g., qualitative findings used to design an RCT), the design is called:",
    hint:"sequential: تتابعي · concurrent: متزامن · embedded: مُضمَّن",
    opts:["A. Concurrent.","B. Embedded.","C. Sequential.","D. Parallel."],
    a:2,
    right:"Correct. Sequential designs let one method inform the next.",
    wrong:"The correct answer is C, sequential. Concurrent uses both at once, and embedded places one method inside a larger study." },

  { form:"practice", u:"Research Paradigms", type:"tf",
    q:"A key limitation of qualitative research is limited generalizability.",
    hint:"limitation: قيد · generalizability: قابلية التعميم · subjective: ذاتي",
    a:true,
    right:"Correct. Qualitative research captures depth but has limited generalizability and involves subjective interpretation.",
    wrong:"This is True. Qualitative work trades generalizability for depth; results are not easily generalised to wider populations." },

  { form:"practice", u:"Research Paradigms", type:"mcq",
    q:"Which analysis method is most associated with qualitative nutrition research?",
    hint:"thematic analysis: التحليل الموضوعاتي · interviews: المقابلات",
    opts:["A. ANOVA.","B. Thematic analysis.","C. Logistic regression.","D. Chi-square test."],
    a:1,
    right:"Correct. Thematic analysis is the standard approach for qualitative data such as interviews.",
    wrong:"The correct answer is B, thematic analysis. ANOVA, logistic regression, and chi-square are quantitative statistical tests." },

  /* ---------- Topic: Animal Models ---------- */

  { form:"practice", u:"Animal Models", type:"mcq",
    q:"The 3Rs principle in animal research stands for:",
    hint:"replacement: الاستبدال · reduction: التقليل · refinement: التحسين",
    opts:[
      "A. Recruit, Randomise, Report.",
      "B. Replacement, Reduction, Refinement.",
      "C. Reliability, Reproducibility, Rigour.",
      "D. Review, Revise, Resubmit."],
    a:1,
    right:"Correct. The 3Rs are Replacement, Reduction, and Refinement.",
    wrong:"The correct answer is B: Replacement (use alternatives), Reduction (fewer animals), Refinement (reduce suffering)." },

  { form:"practice", u:"Animal Models", type:"mcq",
    q:"Which animal model has digestive physiology similar to humans, making it ideal for gut microbiome and absorption studies?",
    hint:"digestive physiology: الفسيولوجيا الهضمية · gut microbiome: ميكروبيوم الأمعاء · pigs: الخنازير",
    opts:["A. Zebrafish.","B. Drosophila (fruit flies).","C. Pigs.","D. Primates."],
    a:2,
    right:"Correct. Pigs have human-like digestive physiology, useful for gut and absorption research.",
    wrong:"The correct answer is C, pigs. Zebrafish and Drosophila suit metabolic/genetic pathway work, and primates are reserved for rare specialised cases." },

  { form:"practice", u:"Animal Models", type:"tf",
    q:"All findings from animal studies generalise directly to humans without caution.",
    hint:"generalise: تُعمَّم · species differences: الفروق بين الأنواع · caution: حذر",
    a:false,
    right:"Correct. Species differences mean animal data must be translated to humans carefully — not all findings generalise.",
    wrong:"This is False. Because of species differences and dosing issues, animal findings must be translated to humans cautiously." },

  { form:"practice", u:"Animal Models", type:"mcq",
    q:"Animal models are described as particularly useful for which stage of research?",
    hint:"mechanistic: آلِيّ · dose-response: الجرعة-الاستجابة · hypotheses: الفرضيات",
    opts:[
      "A. Late-stage policy implementation.",
      "B. Early-stage mechanistic research and testing dose-response relationships.",
      "C. Final journal peer review.",
      "D. Marketing of supplements."],
    a:1,
    right:"Correct. Animal models suit early-stage mechanistic work, dose-response testing, and hypothesis generation for human trials.",
    wrong:"The correct answer is B. Their strength is early mechanistic research, dose-response testing, and generating hypotheses for human trials." },

  /* ---------- Topic: Study Designs ---------- */

  { form:"practice", u:"Study Designs", type:"mcq",
    q:"Which feature distinguishes EXPERIMENTAL from OBSERVATIONAL studies?",
    hint:"experimental: تجريبي · observational: رصدي · control over exposure: التحكم في التعرّض",
    opts:[
      "A. Experimental studies never use a control group.",
      "B. In experimental studies the researcher controls/assigns the exposure.",
      "C. Observational studies always infer causality strongly.",
      "D. Observational studies require randomisation."],
    a:1,
    right:"Correct. In experimental designs (e.g., RCTs) the researcher manipulates/assigns the exposure; in observational designs they only observe.",
    wrong:"The correct answer is B. The defining difference is control over exposure: experimental = researcher assigns it; observational = researcher only observes. Causal inference is strongest in RCTs, not observational designs." },

  { form:"practice", u:"Study Designs", type:"mcq",
    q:"A study that starts with the OUTCOME and looks back for exposure history, and is efficient for rare diseases, is a:",
    hint:"outcome: النتيجة · looks back: ينظر إلى الوراء · case-control: الحالة-الشاهد · recall bias: تحيز التذكّر",
    opts:["A. Cohort study.","B. Cross-sectional study.","C. Case-control study.","D. Randomized controlled trial."],
    a:2,
    right:"Correct. A case-control study begins with cases (outcome) and looks back at exposures; it is efficient for rare diseases but prone to recall bias.",
    wrong:"The correct answer is C, case-control. A cohort starts with exposure and follows forward, cross-sectional is a snapshot, and an RCT assigns the intervention." },

  { form:"practice", u:"Study Designs", type:"mcq",
    q:"A study tracks dairy intake and the incidence of osteoporosis over 10 years. This is a:",
    hint:"tracks over time: يتتبع عبر الزمن · incidence: حدوث/الإصابة · cohort study: دراسة الأتراب",
    opts:["A. Case-control study.","B. Cohort study.","C. Cross-sectional study.","D. Case series."],
    a:1,
    right:"Correct. Following an exposed group forward over time to observe outcomes is a cohort study.",
    wrong:"The correct answer is B, cohort. It starts with exposure (dairy intake) and follows participants forward to measure outcome incidence (osteoporosis)." },

  { form:"practice", u:"Study Designs", type:"mcq",
    q:"Which design is the GOLD STANDARD for establishing causality, because randomisation minimises bias?",
    hint:"gold standard: المعيار الذهبي · causality: السببية · randomisation: التوزيع العشوائي",
    opts:["A. Cross-sectional study.","B. Case series.","C. Randomized controlled trial.","D. Narrative review."],
    a:2,
    right:"Correct. The RCT is the gold standard for causal inference; randomisation balances confounders.",
    wrong:"The correct answer is C, the RCT. Randomisation minimises bias and supports causal inference, which observational designs and reviews cannot match." },

  { form:"practice", u:"Study Designs", type:"mcq",
    q:"\"What is the prevalence of vitamin D deficiency in Saudi adults?\" is best answered by which design?",
    hint:"prevalence: معدّل الانتشار · snapshot: لقطة زمنية · cross-sectional: مقطعي",
    opts:["A. Cross-sectional study.","B. Cohort study.","C. Case-control study.","D. RCT."],
    a:0,
    right:"Correct. Prevalence questions are answered by a cross-sectional (snapshot) design.",
    wrong:"The correct answer is A, cross-sectional. Prevalence is a snapshot measure, so a cross-sectional survey is the right design." },

  { form:"practice", u:"Study Designs", type:"tf",
    q:"A limitation of the cross-sectional design is temporal ambiguity — it cannot establish whether exposure preceded outcome.",
    hint:"temporal ambiguity: الغموض الزمني · preceded: سبق · causality: السببية",
    a:true,
    right:"Correct. Because exposure and outcome are measured at the same time, cross-sectional studies cannot establish temporality or causality.",
    wrong:"This is True. Measuring exposure and outcome simultaneously creates temporal ambiguity, so causality cannot be inferred." },

  /* ---------- Topic: Epidemiological Measures ---------- */

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"Which measure is the proportion of a population that has a condition AT A SPECIFIC TIME?",
    hint:"proportion: نسبة · at a specific time: في وقت محدد · prevalence: الانتشار",
    opts:["A. Incidence.","B. Prevalence.","C. Hazard ratio.","D. Attack rate."],
    a:1,
    right:"Correct. Prevalence is the proportion with the condition at a given time.",
    wrong:"The correct answer is B, prevalence. Incidence counts new cases over a period; prevalence is existing cases at a time point." },

  { form:"practice", u:"Epidemiological Measures", type:"fill",
    q:"On 1 March you test 1,000 adults and 280 have vitamin D deficiency. The point prevalence is ____ % (number only).",
    hint:"point prevalence: الانتشار اللحظي · 280 / 1000 × 100",
    accept:["28","28%","٢٨"],
    right:"Correct — 28%. Point prevalence = 280 / 1,000 × 100 = 28%.",
    wrong:"The answer is 28%. Point prevalence = cases / population × 100 = 280 / 1,000 × 100 = 28%." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"Twenty anaemic adults start oral iron; over 4 weeks, 3 develop new nausea. The cumulative incidence is:",
    hint:"cumulative incidence: الإصابة التراكمية · new cases: حالات جديدة · 3 / 20 × 100",
    opts:["A. 3%.","B. 15%.","C. 20%.","D. 30%."],
    a:1,
    right:"Correct. Cumulative incidence = new cases / population at risk = 3/20 × 100 = 15%.",
    wrong:"The correct answer is B, 15%. Cumulative incidence = 3 new cases ÷ 20 at risk × 100 = 15% over 4 weeks." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"At a dinner, 80 people ate shawarma and 56 became ill. What is the attack rate for shawarma?",
    hint:"attack rate: معدّل الإصابة (في تفشٍّ) · 56 / 80",
    opts:["A. 56%.","B. 70%.","C. 80%.","D. 10%."],
    a:1,
    right:"Correct. Attack rate = 56 / 80 = 70%.",
    wrong:"The correct answer is B, 70%. Attack rate = ill ÷ exposed = 56 / 80 = 70%." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"In a cohort, risk in the probiotic group is 0.10 and in the control group 0.20. The Relative Risk (RR) is:",
    hint:"relative risk: الخطر النسبي · ratio: نسبة · 0.10 ÷ 0.20",
    opts:["A. 0.5.","B. 2.0.","C. 0.10.","D. 0.30."],
    a:0,
    right:"Correct. RR = risk in exposed ÷ risk in unexposed = 0.10 / 0.20 = 0.5 (50% lower risk).",
    wrong:"The correct answer is A, 0.5. RR = 0.10 ÷ 0.20 = 0.5, meaning the probiotic group was half as likely to get diarrhoea." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"Which measure of association is the standard choice for a CASE-CONTROL study?",
    hint:"case-control: الحالة-الشاهد · odds ratio: نسبة الأرجحية",
    opts:["A. Relative Risk.","B. Risk Difference.","C. Odds Ratio.","D. Hazard Ratio."],
    a:2,
    right:"Correct. The odds ratio (OR) is the standard measure for case-control studies.",
    wrong:"The correct answer is C, the Odds Ratio. RR and RD suit cohorts/RCTs, and the HR is for time-to-event (survival) data." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"A Relative Risk of exactly 1.0 indicates:",
    hint:"RR = 1 → no association · increases risk: يزيد الخطر · protective: واقٍ",
    opts:[
      "A. The exposure increases risk.",
      "B. No association between exposure and outcome.",
      "C. The exposure is protective.",
      "D. The study is invalid."],
    a:1,
    right:"Correct. RR = 1 means no association; RR > 1 increases risk and RR < 1 is protective.",
    wrong:"The correct answer is B. An RR of 1 means the risk is equal in both groups — no association. Above 1 = increased risk; below 1 = protective." },

  { form:"practice", u:"Epidemiological Measures", type:"mcq",
    q:"Which measure is used for TIME-TO-EVENT (survival) data and reflects how fast events occur?",
    hint:"time-to-event: الزمن حتى وقوع الحدث · survival analysis: تحليل البقاء · hazard ratio: نسبة الخطر الآني",
    opts:["A. Odds Ratio.","B. Prevalence Ratio.","C. Hazard Ratio.","D. Risk Difference."],
    a:2,
    right:"Correct. The Hazard Ratio (HR) compares the speed/rate of events over time (survival analysis, Cox regression).",
    wrong:"The correct answer is C, the Hazard Ratio. The HR is for time-to-event data and reflects the relative rate at which events happen." },

  /* ---------- Topic: Sampling, Sample Size & Bias ---------- */

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"In which sampling method does every individual have a KNOWN, NON-ZERO chance of selection?",
    hint:"known chance: احتمال معروف · probability sampling: المعاينة الاحتمالية",
    opts:["A. Convenience sampling.","B. Probability sampling.","C. Purposive sampling.","D. Snowball sampling."],
    a:1,
    right:"Correct. Probability sampling gives each individual a known, non-zero chance of being selected.",
    wrong:"The correct answer is B, probability sampling. Convenience, purposive, and snowball are non-probability methods with unknown selection probabilities." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"Dividing the population into subgroups (e.g., age bands) and randomly sampling within each is called:",
    hint:"subgroups/strata: الطبقات · stratified sampling: المعاينة الطبقية · representativeness: التمثيل",
    opts:["A. Cluster sampling.","B. Systematic sampling.","C. Stratified sampling.","D. Snowball sampling."],
    a:2,
    right:"Correct. Stratified sampling divides the population into strata then samples randomly within each, improving representativeness.",
    wrong:"The correct answer is C, stratified sampling. Cluster sampling selects whole groups, and systematic sampling takes every kth individual." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"Randomly selecting whole schools and then studying all children within them is an example of:",
    hint:"clusters: عناقيد · geographically dispersed: متفرّق جغرافياً · cluster sampling: المعاينة العنقودية",
    opts:["A. Stratified sampling.","B. Cluster sampling.","C. Simple random sampling.","D. Purposive sampling."],
    a:1,
    right:"Correct. Selecting groups (clusters) such as schools is cluster sampling — cost-effective for dispersed populations.",
    wrong:"The correct answer is B, cluster sampling. Whole groups (clusters) are randomly selected, then individuals within them are studied." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"A study uses too small a sample. Which problem is MOST likely?",
    hint:"underpowered: ناقص القوة · Type II error: خطأ من النوع الثاني · detect real effects: كشف الآثار الحقيقية",
    opts:[
      "A. It becomes underpowered, increasing Type II error and missing real effects.",
      "B. It always wastes resources.",
      "C. It guarantees statistical significance.",
      "D. It removes the need for ethics approval."],
    a:0,
    right:"Correct. Too small a sample is underpowered: it raises Type II error and may miss true effects.",
    wrong:"The correct answer is A. An undersized sample is underpowered (more Type II error). Oversized samples waste resources — the opposite problem." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"In a sample-size calculation, what does statistical power (1−β) commonly equal?",
    hint:"power: القوة الإحصائية · commonly 80% · significance level α: مستوى الدلالة",
    opts:["A. 5%.","B. 50%.","C. 80%.","D. 100%."],
    a:2,
    right:"Correct. Power is commonly set at 80% (sometimes 90%).",
    wrong:"The correct answer is C, 80%. Power (1−β) is conventionally 80% or 90%; α (significance) is usually 5%." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"In a case-control study, differential accuracy of participants' memory of past diet is which bias?",
    hint:"recall bias: تحيز التذكّر · differential memory: اختلاف دقة التذكّر",
    opts:["A. Selection bias.","B. Recall bias.","C. Observer bias.","D. Confounding."],
    a:1,
    right:"Correct. Recall bias is differential memory accuracy, a classic threat in case-control studies.",
    wrong:"The correct answer is B, recall bias. Selection bias concerns who is enrolled, observer bias concerns the researcher's expectations, and confounding is a third-variable distortion." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"mcq",
    q:"Coffee appears linked to heart disease, but smokers drink more coffee AND smoking causes heart disease. Smoking here is a:",
    hint:"confounder: عامل مُربِك · third variable: متغير ثالث · distortion: تشويه",
    opts:["A. Mediator.","B. Confounder.","C. Outcome.","D. Random error."],
    a:1,
    right:"Correct. Smoking is a confounder — a third variable related to both the exposure and the outcome that distorts the association.",
    wrong:"The correct answer is B, a confounder. It is linked to both coffee drinking and heart disease, distorting the apparent association. Control it via randomisation, restriction, matching, stratification, or regression." },

  { form:"practice", u:"Sampling, Sample Size & Bias", type:"tf",
    q:"Probability sampling generally provides stronger external validity than non-probability sampling.",
    hint:"external validity: الصلاحية الخارجية · generalizability: قابلية التعميم",
    a:true,
    right:"Correct. Probability sampling improves representativeness and therefore external validity.",
    wrong:"This is True. Probability sampling yields more representative samples and stronger external validity; non-probability sampling suits exploratory/qualitative work." },

  /* ---------- Topic: Data Collection & Questionnaires ---------- */

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"Which dietary assessment method captures HABITUAL intake and is cost-effective for large epidemiological studies?",
    hint:"habitual intake: الاستهلاك المعتاد · food frequency questionnaire (FFQ): استبيان تكرار تناول الطعام",
    opts:[
      "A. 24-hour dietary recall.",
      "B. Weighed food record.",
      "C. Food Frequency Questionnaire (FFQ).",
      "D. Direct clinical examination."],
    a:2,
    right:"Correct. The FFQ captures habitual intake and is cost-effective for large studies and chronic-disease research.",
    wrong:"The correct answer is C, the FFQ. A 24-hour recall captures short-term detail, and weighed records are precise but high-burden; the FFQ is best for habitual, large-scale assessment." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"A key LIMITATION of the 24-hour dietary recall is that it:",
    hint:"limitation: قيد · relies on memory: يعتمد على الذاكرة · recall bias: تحيز التذكّر",
    opts:[
      "A. Requires high literacy.",
      "B. Relies on memory and a single day may not represent usual intake.",
      "C. Always alters eating behaviour.",
      "D. Cannot capture quantitative intake."],
    a:1,
    right:"Correct. The 24-hour recall relies on memory (recall bias) and one day may not reflect usual intake — so multiple non-consecutive days are recommended.",
    wrong:"The correct answer is B. Its limitations are memory reliance and that a single day may not be typical. It actually has low literacy demands and does capture quantitative detail." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"Which domain of nutrition data includes serum vitamin D and urinary sodium?",
    hint:"biochemical: كيميائي حيوي · biomarkers: مؤشرات حيوية · serum: مصل الدم",
    opts:["A. Anthropometric.","B. Biochemical.","C. Clinical.","D. Lifestyle and behavioural."],
    a:1,
    right:"Correct. Biochemical data are laboratory biomarkers from blood, urine, or saliva (e.g., serum vitamin D).",
    wrong:"The correct answer is B, biochemical. Anthropometric = body measurements, clinical = examination/diagnosis, lifestyle = behaviour such as activity and sleep." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"\"Do you eat fruits and exercise regularly?\" is a flawed survey item because it is:",
    hint:"double-barrelled: سؤال مزدوج · asks two things at once: يسأل عن أمرين معاً",
    opts:[
      "A. A leading question.",
      "B. A double-barrelled question.",
      "C. An open-ended question.",
      "D. A Likert item."],
    a:1,
    right:"Correct. It is double-barrelled — it asks about two different things (fruit AND exercise) in one item.",
    wrong:"The correct answer is B, double-barrelled. It bundles two questions together, so a single answer is ambiguous. A leading question pushes a particular answer; this one does not." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"Which statistic assesses the INTERNAL CONSISTENCY (reliability) of a questionnaire section, with >0.7 considered acceptable?",
    hint:"internal consistency: الاتساق الداخلي · reliability: الثبات · Cronbach's alpha: ألفا كرونباخ",
    opts:["A. Content Validity Index.","B. Cronbach's alpha.","C. Pearson's r.","D. Cohen's d."],
    a:1,
    right:"Correct. Cronbach's alpha measures internal consistency; >0.7 is acceptable.",
    wrong:"The correct answer is B, Cronbach's alpha. The Content Validity Index assesses content validity, Pearson's r measures correlation, and Cohen's d is an effect size." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"tf",
    q:"Test–retest reliability is assessed by administering the questionnaire to the same participants twice (e.g., two weeks apart) and comparing results.",
    hint:"test–retest: الاختبار وإعادة الاختبار · stability over time: الثبات عبر الزمن",
    a:true,
    right:"Correct. Test–retest reliability checks stability over time, usually with a ~two-week gap, using a correlation coefficient (r ≥ 0.7 is good).",
    wrong:"This is True. Test–retest reliability re-administers the tool to the same people after a gap and compares results to judge stability." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"The translation / back-translation procedure is used mainly to ensure:",
    hint:"back-translation: الترجمة العكسية · cultural adaptation: التكييف الثقافي · linguistic accuracy: الدقة اللغوية",
    opts:[
      "A. Statistical significance.",
      "B. Linguistic accuracy and cultural adaptation across languages.",
      "C. A larger sample size.",
      "D. Faster data entry."],
    a:1,
    right:"Correct. Translation/back-translation safeguards linguistic accuracy when adapting a tool to another language/culture.",
    wrong:"The correct answer is B. Back-translation compares a re-translated version against the original to ensure linguistic accuracy and cultural adaptation." },

  { form:"practice", u:"Data Collection & Questionnaires", type:"mcq",
    q:"In data management, performing a 'double-entry' of paper forms primarily aims to:",
    hint:"double-entry: الإدخال المزدوج · transcription errors: أخطاء النسخ",
    opts:[
      "A. Increase the sample size.",
      "B. Minimise transcription (data-entry) errors.",
      "C. Replace informed consent.",
      "D. Improve external validity."],
    a:1,
    right:"Correct. Double-entry of paper forms minimises transcription errors.",
    wrong:"The correct answer is B. Entering data twice and comparing catches transcription errors; it does not change sample size, consent, or external validity." },

  /* ---------- Topic: Statistics in Nutrition Research ---------- */

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which measure of central tendency is the arithmetic average and is sensitive to extreme values?",
    hint:"central tendency: النزعة المركزية · arithmetic average: المتوسط الحسابي · sensitive: حسّاس",
    opts:["A. Median.","B. Mode.","C. Mean.","D. Interquartile range."],
    a:2,
    right:"Correct. The mean is the arithmetic average and is pulled by extreme values.",
    wrong:"The correct answer is C, the mean. The median is the middle ordered value (better for skewed data), the mode is the most frequent value, and the IQR is a spread measure." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which measure of dispersion is ROBUST to outliers because it describes the spread of the middle 50% of data?",
    hint:"dispersion: التشتت · robust to outliers: مقاوم للقيم الشاذة · interquartile range (IQR): المدى الربيعي",
    opts:["A. Range.","B. Interquartile range (IQR).","C. Standard deviation.","D. Mean."],
    a:1,
    right:"Correct. The IQR describes the middle 50% of values and is robust to outliers.",
    wrong:"The correct answer is B, the IQR. The range and standard deviation are both affected by extreme values; the mean is a central-tendency measure, not dispersion." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"In a perfectly NORMAL distribution, the relationship between mean and median is:",
    hint:"normal distribution: التوزيع الطبيعي · symmetrical: متماثل · mean ≈ median",
    opts:[
      "A. Mean is much greater than median.",
      "B. Mean is much less than median.",
      "C. Mean is approximately equal to median.",
      "D. There is no median in a normal distribution."],
    a:2,
    right:"Correct. A normal distribution is symmetrical, so mean ≈ median (≈ mode).",
    wrong:"The correct answer is C. In a symmetrical normal curve, mean ≈ median ≈ mode. Large differences between them indicate skew." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"A 95% confidence interval is best described as:",
    hint:"confidence interval (CI): فترة الثقة · plausible values: قيم محتملة · population parameter: معلمة المجتمع",
    opts:[
      "A. The exact true value of the population parameter.",
      "B. A range of plausible values for the population parameter.",
      "C. The probability that the null hypothesis is true.",
      "D. The sample size needed for the study."],
    a:1,
    right:"Correct. A CI gives a range of plausible values for the population parameter (commonly at 95%).",
    wrong:"The correct answer is B. A confidence interval is a plausible range for the population parameter, reflecting estimation uncertainty — not the exact value or a hypothesis probability." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"In hypothesis testing, the null hypothesis (H₀) typically states that:",
    hint:"null hypothesis: الفرضية الصفرية · no effect/difference: لا أثر/لا فرق",
    opts:[
      "A. There is a strong effect or difference.",
      "B. There is no effect or difference.",
      "C. The sample is biased.",
      "D. The p-value is below 0.05."],
    a:1,
    right:"Correct. H₀ states there is no effect or difference; H₁ states there is one.",
    wrong:"The correct answer is B. The null hypothesis (H₀) asserts no effect/difference; the alternative (H₁) claims an effect exists." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Using the conventional α = 0.05, a result with p = 0.03 means you should:",
    hint:"p-value: القيمة الاحتمالية · reject H₀: نرفض الفرضية الصفرية · statistically significant: ذو دلالة إحصائية",
    opts:[
      "A. Fail to reject H₀ (not significant).",
      "B. Reject H₀ (statistically significant).",
      "C. Increase the sample size before deciding.",
      "D. Conclude the result is certainly clinically important."],
    a:1,
    right:"Correct. p = 0.03 is ≤ 0.05, so you reject H₀ — the result is statistically significant.",
    wrong:"The correct answer is B. Since p (0.03) ≤ α (0.05), you reject H₀. Note statistical significance does not guarantee clinical importance — report effect size too." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which correlation coefficient is PARAMETRIC and used for two continuous, normally distributed variables?",
    hint:"parametric: معلمي · continuous: مستمر · Pearson's r: معامل بيرسون",
    opts:["A. Spearman's rho.","B. Kendall's tau.","C. Pearson's r.","D. Cronbach's alpha."],
    a:2,
    right:"Correct. Pearson's r is parametric, for linear relationships between normally distributed continuous variables.",
    wrong:"The correct answer is C, Pearson's r. Spearman's rho and Kendall's tau are non-parametric; Cronbach's alpha measures reliability, not correlation." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"tf",
    q:"A strong correlation between two variables proves that one causes the other.",
    hint:"correlation: الارتباط · causation: السببية · spurious: زائف",
    a:false,
    right:"Correct. Correlation ≠ causation; a strong correlation can arise from confounding or chance (spurious correlation).",
    wrong:"This is False. Correlation does not prove causation — the association may be confounded, spurious, or coincidental." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Which test is appropriate for comparing a categorical outcome between two groups (e.g., proportion deficient in men vs women)?",
    hint:"categorical: فئوي · chi-square test: اختبار مربع كاي · proportions: النسب",
    opts:["A. Independent-samples t-test.","B. Pearson correlation.","C. Chi-square test.","D. Paired-samples t-test."],
    a:2,
    right:"Correct. The chi-square test compares categorical data (proportions) across groups.",
    wrong:"The correct answer is C, chi-square. t-tests compare means of continuous data, and Pearson correlation measures linear association between two continuous variables." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"To compare the MEAN calcium intake between an independent group of men and women, the correct test is:",
    hint:"compare means: مقارنة المتوسطات · independent groups: مجموعتان مستقلتان · independent-samples t-test: اختبار t للعينات المستقلة",
    opts:[
      "A. Paired-samples t-test.",
      "B. Independent-samples t-test.",
      "C. Chi-square test.",
      "D. Spearman's rho."],
    a:1,
    right:"Correct. Two independent groups + a continuous outcome (means) → independent-samples t-test.",
    wrong:"The correct answer is B, the independent-samples t-test. A paired t-test is for the same people measured twice (e.g., pre/post), and chi-square is for categorical data." },

  { form:"practice", u:"Statistics in Nutrition Research", type:"mcq",
    q:"Comparing participants' BMI BEFORE and AFTER an intervention in the SAME people calls for which test?",
    hint:"before and after: قبل وبعد · same people: نفس الأشخاص · paired-samples t-test: اختبار t للعينات المزدوجة",
    opts:[
      "A. Independent-samples t-test.",
      "B. One-way ANOVA across three groups.",
      "C. Paired-samples t-test.",
      "D. Chi-square test."],
    a:2,
    right:"Correct. Pre/post measurements on the same participants are analysed with a paired-samples t-test.",
    wrong:"The correct answer is C, the paired-samples t-test, because the two measurements come from the same individuals. Independent t-tests and ANOVA compare separate groups." },

];

