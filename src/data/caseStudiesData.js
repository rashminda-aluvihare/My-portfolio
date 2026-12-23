// Structured Case Studies Data for Personal Portfolio Projects
import finbridgeImg from '../assets/projects/finbridge.png';
import fundManagementImg from '../assets/projects/fund_management.png';
import agronexaImg from '../assets/projects/agronexa.png';
import fixedDepositImg from '../assets/projects/fixed_deposit.png';
import loanSavingsImg from '../assets/projects/loan_savings.png';
import portfolioProjectImg from '../assets/projects/portfolioproject.jpg';
import vaduMaduwaImg from '../assets/projects/vadumaduwa.png';

export const caseStudiesData = {
  'finbridge': {
    id: 'finbridge',
    title: 'FinBridge – AI-Based Personal Financial Health & Loan Risk Assessment Platform',
    category: 'Web & FinTech / AI',
    subtitle: 'Empower your financial future with automated health scores, risk profiling, and AI recommendations.',
    date: 'AI FinTech Platform',
    image: finbridgeImg,
    github: 'https://github.com/rashminda-aluvihare/finbridge',
    demo: 'https://finbridge-xi.vercel.app',
    contribution: {
      title: 'BA & PM Delivery Leadership',
      description: 'I planned and delivered the project independently, translating financial-inclusion problems into clear user roles, system requirements, and a delivery plan. I designed an alternative credit-scoring model (300–850) and Grameen-style group-lending workflows, coordinated the build-out of multi-role dashboards (Borrower, Lender, Admin) with a trilingual LKR-based interface, and documented end-to-end processes for the digital wallet, loan marketplace, and EMI repayment tracking.'
    },
    problem: {
      title: 'The Challenge & Industry Problem',
      description: 'Micro-entrepreneurs, farmers, and low-income individuals in Sri Lanka have no formal credit records (CRIB scores), so banks systematically deny them affordable low-interest loans. Cut off from the formal financial system, they are pushed into the hands of predatory informal lenders charging exorbitant rates — a cycle that entrenches poverty and stifles entrepreneurship.',
      points: [
        'No Formal Credit Records: Micro-entrepreneurs and farmers lack CRIB scores, making them ineligible for any commercial bank loan regardless of actual repayment behaviour.',
        'Predatory Informal Lending: Without bank access, rural borrowers are forced to take high-interest informal loans from money-lenders, compounding financial vulnerability.',
        'Asymmetric & Incomplete Data: Financial institutions cannot assess risk for unbanked individuals — traditional credit bureaus hold no data on their financial behaviour, creating a blind spot that prevents fair evaluation.',
        'Language & Accessibility Barriers: Traditional banking portals have no Sinhala or Tamil language support and no mobile-friendly interfaces, further excluding rural communities from financial services.'
      ]
    },
    process: {
      title: 'AI Micro-Credit Engine & Modern Full-Stack Architecture',
      description: 'Built an alternative credit scoring engine (300–850) powered by non-traditional financial indicators, a Python FastAPI ML microservice, and a real-time What-If simulator — all wrapped in a trilingual, multi-role web platform deployed on Vercel. The platform spans a Next.js 16 frontend, a Node.js/Express API layer, and a Python FastAPI ML service, unified under a Zustand state management architecture.',
      points: [
        'Multi-Factor Alternative Credit Scoring: Proprietary scoring algorithm (300–850) weighted across DTI Ratio (45%), Utility Bill Timeliness (20%), Savings Ratio (15%), Community Peer Ratings (10%), and Loan Burden Ratio (10%) — no CRIB score required.',
        'Python FastAPI ML Microservice with XAI: Integrated RandomForestRegressor and RandomForestClassifier (Scikit-Learn) served via FastAPI; Explainable AI (XAI) feature-importance output tells users exactly which factors are raising or lowering their credit score.',
        'Real-Time "What-If" Credit Simulator: Interactive sliders let users instantly model how improving a single factor (e.g., reducing DTI or paying utility bills on time) shifts their credit score and adjusts their applicable interest rate band (8%–32%).',
        'Trilingual & Multi-Role Dashboards: Full English, Sinhala, and Tamil i18n support with dedicated role-specific dashboards — Borrowers (digital wallet & loan tracking), Lenders (portfolio yields & NPL metrics), and Admins (fraud anomaly logs & approval queues).'
      ]
    },
    outcome: {
      title: 'Results & Measurable Impact',
      description: 'Delivered an intuitive, high-performance platform capable of evaluating unbanked loan eligibility in minutes while empowering micro-entrepreneurs with transparent digital wallet tools.',
      metrics: [
        { label: 'Scoring Engine', value: '300-850', subtext: 'Multi-factor AI score' },
        { label: 'ML Microservice', value: 'FastAPI', subtext: 'Random Forest + XAI' },
        { label: 'Languages', value: '3 Languages', subtext: 'Sinhala / Tamil / English' },
        { label: 'Architecture', value: 'Full-Stack', subtext: 'Next.js + Express + Python' }
      ]
    }
  },

  'fund-management': {
    id: 'fund-management',
    title: 'FundManagementSystem-v2',
    category: 'Web System (PHP & MySQL)',
    subtitle: 'Automated student fund tracking, expenditure management & billing portal',
    date: 'Semester 2 Project',
    image: fundManagementImg,
    github: 'https://github.com/suneththivanka128/FundManagementSystem-v2',
    demo: null,
    tags: ['PHP 8', 'MySQL Database', 'Chart.js', 'Bootstrap 5', 'JavaScript', 'HTML5/CSS3'],
    contribution: {
      title: 'BA & Team Delivery Coordination',
      description: 'I coordinated scope and delivery across a small team, gathering and documenting requirements for member contributions, expense tracking, and announcements. I designed and modeled role-based processes for Admin and User dashboards, modeled fund collection and expense workflows to ensure transparency and process clarity, and collaborated closely with team members to deliver a complete solution aligned with documented business requirements.'
    },
    problem: {
      title: 'The Challenge & Academic Needs',
      description: 'Managing batch student financial contributions and monthly project expenditures manually using physical ledgers created accounting errors, untracked cash receipts, and a lack of real-time auditability for batch representatives.',
      points: [
        'Manual paper-based record keeping led to missing payment entries.',
        'No visual insights into monthly balance totals or recurring expense breakdowns.',
        'Time-consuming invoice generation and batch payment verifications.'
      ]
    },
    process: {
      title: 'Relational Database Schema & PHP Audit Portal',
      description: 'Developed a robust PHP-backed web portal backed by a normalized MySQL relational schema. Integrated Chart.js for automated visual analytics, dynamic payment receipts, user role management (Admin/Student), and instant search filtering.',
      points: [
        'Normalized MySQL database tables for members, monthly dues, and expense vouchers.',
        'Integrated dynamic Chart.js dashboards for income vs. expense balance charts.',
        'Built automated digital receipt generator for verified transactions.'
      ]
    },
    outcome: {
      title: 'Results & Financial Transparency',
      description: 'Achieved complete elimination of accounting discrepancies across batch fund management with 100% digitized record keeping and instant financial status reports.',
      metrics: [
        { label: 'Discrepancy Rate', value: '0%', subtext: 'Flawless balancing' },
        { label: 'Record Search', value: 'Instant', subtext: 'Real-time database queries' },
        { label: 'Analytics', value: 'Chart.js', subtext: 'Visual expenditure charts' },
        { label: 'Data Security', value: 'Role-Based', subtext: 'PHP auth sessions' }
      ]
    }
  },

  'agronexa': {
    id: 'agronexa',
    title: 'AgroNexa LK – Smart Agriculture Marketplace',
    category: 'Smart Agriculture / Web',
    subtitle: 'A blockchain-enabled agriculture platform connecting farmers and buyers with transparent pricing and verified transactions.',
    date: 'Independent Development',
    image: agronexaImg,
    github: 'https://github.com/rashminda-aluvihare/agronexa-lk',
    demo: 'https://agronexa-lk.vercel.app',
    tags: ['React.js (TypeScript)', 'Node.js & Express.js', 'PostgreSQL (Railway)', 'Socket.IO Live Chat', 'Twilio SMS API', 'SHA-256 Crypto Ledger', 'Cloudinary CDN', 'Leaflet.js Maps', 'Tailwind CSS', 'Vercel'],
    contribution: {
      title: 'BA + PM Leadership & Full-Lifecycle Delivery',
      description: 'Led planning and delivery across the full lifecycle in a combined Business Analyst + Project Manager capacity, from requirements through architecture, testing, and reporting. Elicited and documented functional requirements across three stakeholder roles (Farmer, Buyer, Seller), modeled end-to-end business workflows and use cases for equipment rental, crop ordering, and KYC, designed the SHA-256 hash chaining ledger to ensure transaction integrity, defined key business rules including double-booking prevention, role-based access, and admin approval workflows, and tracked progress end-to-end to prepare an 18-slide viva defense deck and speaker script.'
    },
    problem: {
      title: 'The Agricultural Challenge',

      points: [
        'Intermediary Dependency: Farmers receive only 20–30% of the final consumer price due to heavy reliance on middlemen across the supply chain.',
        'Pricing Opacity: No transparent pricing system exists, leading to unfair price manipulation and limited bargaining power for farmers.',
        'Limited Resource Access: Fragmented access to crop sales markets, equipment rentals, and crop transport service providers.',
        'Poor Supply Chain Traceability: Absence of digital traceability leads to accountability gaps throughout the agricultural supply chain.',
        'Post-Harvest Loss Crisis: Vegetable post-harvest losses estimated at 30–40%, mainly occurring during transportation due to poor handling practices.',
        'Fragmented & Inefficient Logistics: No centralized platform for coordinating crop transport, resulting in delayed deliveries and increased spoilage.'
      ]
    },
    process: {
      title: 'Full-Stack Agricultural Marketplace with Blockchain-Inspired Integrity',
      description: 'AgroNexa LK was built as a modern full-stack web platform using React.js (TypeScript), Node.js, Express.js, and PostgreSQL — directly connecting farmers and buyers without intermediaries. The system follows an MVC architecture and was developed under the Prototype Software Development Model for continuous iterative improvement.',
      points: [
        'Direct Farmer–Buyer Marketplace: Farmers publish crop listings with name, category, quantity, price & location; buyers browse, filter by district, and submit purchase requests directly — eliminating intermediaries entirely.',
        'OTP-Gated Authentication & KYC Pipeline: Users register via Twilio SMS OTP verification and upload front/back NIC photos to Cloudinary. Admins manually approve accounts through a dedicated KYC verification panel before granting access.',
        'Immutable SHA-256 Cryptographic Ledger: All confirmed equipment rental bookings are chained using blockchain-inspired SHA-256 hash blocks stored in PostgreSQL — any database tampering breaks the chain and triggers a real-time admin alert.',
        'SMS Broadcast Request Network: Corporate buyers publish bulk procurement requests (commodity, volume, budget, district) which automatically trigger Twilio SMS notifications to matching registered farmers in that region.',
        'Socket.IO Real-Time Live Chat: Buyers and farmers negotiate directly via WebSocket-powered instant messaging with read receipts, double-tick indicators, voice message playback, and offline message queuing in the database.',
        'Equipment Rental Booking Engine: Farmers list machinery for rent; the backend uses SQL date-interval overlap checks to prevent double bookings and auto-calculates rental costs before writing ledger records.',
        'HARTI Price Index Scraper & Fallback: Daily wholesale crop prices are auto-scraped from Sri Lanka\'s HARTI portal using Axios + Cheerio. If the portal is offline, a statistical ±3% price simulator maintains system continuity.',
        'Multilingual Interface (EN / SI / TA): The UI dynamically switches between English, Sinhala, and Tamil without page reloads using a custom DOM localization engine backed by localStorage preference persistence.'
      ]
    },
    outcome: {
      title: 'Results & Impact',
      description: 'Delivered a production-deployed, full-stack agricultural marketplace with blockchain-inspired transaction integrity, real-time communication, and multilingual support — modernizing Sri Lanka\'s agricultural trading ecosystem.',
      metrics: [
        { label: 'Ledger Security', value: 'SHA-256', subtext: 'Blockchain-inspired chain' },
        { label: 'Languages', value: '3 Lang', subtext: 'Sinhala / Tamil / English' },
        { label: 'Architecture', value: 'Full-Stack', subtext: 'React + Node + PostgreSQL' },
        { label: 'Deployment', value: 'Live', subtext: 'Vercel + Railway cloud' }
      ]
    }
  },

  'fixed-deposit': {
    id: 'fixed-deposit',
    title: 'Fixed Deposit Calculation System',
    category: 'Java Financial Core Logic',
    subtitle: "A Java-based banking application inspired by People's Bank fixed deposit schemes, calculating maturity values, compound interest, and applicable tax deductions based on investment amount and deposit tenure.",
    date: 'Java Academic Project',
    image: fixedDepositImg,
    github: 'https://github.com/rashminda-aluvihare/FixedDepositCalculation-System',
    demo: 'fixed-deposit',
    tags: ['Java SE', 'OOP Architecture', 'Financial Mathematics', 'Compounding Algorithms', 'Tax Math'],
    contribution: {
      title: 'My Individual Contribution',
      description: 'I designed and implemented the OOP Java class structure, compounding calculation engine, and withholding tax deduction rules. Additionally, I authored the CLI interface and ported the calculation logic into a web-accessible modal simulator inside this portfolio.'
    },
    problem: {
      title: 'Financial Math Problem',
      description: 'Computing long-term fixed deposit interest rates across various compounding intervals (monthly, quarterly, annually) with applicable withholding tax deductions requires precise numerical algorithms free of floating-point precision loss.',
      points: [
        'Varying interest formulas depending on deposit duration & payout frequencies.',
        'Accurate handling of government withholding tax deductions on maturity.',
        'Need for modular OOP structure allowing easy API encapsulation.'
      ]
    },
    process: {
      title: 'Precision OOP Compounding Engine',
      description: 'Constructed an OOP Java application following modular domain design. Implemented mathematical compounding logic, tax deduction policies, and structured console output reporting.',
      points: [
        'Designed immutable FinancialCalculation classes for thread-safe math execution.',
        'Implemented progressive compounding models and tax rate parameters.',
        'Built interactive Java console simulator re-created as a web-accessible modal.'
      ]
    },
    outcome: {
      title: 'Results & Accuracy Verification',
      description: 'Verified exact calculation parity against commercial banking fixed deposit tables, serving as a reusable core financial calculation module.',
      metrics: [
        { label: 'Math Precision', value: '100%', subtext: 'Verified against bank rates' },
        { label: 'Tenures Tested', value: '1 to 60Mo', subtext: 'Flexible durations' },
        { label: 'Tax Calculations', value: 'Automated', subtext: 'Dynamic WHT rates' },
        { label: 'Architecture', value: 'Clean OOP', subtext: 'Modular Java classes' }
      ]
    }
  },

  'loan-savings': {
    id: 'loan-savings',
    title: 'Saving Accounts & Loan Calculation System',
    category: 'Java Banking Engine',
    subtitle: "A Java-based banking application inspired by People's Bank savings and loan schemes, automating interest, loan EMI, and reducing-balance calculations while generating accurate repayment schedules.",
    date: 'Academic Assignment',
    image: loanSavingsImg,
    github: 'https://github.com/rashminda-aluvihare/Savingaccounts-LoancalculationSystem',
    demo: 'loan-savings',
    tags: ['Java SE', 'EMI Algorithms', 'Amortization Tables', 'OOP Principles', 'Console UI'],
    contribution: {
      title: 'My Individual Contribution',
      description: 'I authored the core Java logic for reducing-balance loan EMI calculations, built the amortization schedule generator detailing monthly principal vs. interest components, and developed the compound savings growth projection algorithm.'
    },
    problem: {
      title: 'Loan Amortization & Target Savings Challenge',
      description: 'Borrowers and account holders often struggle to understand how interest accrual affects their monthly loan EMIs over time, or how recurring monthly deposits compound into target savings goals.',
      points: [
        'Complex reducing-balance interest calculations for loan payments.',
        'Generating detailed breakdown tables for principal vs. interest components.',
        'Calculating exact monthly contributions required for future savings milestones.'
      ]
    },
    process: {
      title: 'Reducing-Balance EMI Amortization Algorithm',
      description: 'Developed Java OOP modules for calculating loan EMIs using compound reducing balances and projection engines for systematic investment plans (SIP). Includes dynamic table formatting for step-by-step payment breakdown.',
      points: [
        'Built Equated Monthly Installment (EMI) reducing-balance math formula.',
        'Generated full amortization breakdown schedules detailing principal vs. interest.',
        'Implemented savings accumulation growth formulas with monthly deposits.'
      ]
    },
    outcome: {
      title: 'Results & Practical Value',
      description: 'Delivered an accurate banking logic module capable of computing instant EMI schedules and savings timelines with zero runtime latency.',
      metrics: [
        { label: 'EMI Accuracy', value: 'Exact', subtext: 'Reducing-balance model' },
        { label: 'Schedule Depth', value: 'Up to 30 Yrs', subtext: 'Full amortization' },
        { label: 'Savings Target', value: 'Dynamic', subtext: 'Compound growth model' },
        { label: 'Execution', value: '< 1ms', subtext: 'Instant calculations' }
      ]
    }
  },

  'portfolio-website': {
    id: 'portfolio-website',
    title: 'Personal Developer Portfolio & Interactive Showcase',
    category: 'Web Development / UI UX',
    subtitle: 'A high-performance interactive developer portfolio showcasing FinTech applications, case studies, and financial calculators.',
    date: 'Personal Portfolio Project',
    image: portfolioProjectImg,
    github: 'https://github.com/rashminda-aluvihare/My-portfolio',
    demo: 'https://rashmindaluvihare.vercel.app/',
    tags: ['React 19', 'Vite', 'JavaScript (ES6+)', 'CSS3 Custom Properties', 'Lucide Icons', 'Vercel CDN'],
    contribution: {
      title: 'My Individual Contribution',
      description: 'I designed and engineered this entire portfolio using React 19 and Vite. I authored the custom CSS glassmorphism theme, built the interactive case study modal engines and Java calculators, and optimized Lighthouse SEO performance to 100%.'
    },
    problem: {
      title: 'The Challenge & Requirements',
      description: 'Creating an impressive online identity for a Business Analyst & Full-Stack Developer that effectively showcases complex FinTech applications, academic projects, interactive financial tools, and detailed case studies in a seamless, high-performance UI.',
      points: [
        'Need for a fast, responsive dark-themed aesthetic with glassmorphism and modern micro-animations.',
        'Integrating interactive modals for deep-dive case studies and Java financial calculator demos.',
        'Optimizing lighthouse performance, accessibility, and structured SEO meta tags for search engines.'
      ]
    },
    process: {
      title: 'Component-Based Architecture & Responsive Design System',
      description: 'Designed and engineered using React 19 and Vite for blazingly fast load times and clean component modularity. Built custom CSS design systems with CSS variables for dynamic color palettes, particle/blockchain canvas backgrounds, and smooth scroll navigation.',
      points: [
        'Modular React component structure separated into Hero, About, Skills, Projects, Experience, Education, and Contact sections.',
        'Built custom Case Study and Interactive Financial Demo modal windows for rich interactive exploration.',
        'Integrated HTML5 canvas background animations representing financial and blockchain network nodes.',
        'Structured SEO meta tags, JSON-LD Schema.org microdata, and Twitter Open Graph properties.'
      ]
    },
    outcome: {
      title: 'Results & Performance',
      description: 'Successfully deployed on Vercel with 100% SEO scores, instant load performance, and responsive layout across all device viewports.',
      metrics: [
        { label: 'Framework', value: 'React 19', subtext: 'Vite build engine' },
        { label: 'SEO Score', value: '100%', subtext: 'Structured JSON-LD' },
        { label: 'Design', value: 'Dark Glass', subtext: 'Custom CSS design system' },
        { label: 'Deployment', value: 'Vercel', subtext: 'CI/CD pipeline' }
      ]
    }
  },

  'vadu-maduwa': {
    id: 'vadu-maduwa',
    title: 'Vadu Maduwa (වඩු මඩුව) – Commercial Carpentry Workshop ERP & Customer Portal',
    category: null,
    subtitle: 'Digitizing physical workshop operations with an automated timber & labor quotation engine and a trilingual web portal.',
    date: null,
    image: vaduMaduwaImg,
    github: 'https://github.com/DishmiDahara/Vadu-Maduwa-Carpentry-System',
    demo: null,
    collaborator: 'Co-developed with Dishmi Dahara (University Colleague)',
    tags: [
      'Co-Developed',
      'Client Project',
      'Spring Boot',
      'React.js',
      'MySQL',
      'Trilingual (EN|SI|TA)',
      'Quotation Engine'
    ],
    contribution: {
      title: 'Client Consultation & Collaborative Engineering',
      description: 'Co-developed in collaboration with university colleague Dishmi Dahara. Engaged directly with the physical workshop owner and craftsmen to gather on-site business requirements and map out their day-to-day carpentry workflow. Together, we architected and engineered the entire solution—from custom UI/UX and trilingual localization in React to secure Spring Boot REST APIs and MySQL relational schema—transitioning the physical workshop from manual paper notebooks to a streamlined digital system.'
    },
    problem: {
      title: 'Manual Workshop Operations & Digital Visibility Barriers',
      description: 'The physical carpentry workshop was running entirely on manual record books, facing operational slowdowns and financial leakages. Custom furniture pricing was estimated through guesswork, customer advance payments frequently led to ledger disputes, and their business was restricted only to local walk-in clients due to a lack of online presence.',
      points: [
        'Pricing Inconsistencies: Calculating custom timber costs (Teak, Mahogany, Nadun) and craftsman daily wages manually often led to undercharging or delayed customer quotes.',
        'Payment Ledger Disputes: Multi-stage orders (advance deposit -> progress payment -> balance upon delivery) lacked clear digital tracking and receipts.',
        'Limited Walk-in Reach: No digital catalog to showcase completed custom interior projects or take online quote requests from distant clients.',
        'Language Barrier: The workshop\'s local clientele required seamless interaction in native languages (Sinhala & Tamil) rather than traditional English-only portals.'
      ]
    },
    process: {
      title: 'Digitizing Workshop Operations with a High-Performance Full-Stack Platform',
      description: 'Delivered a tailor-made ERP system combining a modern React frontend with a secure Java Spring Boot backend, designed specifically for non-technical workshop staff to use effortlessly on mobile and desktop devices.',
      points: [
        'Automated Material & Labor Quotation Engine: Built an itemized estimation tool that factors in timber volume, craftsmanship hours, and extra charges—instantly creating professional digital quotations.',
        'Native Trilingual Client Web Portal: Implemented a localized interface supporting English (EN), සිංහල (SI), and தமிழ் (TA) to allow local customers to browse furniture collections and submit inquiries online.',
        'Secure RESTful Architecture: Integrated Spring Security with JWT authentication to safeguard workshop financial data and customer information.'
      ]
    },
    outcome: {
      title: 'Workshop Digitization & Operational Milestones',
      description: 'Successfully digitized manual workshop bookkeeping, eliminated customer billing discrepancies, and expanded online reach with a trilingual customer presence.',
      metrics: [
        { label: 'Paper Notebooks', value: '0 Logs', subtext: '100% paperless ERP' },
        { label: 'Quote Speed', value: 'Instant', subtext: 'Automated timber math' },
        { label: 'Localization', value: 'Trilingual', subtext: 'English, සිංහල, தமிழ்' },
        { label: 'Tech Stack', value: 'Full-Stack', subtext: 'Spring Boot + React + MySQL' }
      ]
    }
  }
};
