import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Github, Download, ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Objective { number: string; title: string; description: string; }
interface Feature { title: string; description: string; }

interface CaseStudyData {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  team: string[];
  tech: string[];
  github: string;
  report: string | null;
  apk: string | null;
  coverImage: string;
  slides: string[];
  abstract: string;
  objectives: Objective[];
  features: Feature[];
  tools: string[];
  conclusion: string;
}

const caseStudies: Record<string, CaseStudyData> = {
  'e-badapatra': {
    id: 'e-badapatra',
    title: 'ई-Badapatra',
    subtitle: 'Local Government Service Finder',
    tagline: 'Bridging citizens and local government through intelligent offline conversation, accurate, and always available.',
    category: 'C++ & Qt / Desktop Chatbot',
    year: '2025',
    role: 'Co-Developer',
    team: ['Dalton Khatri','Aayush K.C.', 'Anurat Niraula', 'Siddharth Thapa', 'Tosin Lamichhane'],
    tech: ['C++', 'Qt 6.5', 'PostgreSQL', 'SQLite', 'JSON', 'NLP'],
    github: 'https://github.com/Dalton-Khatri/E-Badapatra',
    report: '/assets/E-Badapatra.pdf',
    apk: null,
    coverImage: '/assets/E-Badapatra.png',
    slides: [
      '/assets/ebadapatra_1.png',
      '/assets/ebadapatra_2.png',
      '/assets/ebadapatra_3.png',
      '/assets/ebadapatra_4.png',
    ],
    abstract: `Many citizens in Nepal face difficulties accessing local government services due to disorganized information and limited online systems. ई-Badapatra is a desktop chatbot application built with Qt and C++ that provides clear, step-by-step guidance to users in plain language using NLP, without requiring internet access. It uses a structured data system to interpret user questions and offer accurate responses about citizenship, passports, property tax, birth registration, and more. The design emphasizes user experience, simplicity, and offline functionality.`,
    objectives: [
      {
        number: '01',
        title: 'Intuitive Qt-Based GUI',
        description: 'Design a clean interface for user login, signup, and chatbot interaction, making government service information accessible without technical skills.',
      },
      {
        number: '02',
        title: 'Natural Language Processing',
        description: 'Build a chat interface with NLP to deliver dynamic, user-friendly service instructions through intent matching and fuzzy query handling.',
      },
      {
        number: '03',
        title: 'Offline Functionality',
        description: 'Ensure the system runs fully offline, critical for deployment in areas with limited internet access across Nepal.',
      },
    ],
    features: [
      { title: 'Intent Recognition', description: 'Matches user queries through keyword, partial, and fuzzy matching to handle varied phrasing naturally.' },
      { title: 'Dynamic Service Response', description: 'Retrieves info from Ministries → Offices → Services → Documents hierarchy, including fees and requirements.' },
      { title: 'Conversation History', description: 'Saves chat history in SQLite for fast access and JSON for backups, users can revisit or delete chats anytime.' },
      { title: 'Office Hour Awareness', description: 'Checks real-time day and time to answer questions about office availability, including special closures.' },
      { title: 'Numbered Options', description: 'Presents lists when multiple services match, letting users select via number input for precision.' },
      { title: 'Multilingual Input', description: 'Supports context-aware queries and multilingual input to improve usability for all Nepali citizens.' },
    ],
    tools: ['C++', 'Qt 6.5', 'Qt Creator', 'PostgreSQL', 'SQLite', 'JSON', 'Tesseract OCR', 'VS Code', 'GitHub'],
    conclusion: `ई-Badapatra demonstrates how a simple, offline desktop tool can meaningfully reduce friction between citizens and government services in Nepal. The chatbot accurately matches queries, retrieves real-time data from a PostgreSQL database, and presents results through an engaging interface with typing animations and sidebar navigation. This project later evolved into ई-Badapatra v2, which won 2nd Runner-Up at IT Meet 2026's Idea Pitching competition,  validating its real-world impact.`,
  },

  'freud': {
    id: 'freud',
    title: 'Freud',
    subtitle: 'Mental Health AI Assistant',
    tagline: 'Your safe space for mental wellness, empathetic, private, and always available.',
    category: 'AI/ML / Mobile App',
    year: '2026',
    role: 'Co-Developer',
    team: ['Dalton Khatri', 'Aayush K.C.', 'Anurat Niraula', 'Anwesh Humagain', 'Himesh Bhandari'],
    tech: ['Flutter', 'Dart', 'Firebase', 'FastAPI', 'Python', 'GPT-Neo 125M'],
    github: 'https://github.com/Dalton-Khatri/Freud',
    report: '/assets/Freud.pdf',
    apk: null,
    coverImage: '/assets/Freud_pp.png',
    slides: [
      '/assets/freud_1.png',
      '/assets/freud_2.png',
      '/assets/freud_3.png',
      '/assets/freud_4.png',
      '/assets/freud_5.png',
      '/assets/freud_6.png',
      '/assets/freud_7.png',
      '/assets/freud_8.png',
    ],
    abstract: `Mental health problems are increasing rapidly worldwide, yet many people still lack access to proper support. Freud is a mobile application developed to provide basic mental health support using AI, specifically designed for middle-class individuals who cannot afford professional therapy, or those who feel uncomfortable opening up to others. The app uses a fine-tuned GPT-Neo 125M model to understand user input and respond in a supportive, empathetic manner, while maintaining strong privacy through automatic 90-day data deletion.`,
    objectives: [
      {
        number: '01',
        title: 'Fine-Tuned Conversational AI',
        description: 'Design and develop a fine-tuned model capable of engaging in empathetic, context-aware conversations related to mental health support.',
      },
      {
        number: '02',
        title: 'Privacy-First Architecture',
        description: 'Build a privacy-focused app with automatic 90-day TTL data deletion, Firestore security rules, and zero third-party data sharing.',
      },
      {
        number: '03',
        title: 'Safety & Crisis Detection',
        description: 'Implement a safety mechanism to detect signs of emotional distress and provide appropriate guidance and redirection to professional help.',
      },
      {
        number: '04',
        title: 'Accessible AI Deployment',
        description: 'Demonstrate feasibility of deploying large language models on resource-constrained infrastructure, making support available without financial barriers.',
      },
    ],
    features: [
      { title: 'Fine-Tuned GPT-Neo 125M', description: 'Fine-tuned on 11,139 mental health conversation samples across 80 emotional intent categories including sadness, anxiety, crisis, and meditation.' },
      { title: '90-Day Auto-Delete', description: 'All conversation data automatically purged after 90 days via Firebase TTL privacy is built-in, not optional.' },
      { title: 'Crisis Detection', description: 'Keyword-based safety layer detects distress signals and appends helpline resources in responses.' },
      { title: 'FastAPI + HuggingFace', description: 'Backend deployed on Hugging Face Spaces via FastAPI free cloud hosting with 24/7 availability.' },
      { title: 'Flutter Mobile App', description: 'Full-featured Flutter app with real-time chat, conversation management, mood tracking, and calming purple UI.' },
      { title: 'Firebase Security', description: 'Firestore security rules enforce user data isolation, users can only ever access their own conversations.' },
    ],
    tools: ['Flutter', 'Dart', 'Firebase Firestore', 'Firebase Auth', 'FastAPI', 'Python', 'GPT-Neo 125M', 'Hugging Face', 'Kaggle P100 GPU', 'Android Studio', 'VS Code'],
    conclusion: `Freud successfully demonstrates the feasibility of building an accessible, privacy-focused AI chatbot for emotional support using open-source tools and limited resources. The team fine-tuned GPT-Neo 125M on mental health conversation data, deployed it via FastAPI on Hugging Face Spaces, and integrated it into a full-featured Flutter app with Firebase backend, all within a 3-month timeline. Training loss dropped steadily from 3.2 to 0.6 across 3 epochs with minimal gap between training and validation curves, confirming successful fine-tuning without overfitting.`,
  },

  'lenden': {
    id: 'lenden',
    title: 'LenDen',
    subtitle: 'Paisa Saathi — Money Between Friends',
    tagline: 'Remove the awkwardness of tracking money between friends. Log, settle, and share with no sign-up needed.',
    category: 'Finance / Mobile App',
    year: '2025',
    role: 'Developer',
    team: ['Dalton Khatri'],
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'pdf (dart)', 'share_plus'],
    github: 'https://github.com/Dalton-Khatri/LenDen',
    report: null,
    apk: '/assets/LenDen.apk',
    coverImage: '/assets/Lenden.png',
    slides: [
      '/assets/lenden_1.png',
      '/assets/lenden_2.png',
      '/assets/lenden_3.png',
      '/assets/lenden_4.png',
      '/assets/lenden_5.png',
      '/assets/lenden_6.png',
      '/assets/lenden_7.png',
    ],
    abstract: `In Nepal and South Asia, informal lending between friends and family is extremely common but memory is unreliable and asking for money back is uncomfortable. LenDen (Paisa Saathi) is a Flutter mobile application designed to remove exactly that awkwardness. It makes it effortless to log every transaction, see exactly who owes what in real time, and share proof as a professional PDF. Built with Flutter and Firebase, the app works without any sign-up using anonymous authentication, just open and use, instantly.`,
    objectives: [
      {
        number: '01',
        title: 'Zero-Friction Onboarding',
        description: 'Firebase anonymous auth creates a unique identity silently on first launch with no email, no password, no forms.',
      },
      {
        number: '02',
        title: 'Real-Time Balance Tracking',
        description: 'Show live net balances per friend using persistent Firestore stream subscriptions that never flicker or reload unnecessarily.',
      },
      {
        number: '03',
        title: 'Shareable PDF Evidence',
        description: 'Generate professional PDFs, per-friend transaction tables or full date-range reports — shareable directly on WhatsApp or email.',
      },
      {
        number: '04',
        title: 'Robust Data Management',
        description: 'Support editing, starring, settling, unsettling, and deleting transactions. Batch settle-all with atomic Firestore batch writes.',
      },
    ],
    features: [
      { title: 'Friend Profiles', description: 'Add friends with a camera photo or emoji avatar. Edit name, photo, and avatar anytime. Duplicate name guard prevents confusion.' },
      { title: 'Live Balance Dashboard', description: 'Green = they owe you. Red = you owe them. Updates instantly without flicker via Firestore stream subscriptions.' },
      { title: 'Transaction Logging', description: 'Log I Gave / I Took with reason, optional note, date, and up to 3 decimal precision. Sorted newest first, active above settled.' },
      { title: 'Settle & Unsettle', description: 'Settle individual transactions or settle everything with a long press. Unsettling moves a transaction back to active, full flexibility.' },
      { title: 'Starred Transactions', description: 'Star any transaction to mark it important. All starred transactions across all friends visible in the Analysis screen.' },
      { title: 'PDF Export', description: 'Two modes: per-friend active transactions with summary, or full report across all friends with date range filter and grand total.' },
    ],
    tools: ['Flutter 3.0+', 'Dart', 'Firebase Firestore', 'Firebase Auth', 'pdf (dart)', 'share_plus', 'image_picker', 'flutter_animate', 'google_fonts', 'Android Studio', 'VS Code'],
    conclusion: `The informal lending culture in Nepal, where "I'll pay you back" is said dozens of times a week, needed a tool this simple. By combining Flutter's UI power with Firebase's real-time capabilities, LenDen turned a frustrating social problem into a clean, shareable, always-in-your-pocket solution. Every decision, from the glassmorphism UI to the in-memory sorting strategy, was made to keep the experience fast and the codebase maintainable.`,
  },

  'riskmapper': {
    id: 'riskmapper',
    title: 'RiskMapper Nepal',
    subtitle: 'Seismic Risk Dashboard for Kathmandu',
    tagline: 'Mapping earthquake vulnerability across 32 wards of Kathmandu real data, real routes and real-time alerts.',
    category: 'GIS / Web App',
    year: '2026',
    role: 'Co-Developer',
    team: ['Dalton Khatri', 'Abhyudaya Pokhrel', 'Sahaj Wagle', 'Saksham Dallakoti'],
    tech: ['Leaflet.js', 'Node.js', 'Express', 'OSRM', 'Python', 'VAPID Web Push'],
    github: 'https://github.com/Dalton-Khatri/RiskMapper',
    report: null,
    apk: null,
    coverImage: '/assets/risk_mapper.png',
    slides: [
      '/assets/Riskmapper_1.png',
      '/assets/Riskmapper_2.png',
      '/assets/Riskmapper_3.png',
      '/assets/Riskmapper_4.png',
      '/assets/Riskmapper_5.png',
      '/assets/Riskmapper_6.png',
      '/assets/Riskmapper_7.png',
      '/assets/Riskmapper_8.png',
      '/assets/Riskmapper_9.png',
    ],
    abstract: `Kathmandu Metropolitan City sits on an ancient lake bed where soft alluvial soil amplifies seismic waves 2–5× compared to bedrock, making it one of the most earthquake-vulnerable capitals in the world. RiskMapper Nepal is a web-based seismic risk dashboard that visualizes earthquake vulnerability across all 32 KMC wards using real data from the 2015 NPC/CBS building survey (260,601 records), USGS ShakeMap PGA values, and Paudyal Vs30 soil classification research. It computes composite risk scores, simulates how damage cascades between neighboring wards via BFS, calculates smart evacuation routes through OSRM that balance distance with corridor safety, and delivers real-time earthquake push notifications via VAPID Web Push.`,
    objectives: [
      {
        number: '01',
        title: 'Data-Driven Risk Scoring',
        description: 'Compute ward-level seismic risk from four calibrated factors: building age, material vulnerability, PGA ground shaking, and Vs30 soil amplification, weighted by 2015 earthquake damage correlation.',
      },
      {
        number: '02',
        title: 'Cascade Simulation Engine',
        description: 'Model how earthquake damage propagates between neighboring wards using BFS with probability decay, pre-computed for all 32 scenarios for instant O(1) browser lookup.',
      },
      {
        number: '03',
        title: 'Smart Evacuation Routing',
        description: 'Generate road-level walking routes to safe open spaces via OSRM, scored by a composite of 40% distance and 60% corridor risk to find paths that are both short and safe.',
      },
      {
        number: '04',
        title: 'Real-Time Earthquake Alerts',
        description: 'Deliver push notifications for significant earthquakes near Kathmandu via VAPID Web Push, with automatic evacuation routing triggered on notification interaction.',
      },
    ],
    features: [
      { title: 'Interactive Risk Map', description: 'Color-coded GeoJSON ward polygons on Leaflet with real administrative boundaries, hover effects, and risk-proportional fill opacity across all 32 KMC wards.' },
      { title: 'BFS Cascade Simulation', description: 'Click any ward to visualize damage spreading to neighbors, staggered animation with probability-scaled circles, connecting lines, and detailed info panels.' },
      { title: 'OSRM Evacuation Routes', description: 'Google Maps-style blue polyline walking routes to nearest open spaces, scored by composite distance + corridor risk for the safest-fastest path.' },
      { title: 'Push Notifications', description: 'VAPID Web Push alerts for M≥4.5 earthquakes within 500km of Kathmandu, with service worker background reception and auto-evacuation on click.' },
      { title: 'Real-Time Stats Panel', description: 'Live summary dashboard showing threat counts (2 Critical, 23 High, 7 Moderate), shelter capacity, and active ward statistics.' },
      { title: 'Personal Evacuation Finder', description: 'GPS-based nearest open space finder with turn-by-turn directions, Overpass API park queries, and 85% distance / 15% risk composite scoring.' },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Leaflet.js', 'Node.js', 'Express.js', 'Python', 'OSRM API', 'Overpass API', 'VAPID Web Push', 'Service Workers', 'GeoJSON', 'VS Code', 'GitHub'],
    conclusion: `RiskMapper Nepal transforms raw seismic data into an actionable, visual decision-support tool for disaster management. By combining 260K real building records from the 2015 NPC survey with USGS ShakeMap PGA and Paudyal Vs30 soil research, the dashboard produces calibrated risk scores grounded in peer-reviewed methodology. The cascade simulation reveals how Kathmandu's dense urban fabric propagates damage between wards, while the OSRM-powered evacuation routing finds paths that are both short and safe. Every design decision, from pre-computing all 32 cascade scenarios in Python to using VAPID over Firebase was made to keep the tool fast, free, and deployable without proprietary dependencies.`,
  },

  'lucid': {
    id: 'lucid',
    title: 'Lucid',
    subtitle: 'Speech-Based Mental Health Screening',
    tagline: 'A private, voice-first check-in that listens to what you say and how you say it.',
    category: 'AI/ML / Full-Stack Web App',
    year: '2026',
    role: 'Co-Developer',
    team: ['Dalton Khatri', 'Abhyudaya Pokhrel', 'Sahaj Wagle', 'Saksham Dallakoti'],
    tech: ['React', 'Node.js', 'FastAPI', 'PostgreSQL', 'MentalBERT', 'Wav2Vec2', 'Whisper'],
    github: 'https://github.com/Dalton-Khatri/TODO', // TODO
    report: '/assets/Lucid.pdf', // TODO: confirm filename
    apk: null,
    coverImage: '/assets/Lucid.png', // TODO
    slides: [],
    abstract: `Depression, anxiety and chronic stress affect a huge number of people, and many of them never get screened because clinics are scarce and talking about mental health still carries stigma. Most automated screening tools also look at just one signal, either what a person writes or how they sound. Lucid uses both. Whisper turns the user's speech into text, and a fine-tuned two-head MentalBERT model predicts the likely condition (Normal, Anxiety, Depression, Stress or Suicidal) along with its probable cause. At the same time, Wav2Vec2 pulls out vocal features from the audio. Text and audio features are each compressed by their own small network and then combined in a late-fusion layer to estimate depression risk. All of this sits inside a full-stack web app built with React, Express, FastAPI and PostgreSQL.`,
    objectives: [
      {
        number: '01',
        title: 'Reliable Speech-to-Text',
        description: "Use OpenAI Whisper to transcribe what users say, including the WebM/Opus recordings that browsers produce.",
      },
      {
        number: '02',
        title: 'One Model, Two Predictions',
        description: 'Fine-tune a single shared MentalBERT backbone so it can predict both the main condition and the likely trigger from the same transcript.',
      },
      {
        number: '03',
        title: 'Text and Voice Together',
        description: 'Extract acoustic features with Wav2Vec2 and fuse them with the text features to improve binary depression screening.',
      },
      {
        number: '04',
        title: 'A Secure, Usable App',
        description: 'Wrap the models in a web application with JWT authentication, email verification, history tracking and weekly insights.',
      },
    ],
    features: [
      { title: 'Quick Voice Screening', description: 'A short voice check-in returns a condition and cause prediction, along with the full score for every class.' },
      { title: 'Guided 5-Question Reflection', description: 'A session modeled on PHQ-8. The first answer is sorted into one of eight categories, and that decides which question comes next.' },
      { title: 'Shared Two-Head Model', description: 'One MentalBERT backbone serves both the condition head and the cause head, which cuts the memory footprint by roughly half.' },
      { title: 'Weekly Trends', description: 'Rolling 7-day summaries show whether things are improving, stable or getting worse, and log an alert when a threshold is crossed.' },
      { title: 'Wellness Activities', description: 'Breathing exercises (4-7-8 and Box Breathing) and grounding exercises (5-4-3-2-1, Body Scan and a Gratitude Log).' },
      { title: 'Secure Accounts', description: 'Passwords are hashed with bcrypt, sign-up uses a 6-digit email code, sessions run on JWT, and there is a full password reset flow.' },
    ],
    tools: ['React 19', 'Vite', 'Node.js', 'Express', 'FastAPI', 'Python', 'PyTorch', 'PostgreSQL', 'Prisma ORM', 'MentalBERT', 'Wav2Vec2', 'OpenAI Whisper', 'FFmpeg', 'Kaggle GPU', 'VS Code', 'GitHub'],
    conclusion: `Lucid shows that transfer learning with pre-trained models like MentalBERT and Wav2Vec2, plus a modular late-fusion design, can work even when clinical datasets are small. The text condition classifier reached a Macro F1 of 0.827 (85.15% accuracy), and the joint two-head model reached 0.604 Macro F1 on cause prediction. For participant-level depression screening (N = 56, E-DAIC), the multimodal fusion model hit 69.64% accuracy and had higher sensitivity (0.706) than either the text-only or audio-only branch. There are real limitations: the depression dataset is small, the Bias/Abuse cause class performs poorly, and CPU inference takes 10 to 15 seconds. Lucid is meant to be a screening aid, not a diagnostic tool.`,
  },

  'bazaardb': {
    id: 'bazaardb',
    title: 'BazaarDB',
    subtitle: 'Grocery & Distributor Management System',
    tagline: 'One shared database that connects grocery stores and their suppliers, from the shelf to the purchase order.',
    category: 'Database / Web App',
    year: '2026',
    role: 'Co-Developer',
    team: ['Dalton Khatri', 'Abhyudaya Pokhrel', 'Sahaj Wagle', 'Saksham Dallakoti'],
    tech: ['PostgreSQL', 'Prisma ORM', 'Node.js', 'Express', 'JavaScript'],
    github: 'https://github.com/Dalton-Khatri/TODO', // TODO
    report: '/assets/BazaarDB.pdf', // TODO: confirm filename
    apk: null,
    coverImage: '/assets/BazaarDB.png', // TODO
    slides: [],
    abstract: `A lot of grocery stores in Nepal still run on paper or on spreadsheets that don't talk to each other. Inventory, sales, supplier orders and payments live in different places, so shortages and expired goods often go unnoticed until it's too late. BazaarDB is our COMP 232 DBMS mini project, built to fix that. It models the grocery supply chain in one shared PostgreSQL database and gives each side its own portal. Store staff handle sales, inventory, alerts, customers, loyalty points and supply orders. Suppliers manage their product catalogues, respond to orders and track revenue. The focus of the project is the database itself: a 13-entity ER model normalized to BCNF, weak entities with composite keys, ACID transactions, row-level locking, indexes and reporting queries.`,
    objectives: [
      {
        number: '01',
        title: 'A Properly Normalized Schema',
        description: 'Model the grocery supply chain with 13 entities, including weak entities and an associative inventory table, and normalize it to BCNF.',
      },
      {
        number: '02',
        title: 'Two Portals, One Source of Truth',
        description: 'Let store staff and suppliers work on the same data, covering sales, inventory, supply orders, payments and reports.',
      },
      {
        number: '03',
        title: 'Let the Database Enforce the Rules',
        description: 'Protect business rules with primary and foreign keys, UNIQUE and CHECK constraints, and multi-step ACID transactions.',
      },
      {
        number: '04',
        title: 'Reports People Can Use',
        description: 'Produce low-stock, expiry, daily sales, top-selling product, pending payment and supplier revenue reports using SQL joins and aggregation.',
      },
    ],
    features: [
      { title: 'All-or-Nothing Sales', description: 'Recording a sale checks stock, creates the sale, adds the items, updates inventory and awards loyalty points in one transaction. If any step fails, everything rolls back.' },
      { title: 'Low Stock and Expiry Alerts', description: 'Reorder-level alerts plus expiry tracking for each batch, so products close to their date are flagged early.' },
      { title: 'Supply Order Lifecycle', description: 'Stores place orders and suppliers confirm, reject or deliver them. A delivery updates inventory and creates the expiry batches automatically.' },
      { title: 'Customer Loyalty Points', description: 'Register customers, look them up by phone number and award points after each sale. A CHECK constraint keeps the balance from going negative.' },
      { title: 'Safe Under Concurrency', description: 'PostgreSQL row-level locking stops two cashiers from selling the last unit of the same product at the same moment.' },
      { title: 'Role-Based Access', description: 'Session-based login with bcrypt hashing, and separate permissions for stores and suppliers.' },
    ],
    tools: ['PostgreSQL', 'Prisma ORM', 'Node.js', 'Express.js', 'HTML', 'CSS', 'JavaScript', 'bcrypt', 'Express Session', 'VS Code', 'GitHub'],
    conclusion: `BazaarDB is a complete database-centered grocery management system built on PostgreSQL. BCNF normalization, integrity constraints, transactions and indexed reporting queries keep stores and suppliers working from a single consistent record. The next steps we have in mind are SQL views and stored procedures, triggers that update inventory and expiry automatically, barcode scanning, and scheduled jobs for expiry monitoring and reports.`,
  },

  'ids': {
    id: 'ids',
    title: 'AI-Driven IDS',
    subtitle: 'Intrusion Detection for Banking Networks',
    tagline: 'Five cooperating agents that only raise the alarm when packet, flow and behavior signals agree.',
    category: 'AI/ML / Cybersecurity',
    year: '2026',
    role: 'Co-Developer',
    team: ['Dalton Khatri', 'Sushant Sharma', 'Sanchit Baral', 'Ashutosh Pokhrel', 'Pratik Dhungana'],
    tech: ['Python', 'scikit-learn', 'XGBoost', 'Isolation Forest', 'Pandas'],
    github: 'https://github.com/Dalton-Khatri/TODO', // TODO
    report: '/assets/IDS.pdf', // TODO: confirm filename
    apk: null,
    coverImage: '', // TODO: no image yet, the cover section hides itself when this is empty
    slides: [], // TODO: the screenshots section hides itself when this is empty
    abstract: `We built this for the Global IME Bank AI/ML Hackathon 2026 (Track D, Cybersecurity). It is a network intrusion detection system for a Nepali commercial bank whose network spans Core Banking, SWIFT, ATM, Workstation and DMZ segments. The system is a pipeline of five agents. The Packet Agent uses JA3 TLS fingerprinting with a Random Forest. The Flow Agent combines XGBoost with an Isolation Forest. The Behavior Agent uses an Isolation Forest, banking-specific rules and a Windows forensic analyzer. Each of the three scores activity on its own. A Correlation Agent then fuses their scores using gated fusion, segment amplification and a co-occurrence boost, and a Response Agent turns the result into tiered alerts and submission files. Everything runs on CPU hardware and keeps data on-premises, which matters for Nepal Rastra Bank's data residency rules.`,
    objectives: [
      {
        number: '01',
        title: 'Look at the Traffic From Several Angles',
        description: 'Score packet, flow and behavior data independently, so an attack that looks normal from one angle can still be caught from another.',
      },
      {
        number: '02',
        title: 'Cut Down False Alarms',
        description: 'Ask for agreement between agents before escalating, which reduces alert fatigue compared with single-source detection.',
      },
      {
        number: '03',
        title: 'Build in Banking Knowledge',
        description: 'Encode domain rules for SWIFT, Pumori core banking and ATM traffic, including a SWIFT query-burst check and a kill-chain search.',
      },
      {
        number: '04',
        title: 'Stay On-Premises and CPU-Only',
        description: 'Avoid GPU-dependent models so the whole system can run inside a Nepali bank data center and respect NRB data residency rules.',
      },
    ],
    features: [
      { title: 'JA3 TLS Fingerprinting', description: 'Flags never-seen, rare or known command-and-control JA3 hashes, which gives some visibility into encrypted traffic.' },
      { title: 'Flow Ensemble', description: 'A calibrated XGBoost model (70%) handles known attacks, while an Isolation Forest (30%) looks for zero-day anomalies.' },
      { title: 'Behavior Analytics', description: 'ML scores are blended with banking rules and 12 Windows attacker fingerprints, then aggregated per source IP with an evidence threshold.' },
      { title: 'Gated Fusion', description: 'A sigmoid gate blends the Flow and Behavior scores with Packet as a smaller signal, followed by segment amplification and a co-occurrence boost.' },
      { title: 'Kill-Chain Detection', description: 'A graph search looks for the lateral-movement path WS-KTM to SRV-DC to SRV-SQL to the SWIFT gateway.' },
      { title: 'Tiered Response', description: 'Fixed severity tiers, a honeypot override, a SWIFT tampering shortlist and BLOCK / ALERT / NORMAL decisions.' },
    ],
    tools: ['Python 3.11', 'scikit-learn', 'XGBoost', 'Isolation Forest', 'Random Forest', 'Pandas', 'NumPy', 'NetworkX', 'JA3', 'MITRE ATT&CK', 'Zeek / Suricata data', 'VS Code', 'GitHub'],
    conclusion: `On the 400,000 labeled flows from the hackathon dataset, the full pipeline reached an AUROC of 0.9348 and detected 92.83% of attacks at a 9.07% false-positive rate, inside our 10% target. It also caught all 646 SWIFT tampering incidents. Precision is low at 16%, but that is expected when attacks make up only about 1.8% of all flows. It is the reason the design leans on agreement between agents and on tiered severity, so the alerts stay manageable for an analyst. The fusion step is hand-tuned on purpose, so it stays explainable instead of becoming a learned black box.`,
  },
};

// ─── Slideshow ────────────────────────────────────────────────────────────────

function Slideshow({ slides, title }: { slides: string[]; title: string }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent(prev => (prev + dir + slides.length) % slides.length);
  };

  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  return (
    <div className="relative rounded-[2rem] overflow-hidden bg-surface-low border border-outline-variant">
      <div className="relative aspect-[16/9] overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={current}
            src={slides[current]}
            alt={`${title} screenshot ${current + 1}`}
            custom={direction}
            initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              el.parentElement!.classList.add('flex', 'items-center', 'justify-center', 'min-h-[200px]');
              el.style.display = 'none';
              el.parentElement!.innerHTML = `<span class="text-on-surface-variant text-sm font-mono p-6 text-center">Add screenshot to /assets/</span>`;
            }}
          />
        </AnimatePresence>

        {/* Nav arrows — stop click from bubbling to image click */}
        {slides.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-transparent border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-all z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-transparent border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-all z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Dots — overlaid at bottom of image */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); goTo(i); }}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-6 h-2 bg-primary'
                    : 'w-2 h-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CaseStudy() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const data = id ? caseStudies[id] : null;

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <p className="text-6xl">404</p>
        <p className="text-on-surface-variant">Case study not found.</p>
        <button onClick={() => navigate('/projects')} className="text-primary hover:underline font-medium">
          ← Back to Projects
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-24 pb-16"
    >
      {/* ── BACK ── */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Back to Projects</span>
      </motion.button>

      {/* ── HERO ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-8"
      >
        {/* Category + year pill row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest border border-primary/20">
            {data.category}
          </span>
          <span className="px-3 py-1 bg-surface-variant text-on-surface-variant text-[10px] font-bold rounded-full uppercase tracking-widest">
            {data.year}
          </span>
          <span className="px-3 py-1 bg-surface-variant text-on-surface-variant text-[10px] font-bold rounded-full uppercase tracking-widest">
            {data.role}
          </span>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-6xl lg:text-7xl font-extrabold text-on-surface font-headline tracking-tight leading-none mb-3">
            {data.title}
          </h1>
          <p className="text-xl text-primary font-semibold tracking-wide">{data.subtitle}</p>
        </div>

        {/* Tagline */}
        <p className="text-xl text-on-surface-variant leading-relaxed max-w-3xl border-l-2 border-primary/40 pl-6">
          {data.tagline}
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface-high border border-outline-variant rounded-2xl text-sm font-bold text-on-surface hover:text-primary hover:border-primary transition-all"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          {data.report && (
            <a
              href={data.report}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-surface-high border border-outline-variant rounded-2xl text-sm font-bold text-on-surface hover:text-primary hover:border-primary transition-all"
            >
              <Download className="w-4 h-4" />
              Project Report
            </a>
          )}
          {data.apk && (
            <a
              href={data.apk}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-2xl text-sm font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20"
            >
              <Smartphone className="w-4 h-4" />
              Download APK
            </a>
          )}
        </div>
      </motion.div>

      {/* ── COVER IMAGE (hidden when there is no cover) ── */}
      {data.coverImage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-[2.5rem] overflow-hidden border border-outline-variant aspect-[16/7] relative"
        >
          <img
            src={data.coverImage}
            alt={data.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              el.parentElement!.classList.add('bg-surface-low', 'flex', 'items-center', 'justify-center');
              el.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        </motion.div>
      )}

      {/* ── META STRIP ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Year', value: data.year },
          { label: 'Role', value: data.role },
          { label: 'Team', value: data.team.length === 1 ? 'Solo' : `${data.team.length} Members` },
          { label: 'Category', value: data.category.split('/')[0].trim() },
        ].map(({ label, value }) => (
          <div key={label} className="bg-surface-low rounded-2xl border border-outline-variant p-6 text-center">
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">{label}</p>
            <p className="text-base font-bold text-on-surface">{value}</p>
          </div>
        ))}
      </motion.div>

      {/* ── ABSTRACT ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-12 items-start"
      >
        <h2 className="text-3xl font-extrabold text-on-surface font-headline">Abstract</h2>
        <p className="text-on-surface-variant leading-relaxed text-lg">{data.abstract}</p>
      </motion.section>

      {/* ── OBJECTIVES ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="space-y-10"
      >
        <h2 className="text-3xl font-extrabold text-on-surface font-headline">Objectives</h2>
        <div className="space-y-4">
          {data.objectives.map((obj) => (
            <div key={obj.number} className="group flex gap-8 bg-surface-low rounded-2xl border border-outline-variant hover:border-primary/30 p-7 transition-all duration-300">
              <span className="text-5xl font-extrabold text-primary/20 font-headline shrink-0 group-hover:text-primary/40 transition-colors select-none">
                {obj.number}
              </span>
              <div>
                <h3 className="text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{obj.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{obj.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── FEATURES ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-10"
      >
        <h2 className="text-3xl font-extrabold text-on-surface font-headline">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.features.map((feat, index) => (
            <div key={feat.title} className="group bg-surface-low rounded-2xl border border-outline-variant hover:border-primary/30 p-6 transition-all duration-300 hover:translate-y-[-2px]">
              <span className="text-3xl font-extrabold text-primary/30 group-hover:text-primary/60 font-headline mb-4 block transition-colors">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-base font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{feat.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── SLIDESHOW (hidden when there are no screenshots) ── */}
      {data.slides.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-extrabold text-on-surface font-headline">Screenshots</h2>
          <Slideshow slides={data.slides} title={data.title} />
        </motion.section>
      )}

      {/* ── TOOLS ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-8"
      >
        <h2 className="text-3xl font-extrabold text-on-surface font-headline">Tools & Technologies</h2>
        <div className="flex flex-wrap gap-3">
          {data.tools.map((tool) => (
            <span key={tool} className="px-5 py-2.5 bg-surface-low border border-outline-variant rounded-xl text-sm font-medium text-on-surface-variant hover:border-primary/40 hover:text-primary transition-all">
              {tool}
            </span>
          ))}
        </div>
      </motion.section>

      {/* ── TEAM ── */}
      {data.team.length > 1 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-extrabold text-on-surface font-headline">Team</h2>
          <div className="flex flex-wrap gap-3">
            {data.team.map((member) => (
              <span
                key={member}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  member === 'Dalton Khatri'
                    ? 'bg-primary/10 text-primary border-primary/30'
                    : 'bg-surface-low text-on-surface-variant border-outline-variant'
                }`}
              >
                {member}
              </span>
            ))}
          </div>
        </motion.section>
      )}

      {/* ── CONCLUSION ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative rounded-[2.5rem] overflow-hidden border border-outline-variant bg-surface-low p-10 lg:p-14"
      >
        {/* Accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4">Conclusion</p>
        <p className="text-on-surface-variant leading-relaxed text-lg max-w-3xl">{data.conclusion}</p>
      </motion.section>

      {/* ── BOTTOM DOWNLOADS ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="flex flex-wrap gap-4 pt-4 border-t border-outline-variant"
      >
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </button>
        <div className="ml-auto flex flex-wrap gap-3">
          {data.report && (
            <a href={data.report} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-high border border-outline-variant rounded-xl text-sm font-bold text-on-surface hover:text-primary hover:border-primary transition-all">
              <Download className="w-4 h-4" />
              Download Report
            </a>
          )}
          {data.apk && (
            <a href={data.apk} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-sm font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20">
              <Smartphone className="w-4 h-4" />
              Download APK
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}