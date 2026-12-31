export const site = {
  name: 'Anesu Rirwa',
  role: 'AI & Machine Learning Engineer',
  url: 'https://anesu.kordeldata.com',
  email: 'anesurirwa@outlook.com',
  location: 'Harare, Zimbabwe',
  cv: '/Anesu_Rirwa_CV.pdf',
};

export const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Work', href: '/#work' },
  { name: 'Expertise', href: '/#expertise' },
  { name: 'Contact', href: '/#contact' },
];

export const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/anesurirwa/' },
  { name: 'GitHub', url: 'https://github.com/anesu-rirwa' },
  { name: 'Tableau', url: 'https://public.tableau.com/app/profile/anesu.rirwa/vizzes' },
  { name: 'Email', url: `mailto:${site.email}` },
];

export const stats = [
  { value: '70%', label: 'less manual data preparation after automating mine tracking' },
  { value: '~2,000', label: 'daily records in the mine’s first structured dataset, built from paper and Word files' },
  { value: '3', label: 'subsidiaries run on one ERP I designed and built' },
  { value: '4+ yrs', label: 'shipping software, from websites to data platforms' },
];

export const experience = [
  {
    company: 'Munisa Resources',
    url: 'https://munisaresources.com',
    about: 'Mining and infrastructure group, Harare',
    roles: [
      {
        title: 'Data Scientist',
        period: 'Nov 2025 — Present',
        points: [
          'Tested ridge regression, random forest and XGBoost to forecast gold per milling run; found a simple rule more reliable on the limited data, and set out what data to collect next.',
          'Own the technology stack and roadmap for the group and its three subsidiaries, from architecture through deployment and support.',
          'Designed and built MRIS, a full-stack ERP for group-wide mining and corporate operations, with AI-driven reporting that parses daily shift inputs and forecasts operational trends.',
          'Launched DealRoom, a marketplace connecting mineral claim holders with buyers and investors, with NDA-gated title details.',
          'Produce weekly, monthly and board-level reporting on operations, production and market trends.',
        ],
      },
      {
        title: 'Data Analyst',
        period: 'Jul 2025 — Oct 2025',
        points: [
          'Built the mine’s first structured dataset from paper logbooks and Word reports, tracked in Excel and Power BI.',
          'Automated tracking of explosives usage, production output and labour metrics, cutting manual data preparation by 70%.',
        ],
      },
    ],
  },
  {
    company: 'Kordel Data',
    url: 'https://kordeldata.com',
    about: 'Independent data & AI engineering practice',
    roles: [
      {
        title: 'Founder & Principal Consultant',
        period: 'Jan 2026 — Present',
        points: [
          'Maphompe Minerals: designed a structured data capture system from scratch and deployed live dashboards for day-to-day operational visibility.',
          'Capital Physiotherapy: building the clinic’s website and patient records and bookings system, designed to comply with Zimbabwe’s Cyber and Data Protection Act.',
        ],
      },
    ],
  },
  {
    company: 'Gifted Community Organisation',
    about: 'Non-profit, Harare',
    roles: [
      {
        title: 'Data Analyst & Software Engineer',
        period: 'Sep 2024 — Jun 2025',
        points: [
          'Built the organisation’s website to improve donor visibility, engagement and transparency.',
          'Researched funding models and resource allocation to guide growth and financial planning.',
        ],
      },
    ],
  },
  {
    company: 'Webgems',
    about: 'Web & mobile studio, Harare',
    roles: [
      {
        title: 'Software Engineer Intern',
        period: 'Aug 2022 — Aug 2023',
        points: [
          'Built responsive websites and cross-platform mobile apps with React, WordPress and Ionic.',
          'Wrote tutorials and onboarding documentation for new team members and users.',
        ],
      },
    ],
  },
];

// Only projects with a public link are shown. Internal work (MRIS, ore-grade model,
// production forecasting) is described under Experience instead.
// Projects with a `notebook` get their own page at /notebooks/[slug], rendered from
// public/notebooks/<notebook> with the outputs from its last run. Add `repo` once the
// notebook has a public GitHub repository. Optional overrides: `blurb` (Selected work card
// text, defaults to `description`), `caption` (notebook caption before the data line) and
// `metaDescription` (search and social description, defaults to `description`) and `next`
// (slug of the next notebook to link to, defaults to the next one in this list).
export const projects = [
  {
    title: 'Healthcare Claims Fraud: Red-Flag Analysis',
    kind: 'Forensic analytics · Health',
    description:
      'I tested six red flags on 558,211 US Medicare claims from 5,410 providers, the way a medical aid’s forensic team would. For each test I measured how often the providers it catches are labelled fraud, against a 9.4% base rate. Duplicate claims, very long hospital stays and several claims for one patient on the same day all point clearly at fraud. Two were weak or no better than random. The biggest billers beat every single flag, so I judge each flag against that and combine the flags into a simple risk score.',
    blurb: 'Six forensic red-flag tests on 558,211 medical claims, judged against a 9.4% fraud base rate.',
    metaDescription:
      'Forensic red-flag analysis of 558,211 US Medicare claims: which fraud tests point at fraud, which are noise, and how combining them ranks providers for investigation.',
    result: 'Duplicate claims 7.5x the base rate · 3 red flags, 75% fraud',
    tags: ['Python', 'pandas', 'Forensic analytics', 'Red-flag testing'],
    caption: 'Shown with outputs from its last run.',
    data: 'Healthcare Provider Fraud Detection Analysis (US Medicare claims, public on Kaggle, 5,410 providers)',
    slug: 'healthcare-claims-fraud-red-flags',
    notebook: 'healthcare-claims-fraud-red-flag-analysis.ipynb',
  },
  {
    title: 'Healthcare Claims Fraud: Ranking Providers by Risk',
    kind: 'Machine learning · Health',
    description:
      'A fraud team can’t check every provider, so I built models that rank them by risk and judged them on what investigators would actually find. XGBoost catches 72% of the fraud in the top 10% of its list, ahead of logistic regression and an Isolation Forest. But ranking providers by how much they were paid already catches 68%, and that small gap is the honest headline. I use SHAP to show why each provider is flagged, because investigators need reasons, not just scores.',
    blurb: 'XGBoost and SHAP rank providers for investigation; 72% of fraud found in the top 10%.',
    metaDescription:
      'Ranking healthcare providers by fraud risk with XGBoost and SHAP, tested against a simple billing-volume rule on 5,410 US Medicare providers.',
    result: '72% of fraud caught in the top 10% · 43 of the first 50 flagged are fraud',
    tags: ['Python', 'XGBoost', 'SHAP', 'Isolation Forest'],
    caption: 'Shown with outputs from its last run.',
    data: 'Healthcare Provider Fraud Detection Analysis (US Medicare claims, public on Kaggle, 5,410 providers)',
    slug: 'healthcare-claims-fraud-risk-model',
    next: 'chronic-kidney-disease-prediction',
    notebook: 'healthcare-claims-fraud-ranking-providers-by-risk.ipynb',
  },
  {
    title: 'Shona Next-Word Prediction',
    kind: 'NLP · African languages',
    description:
      'A next-word prediction model for Shona, a low-resource African language. I built a Shona text corpus from PDF documents, cleaned and tokenised it, and trained word embeddings on it with Word2Vec. I compared two bidirectional LSTM models, one learning its own embeddings and one using the Word2Vec embeddings, and kept the one with lower validation loss. Given five Shona words, the model suggests the words that come next.',
    result: 'Own Shona corpus · two BiLSTMs compared',
    tags: ['Python', 'TensorFlow/Keras', 'BiLSTM', 'Word2Vec'],
    slug: 'shona-next-word-prediction',
    notebook: 'Shona_Next_Word_Prediction.ipynb',
  },
  {
    title: 'FIFA World Cup 2026 Match Prediction',
    kind: 'Machine learning · Sports analytics',
    description:
      'XGBoost models that predict international football matches, covering the result, goals, both teams scoring, corners and cards, trained on 7,900 matches from 2002 to 2026. I found and removed a data leak that had been inflating accuracy, tested on the most recent 20% of matches, and calibrated the probabilities. The result model reaches 59.9% accuracy against a 47.5% always-home-win baseline. I benchmarked it against bookmaker odds, which it does not yet beat, and set out the next features to close that gap.',
    result: '59.9% accuracy vs 47.5% baseline',
    tags: ['Python', 'XGBoost', 'Probability calibration', 'Time-based validation'],
    slug: 'fifa-world-cup-2026-match-prediction',
    notebook: 'FIFA_World_Cup_2026_Match_Prediction.ipynb',
  },
  {
    title: 'Chronic Kidney Disease Prediction',
    kind: 'Machine learning · Health',
    description:
      'A classification model that identifies chronic kidney disease from routine clinical measurements, trained on 400 patients with 24 measurements each. I found and removed two leaks: row IDs that were sorted by diagnosis, and missing tests that on their own predicted the label with 79% accuracy. I then cut the model down to four routine tests: haemoglobin, serum creatinine, urine specific gravity and urine albumin. On 100 held-out patients it reached 97% accuracy and caught 96.8% of CKD cases, with recall as the key metric because a missed patient is the costly error.',
    result: '97% accuracy · 96.8% recall with 4 tests',
    tags: ['Python', 'scikit-learn', 'Logistic regression', 'Leakage checks'],
    data: 'UCI Chronic Kidney Disease dataset (public on Kaggle), 400 patients',
    slug: 'chronic-kidney-disease-prediction',
    notebook: 'Chronic_Kidney_Disease_Prediction.ipynb',
  },
  {
    title: 'Loan Approval Prediction',
    kind: 'Machine learning · Finance',
    description:
      'A model that predicts whether a home-loan application is approved, trained on 614 labelled applications. I filled missing values inside the modelling pipeline so no test data leaked into training, and compared logistic regression, random forest and XGBoost against two baselines: always approving, and a one-line credit-history rule. Logistic regression reached 85.4% accuracy and ROC-AUC 0.86 on the held-out test set. The rule matches it on accuracy, so the model’s real value is a probability score for ranking applications for review.',
    result: '85.4% accuracy · ROC-AUC 0.86',
    tags: ['Python', 'scikit-learn', 'Logistic regression', 'XGBoost'],
    data: 'Loan Prediction dataset, Dream Housing Finance (public on Kaggle), 614 applications',
    slug: 'loan-approval-prediction',
    notebook: 'Loan_Approval_Prediction.ipynb',
  },
  {
    title: 'Customer Churn Prediction',
    kind: 'Machine learning · Customer analytics',
    description:
      'A model that predicts which subscription customers will leave, trained on 64,374 customers. Tree models scored close to 100% against 83% for logistic regression, so I tested whether that was believable: a single decision tree with 10 levels of rules reaches 99.8%, which shows the labels are rule-generated and the score would not carry over to real customers. The notebook ends with retention triggers a team could act on: payments more than 20 days late (77% churn), five or more support calls (61%) and low usage (65%).',
    result: 'Sanity check exposed rule-generated labels',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'Decision trees'],
    data: 'Customer Churn Dataset (public on Kaggle), 64,374 customers',
    slug: 'customer-churn-prediction',
    notebook: 'Customer_Churn_Prediction.ipynb',
  },
  {
    title: 'Calorie Burn Prediction',
    kind: 'Machine learning · Health',
    description:
      'A regression model that predicts calories burned during exercise from gender, age, height, weight, duration, heart rate and body temperature, trained on 15,000 workout records. XGBoost reached R² = 0.999 with a mean error of 1.2 kcal on the test set, against R² = 0.969 for linear regression. The notebook includes an interactive predictor for new inputs.',
    result: 'R² 0.999 · 1.2 kcal mean error',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'Regression'],
    slug: 'calorie-burn-prediction',
    notebook: 'Calorie_Burn_Prediction.ipynb',
  },
  {
    title: 'Titanic Survival Prediction',
    kind: 'Machine learning · Classification',
    description:
      'A classification model that predicts which Titanic passengers survived from class, sex, age, fare and family size. I imputed missing ages, engineered a family-size feature, and compared logistic regression with a random forest. The random forest reached 83% accuracy on the test set.',
    result: '83% accuracy',
    tags: ['Python', 'scikit-learn', 'Random Forest', 'Logistic regression'],
    slug: 'titanic-survival-prediction',
    notebook: 'Titanic_Survival_Prediction.ipynb',
  },
  {
    title: 'ImariiMaCharges',
    kind: 'Web app · Fintech',
    description:
      'A web app that tells you what an EcoCash transaction will cost before you send it. I built the charge calculations from real EcoCash USD transaction SMS data, so the figures match what users are actually charged. Next, users will be able to compare charges across other wallets and banks, such as CABS and NMB.',
    tags: ['Web app', 'Data from SMS records', 'Kordel Data product'],
    link: 'https://imariimacharges.kordeldata.com',
  },
  {
    title: 'Stridetale (Beta)',
    kind: 'Web app · Health and fitness',
    description:
      'A running and lifting app that turns training into a journey. You pick a real finish line, and every logged run and lift moves you along the real road towards it, with Tsoko the monkey to chase on the way. It is phone-first and currently in beta testing.',
    tags: ['Web app', 'Gamification', 'Mobile-first', 'Kordel Data product'],
    link: 'https://stridetale.kordeldata.com',
  },
  {
    title: 'DealRoom',
    kind: 'Marketplace · Live',
    description:
      'Marketplace connecting Zimbabwean mineral claim holders with buyers and investors — confidential teaser listings, mandate registration and title details released only under NDA.',
    tags: ['Next.js', 'PostgreSQL', 'SEO'],
    link: 'https://dealroom.munisaresources.com',
  },
  {
    title: 'British Airways Reviews',
    kind: 'Dashboard',
    description:
      'Sentiment analysis of customer reviews in an interactive dashboard highlighting pain points and satisfaction trends.',
    tags: ['Tableau', 'Sentiment analysis'],
    link: 'https://public.tableau.com/app/profile/anesu.rirwa/viz/BritishAirwaysReviews_17398212926130/Dashboard',
  },
  {
    title: 'Netflix Content Trends',
    kind: 'Dashboard',
    description:
      'Interactive dashboard exploring how Netflix’s catalogue has shifted across genres, countries and release years.',
    tags: ['Tableau', 'Data visualisation'],
    link: 'https://public.tableau.com/app/profile/anesu.rirwa/viz/NetflixDashboard_17377463926360/Netflix',
  },
];

export const inProgress = [
  {
    title: 'Shona Language Model',
    kind: 'NLP · African languages',
    description:
      'Building on my Shona next-word prediction work. I am benchmarking how well current large language models understand and translate Shona, then fine-tuning an open-source multilingual model to improve its Shona, with native-speaker review of the results.',
  },
  {
    title: 'Zimbabwe Housing Market Analysis',
    kind: 'Data analysis · Machine learning',
    description:
      'Collecting property listings from Zimbabwean property sites to analyse how prices vary by city, suburb and property type. The listings will train a model that estimates a property’s price from its location, size and features.',
  },
];

export const services = [
  {
    title: 'Applied machine learning',
    description:
      'Prediction, forecasting and NLP models built on your own data, checked for leakage against honest baselines and put into production.',
  },
  {
    title: 'Data systems',
    description: 'Structured data capture, relational database design and ETL pipelines that replace paper and spreadsheets.',
  },
  {
    title: 'Business intelligence',
    description: 'Power BI and Tableau dashboards and board-ready reporting that people actually use every day.',
  },
  {
    title: 'Web applications',
    description: 'Production Next.js and TypeScript apps, from internal tools to public-facing marketplaces.',
  },
];

export const skills = [
  {
    group: 'Machine learning',
    items: ['scikit-learn', 'XGBoost', 'TensorFlow/Keras', 'PyTorch', 'NLP', 'Word2Vec', 'LSTMs', 'Random Forest', 'Logistic regression', 'Forecasting', 'Probability calibration', 'Model validation'],
  },
  { group: 'Programming', items: ['Python', 'TypeScript', 'SQL'] },
  { group: 'Data & BI', items: ['PostgreSQL', 'Supabase', 'ETL pipelines', 'Pandas', 'NumPy', 'Power BI', 'Tableau', 'Excel', 'SharePoint'] },
  { group: 'Software', items: ['Next.js', 'React', 'Flask', 'Git', 'SEO', 'WordPress', 'Ionic'] },
];

export const education = {
  school: 'University of Zimbabwe',
  degree: 'BSc (Hons) Artificial Intelligence and Machine Learning',
  detail: 'Upper Second Class (2.1) · Class Representative',
  period: '2020 — 2024',
  thesis:
    'Optimising customer service operations for SMEs and solopreneurs using AI and machine learning, including a Shona–English natural language processing component.',
};

export const certifications = [
  { name: 'Python for Data Science', issuer: 'IBM', status: '2025' },
  { name: 'Machine Learning Specialization', issuer: 'DeepLearning.AI and Stanford Online (Andrew Ng)', status: 'In progress' },
];

export const community = [
  { name: 'Uncommon.org', role: 'Volunteer mentor in programming and data science', period: '2023 — 2025' },
  { name: 'All In Open Source', role: 'All In Africa programme — hackathons and workshops', period: '2023 — 2024' },
];

export const languages = [
  { name: 'English', level: 'C1 (Duolingo 140)' },
  { name: 'Shona', level: 'Native' },
  { name: 'German', level: 'A2, studying B1' },
];
