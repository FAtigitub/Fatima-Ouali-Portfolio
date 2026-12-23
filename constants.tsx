import { Project, SkillCategory, Experience } from './types';

export const PROFILE_BIO = "I am a computer engineer focused on artificial intelligence and automation, with a strong background in software development. Across my full-time role at Qualiso and previous internships, I have built practical solutions for conversational analytics, document OCR, financial processing, and web applications. I enjoy solving concrete technical problems and learning quickly within an engineering team.";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '10',
    title: 'Used-Vehicle Conversational Data Agent',
    description: 'Bilingual (French/English) conversational analytics agent for used-vehicle data (text or voice in; tables, charts, voice or Excel out) with 3-layer security checks, intent routing, and a ~20-rule anomaly detection engine.',
    detailedOverview: [
      'A bilingual (French and English) conversational analytics orchestrator built in n8n over a used-vehicle PostgreSQL database. Users can ask questions by text or voice (transcribed via VoScope) and receive results as written answers, structured tables, generated charts, voice replies, or downloadable Excel files.',
      'Before running any query, the workflow produces a structured orchestration JSON capturing the intent (valid query, benchmark, anomaly, context reply, greeting, or security refusal), language, complexity (easy or complex), conversation memory references, exact database column filters, requested output format, and SQL hints.',
      'A dedicated anomaly pipeline pairs an AI agent (which writes the base SQL template, filters, grouping, and output format) with deterministic JavaScript code that computes statistics for comparable vehicles and flags anomalous rows with scores, severities, and clear reasons.'
    ],
    architectureSteps: [
      {
        title: 'Input Capture & Voice Transcription',
        detail: 'Accepts written messages or voice notes. Audio messages are transcribed to text and verified for clarity before entering the pipeline.'
      },
      {
        title: 'Comprehension & Security Guardrails',
        detail: 'Checks transcription clarity, blocks unauthorized or sensitive-data requests, resolves follow-up questions with conversation memory, and outputs the orchestration JSON.'
      },
      {
        title: 'Specialized Agent Routing',
        detail: 'Routes each request to the right handler: simple direct queries, complex cross-analysis, general conversation, benchmark comparisons (models, brands, years, prices), or anomaly detection.'
      },
      {
        title: 'SQL Guard & Data Analysis',
        detail: 'Applies a final pre-query security check, detects and normalizes text filter values against distinct DB entries, runs the query, and computes comparable-vehicle statistics.'
      },
      {
        title: 'Anomaly Engine & Filtering',
        detail: 'Evaluates ~20 deterministic rules across price, date, data quality, mileage, fraud, duplicates, and wreck status, then filters and groups rows by severity, category, and type.'
      },
      {
        title: 'Adaptive Response Formatting',
        detail: 'Chooses the best output format for the request and delivers a polished reply: Excel export for large datasets, chart for visuals, table for details, voice reply, or short written answer.'
      }
    ],
    features: [
      'Bilingual orchestration (French / English) with structured JSON plans and exact DB column entity mapping.',
      'Follow-up memory handling (isFollowup / needsMemory) to inherit filters across multi-turn conversations.',
      'PRICE rules: negative price (CRITICAL) and IQR + MAD outlier detection for abnormally low or high prices (HIGH).',
      'DATE & DATA_QUALITY rules: sale before registration (CRITICAL), future sale date (HIGH), and registration year out of bounds (< 1950 or > current year + 1, HIGH).',
      'KM rules: negative or > 1,000,000 km (CRITICAL), > 3x median or above upper IQR (HIGH), < 15% of median or below lower IQR (MEDIUM).',
      'FRAUD rules: incoherent price vs. mileage (HIGH), single chassis linked to multiple plates (CRITICAL), and mileage rollback between sales (CRITICAL).',
      'DUPLICATE & EPAVE rules: repeated chassis/plate sales (HIGH) and wreck flag/date mismatches (MEDIUM).'
    ],
    reliability: [
      'Three sequential security gates: transcription clarity check, authorization/sensitive-data guardrail, and pre-database access check.',
      'Anomaly agent supports up to 2 automatic retries with a dedicated error branch and safe polite fallbacks.',
      'Deterministic code executes all anomaly rules and statistics rather than trusting LLM arithmetic.'
    ],
    technologies: ['n8n', 'Ollama', 'PostgreSQL', 'LLMs', 'VoScope', 'JavaScript', 'Data Analysis'],
    category: 'AI Automation',
    role: 'AI Automation Engineer · Qualiso (Full-Time)',
    focus: 'Conversational Analytics & Anomaly Detection',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '11',
    title: 'Fuel-Ticket OCR Pipeline',
    description: 'Automated fuel-ticket OCR pipeline in n8n with ImageMagick preprocessing, brand-aware vision extraction (TotalEnergies, Afriquia), 3-read majority voting, validation scoring (/100), SSH queue locking, retries, and 30-day archiving.',
    detailedOverview: [
      'An end-to-end OCR automation suite built with n8n, SSH file queues, ImageMagick, and self-hosted Ollama vision models (qwen3.5:9b) to extract, validate, score, and sync fuel-ticket receipts into a fleet operations platform.',
      'Rather than relying on a single OCR pass, the pipeline detects the station logo first, filters extraction to the fields relevant to that brand (TotalEnergies, Afriquia, or generic fallback), and runs a 3-read majority voting mechanism so blurry digits are never guessed.',
      'Two companion scheduled workflows keep the queue healthy in production: a 10-minute recovery job re-queues stuck tickets from processing back to incoming, and a daily 04:00 archival job organizes files older than 30 days into YYYY/MM archive folders.'
    ],
    architectureSteps: [
      {
        title: 'Dual Trigger & Discovery',
        detail: 'Starts immediately via POST webhook when a new ticket is uploaded, backed by a scheduled 30-minute trigger that lists remaining files in incoming from oldest to newest.'
      },
      {
        title: 'Atomic Anti-Duplicate Claim',
        detail: 'Extracts the operation ID from the filename, processes tickets sequentially, and moves each file from incoming to processing (CLAIMED / SKIP) to prevent double processing.'
      },
      {
        title: 'ImageMagick Preprocessing',
        detail: 'Converts receipts to grayscale, boosts contrast, upscales by 150%, sharpens text, and encodes to base64 (with raw-image fallback if ImageMagick is unavailable).'
      },
      {
        title: 'Brand Detection & 3-Read OCR Voting',
        detail: 'Detects the station logo (TOTALENERGIES, AFRIQUIA, or unknown), runs 3 Ollama vision reads, keeps fields that agree at least 2 out of 3 times (otherwise null), and filters fields by brand.'
      },
      {
        title: 'Normalization, Coherence & Scoring',
        detail: 'Normalizes ticket number, dates (YYYY-MM-DD), times (HH:MM:SS), amounts, DH/DHS to MAD, cards, and plates. Checks quantity x unit_price = amount (tolerance: max 0.5 MAD or 0.5%) and computes a 0-100 confidence score.'
      },
      {
        title: 'Sync, Error Routing & Archiving',
        detail: 'Posts validated JSON to the fleet-operations API and moves successful tickets to processed. Errors are classified as TECHNICAL (re-queued) or TICKET (moved to errors), while a daily 04:00 job archives files older than 30 days.'
      }
    ],
    features: [
      'Brand-specific routing and field filtering for TotalEnergies, Afriquia, and unknown station formats.',
      '3-read majority voting (2/3 agreement threshold) to eliminate hallucinated numbers on low-quality receipts.',
      'Strict arithmetic coherence check (quantity x unit price vs. total); clears all three if inconsistent rather than fabricating missing values.',
      'Weighted confidence scoring (/100): -20 ticket number or amount, -15 station or date, -10 product or quantity, -5 card/unit price/mileage, -3 card type/code.',
      'Validates required fields (ticket_number, ticket_date, product, station), rejects future/invalid dates, non-positive amounts/quantities, and non-numeric authorizations.',
      'Outputs normalized fields, trusted values, final_score, confidence_score, is_valid, validation_errors, and warnings.'
    ],
    reliability: [
      'Atomic move-to-processing lock guarantees each uploaded ticket is claimed by only one run.',
      'Automatic TECHNICAL vs. TICKET error classification sends transient failures back to incoming and unreadable tickets to errors.',
      'Re-queue workflow runs every 10 minutes to recover any file stuck in processing longer than 30 minutes.',
      'Daily 04:00 retention workflow moves files older than 30 days into archive_processed/YYYY/MM and archive_errors/YYYY/MM.'
    ],
    technologies: ['n8n', 'Ollama (qwen3.5:9b)', 'ImageMagick', 'OCR', 'SSH', 'JavaScript', 'PostgreSQL'],
    category: 'AI Automation',
    role: 'AI Automation Engineer · Qualiso (Full-Time)',
    focus: 'Document OCR & Production File Queue',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '12',
    title: 'CV Helper Recruitment Automation',
    description: 'Production recruitment automation suite with an HMAC webhook gateway, FastAPI document conversion service (cv-convert), 4-pass Ollama vision extraction, SHA-256 deduplication, code-verified offer preselection, CVthèque classification, and signed Laravel callbacks.',
    detailedOverview: [
      'CV Helper automates end-to-end resume processing for a multi-tenant recruitment platform without manual intervention. It combines four components: an HMAC-secured webhook gateway, a FastAPI conversion microservice (cv-convert), a Preselection workflow for job offers, and a Classification workflow for company talent pools (CVthèque).',
      'Every CV is converted to both witness text (for verification) and stacked PNG images (so the vision model reads layout accurately). Four focused Ollama vision passes extract identity/skills, experiences/projects, actually used technologies, and education/languages/certifications.',
      'In Preselection, AI answers each offer criterion with evidence and deterministic code verifies every number against CV dates and records. In CVthèque, the AI only receives job-relevant fields (never identity, education, languages, or certifications) to assign company-defined categories and subcategories.'
    ],
    architectureSteps: [
      {
        title: 'HMAC-Secured Webhook Gateway',
        detail: 'Exposes separate signed endpoints for preselection and CVthèque. Validates timestamp (< 5 min anti-replay), HTTP method, endpoint path, raw-body SHA-256 hash, and constant-time HMAC signature. Persists before replying 200 Received with the queue ID.'
      },
      {
        title: 'Queue Locking & Smart Deduplication',
        detail: 'Processes batches up to 50 CVs sequentially using PostgreSQL row locks with 20s polling fallback. Computes file SHA-256 hash to skip unchanged recent CVs (< 1 month) or reuse previously parsed profiles without re-running OCR.'
      },
      {
        title: 'FastAPI Conversion (cv-convert)',
        detail: 'Detects real file type by magic bytes (PDF, DOCX, legacy DOC, images; 25 MB limit). POST /doc-text extracts witness text (pypdfium2, docx2txt, optional Tika/LibreOffice). POST /to-image renders up to 5 pages at 150 DPI into a single PNG using isolated LibreOffice profiles.'
      },
      {
        title: '4-Pass Ollama Vision Extraction',
        detail: 'Runs passes A (identity, summary, skills), B (experiences & projects in their strict sections), T (used vs. listed technologies), and C (education, languages, certifications). Cross-checks and repairs emails, phones (+212), LinkedIn URLs, dates, degrees, schools, and OCR typos from witness text.'
      },
      {
        title: 'Normalization & Offer / Category AI',
        detail: 'Computes exact experience durations, highest earned degree, language levels, and sorted education. For offers, evaluates criteria and verifies years/counts by code. For CVthèque, classifies into company categories/subcategories using only job-related fields.'
      },
      {
        title: 'HMAC-Signed Laravel Callbacks',
        detail: 'Sends structured candidate profile plus criteria results or category IDs with SHA-256 body hash and HMAC signature. Marks a CV done only after platform confirmation, with fallback resend without criteria if rejected.'
      }
    ],
    features: [
      'Gateway returns explicit status codes (200 Received, 401 invalid/expired signature, 400 malformed JSON, 422 missing IDs, 500 queue unavailable) with exact reasons.',
      'Cross-tenant isolation: candidate matching and categories stay scoped per company; only raw file parsing can be reused to avoid duplicate AI work.',
      'Magic-byte content detection in FastAPI ignores fake file extensions and supports JSON base64, multipart uploads, and URL inputs.',
      'Code-verified preselection criteria: recalculates experience years from job dates, counts certifications/languages, ignores skills without work evidence, and flips unsupported answers to no/0.',
      'Safe CVthèque classification: maps AI-selected names back to real DB IDs, corrects unique mismatched subcategories (capping confidence at 70%), drops suggestions below 50% confidence, and never blocks sending the profile.'
    ],
    reliability: [
      'Constant-time HMAC comparison prevents timing leaks; 5-minute timestamp window blocks replay attacks; signed path prevents cross-queue tampering.',
      'Lease renewal (+15 min) before each AI extraction pass prevents overlapping workers; CVs stuck over 50 minutes are automatically re-queued.',
      'Transient processing errors retry up to 3 times (1 min / 2 min backoff); failed callbacks retry at 5, 10, and 15 minutes before finalizing.',
      'Per-call headless LibreOffice user profiles allow concurrent Word conversions without lock collisions.'
    ],
    technologies: ['FastAPI', 'n8n', 'Ollama', 'PostgreSQL', 'HMAC', 'SHA-256', 'pypdfium2', 'LibreOffice', 'Laravel'],
    category: 'AI Automation',
    role: 'AI Automation Engineer · Qualiso (Full-Time)',
    focus: 'Recruitment Automation, Vision Extraction & API Security',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '13',
    title: 'Financial Document Processing Automation',
    description: 'Automated n8n workflows for processing invoices and banking statements using LLMs and RAG for intelligent extraction, verification, and discrepancy reporting.',
    detailedOverview: [
      'Built during my AI Workflow Automation internship at IT GLOBAL SERVICES to reduce manual data entry and reconciliation effort on recurring financial documents, including supplier invoices and banking statements.',
      'The workflows combine n8n orchestration with LLM and Retrieval-Augmented Generation (RAG) extraction so key accounting fields can be pulled consistently across varied document layouts and cross-checked automatically.'
    ],
    architectureSteps: [
      {
        title: 'Document Ingestion',
        detail: 'Receives incoming invoices and banking statements and prepares their text content for structured processing.'
      },
      {
        title: 'LLM & RAG Extraction',
        detail: 'Uses LLMs paired with RAG context to extract vendor details, invoice numbers, dates, line items, totals, and bank transaction entries.'
      },
      {
        title: 'Verification & Cross-Check',
        detail: 'Compares extracted invoice figures against banking statement records and expected rules to detect mismatches or missing details.'
      },
      {
        title: 'Discrepancy Reporting',
        detail: 'Generates clear alerts and discrepancy summaries flagging inconsistencies automatically for finance review.'
      }
    ],
    features: [
      'Automated extraction for both invoices and banking statements with varied layouts.',
      'RAG-assisted context lookup to improve accuracy on vendor and account fields.',
      'Automatic verification checks to detect duplicate, mismatched, or inconsistent entries.',
      'Structured discrepancy reports that highlight records requiring human follow-up.'
    ],
    technologies: ['n8n', 'LLMs', 'RAG', 'OCR', 'Document Processing'],
    category: 'AI Automation',
    role: 'AI Workflow Automation Intern · IT GLOBAL SERVICES',
    focus: 'Financial Document Automation & RAG',
    imageUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '1',
    title: 'Dental Reservation System',
    description: 'End-to-end appointment booking automation for a dental clinic using n8n and the Gemini API, handling patient requests, confirmations, and reminders.',
    detailedOverview: [
      'An automated booking workflow built with n8n and the Gemini API to manage dental clinic appointments from initial inquiry through confirmation and follow-up.',
      'By handling repetitive scheduling conversations automatically, the system helps reduce administrative workload and keeps patients informed about their upcoming visits.'
    ],
    architectureSteps: [
      {
        title: 'Patient Request Intake',
        detail: 'Captures appointment inquiries and routes the message to the n8n workflow.'
      },
      {
        title: 'Intent & Slot Understanding',
        detail: 'Uses the Gemini API to interpret requested treatments, preferred dates, and patient details.'
      },
      {
        title: 'Confirmation & Reminders',
        detail: 'Sends automated confirmations and scheduled appointment reminders to reduce missed visits.'
      }
    ],
    features: [
      'Natural-language appointment requests processed through the Gemini API.',
      'Full booking cycle automation: intake, confirmation, and reminders.',
      'Webhook-ready n8n workflow designed for low manual maintenance.'
    ],
    technologies: ['n8n', 'Gemini API', 'Automation', 'Webhooks'],
    category: 'AI Automation',
    role: 'Personal Project',
    focus: 'Appointment Automation',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '2',
    title: 'RAG Conversational Agent',
    description: 'Internal knowledge-base assistant powered by Retrieval-Augmented Generation (RAG) using n8n, Pinecone vector search, and Cohere.',
    detailedOverview: [
      'A conversational AI agent designed to answer questions accurately from internal documents using Retrieval-Augmented Generation (RAG).',
      'Documents are indexed in Pinecone for fast semantic similarity search, and Cohere generates clear answers grounded in the retrieved passages instead of guessing from general model memory.'
    ],
    architectureSteps: [
      {
        title: 'Document Indexing',
        detail: 'Splits internal content into chunks, generates embeddings, and stores them inside Pinecone.'
      },
      {
        title: 'Semantic Retrieval',
        detail: 'Searches Pinecone for the most relevant document excerpts matching each user question.'
      },
      {
        title: 'Grounded Generation',
        detail: 'Uses Cohere inside n8n to compose accurate, contextual responses backed by retrieved data.'
      }
    ],
    features: [
      'Fast vector similarity search across internal knowledge bases with Pinecone.',
      'Contextual, source-grounded response generation via Cohere.',
      'Modular n8n pipeline that makes updating or adding new source documents straightforward.'
    ],
    technologies: ['n8n', 'Pinecone', 'Cohere', 'RAG'],
    category: 'AI Automation',
    role: 'Personal Project',
    focus: 'Retrieval-Augmented Generation',
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '4',
    title: 'Multimodal WhatsApp Assistant',
    description: 'WhatsApp support assistant built with n8n and the WhatsApp API, processing text, voice notes, and images in one automated workflow.',
    detailedOverview: [
      'A conversational assistant connected to WhatsApp through n8n so users can interact naturally using text messages, audio voice notes, or photos.',
      'The workflow detects the incoming media type, runs the appropriate processing branch (transcription for audio, visual understanding for images), and replies directly inside the chat thread.'
    ],
    architectureSteps: [
      {
        title: 'WhatsApp Webhook Intake',
        detail: 'Receives incoming user messages and identifies whether the content is text, audio, or image.'
      },
      {
        title: 'Multimodal Processing',
        detail: 'Routes voice notes for audio transcription, images for visual analysis, and text directly to the conversational logic.'
      },
      {
        title: 'Automated Reply',
        detail: 'Sends contextual responses back through the WhatsApp API to handle support inquiries or requests.'
      }
    ],
    features: [
      'Unified handling of text, audio messages, and images in a single conversation flow.',
      'Direct integration with the WhatsApp API orchestrated by n8n.',
      'Suitable for customer support triage, FAQ answers, and order/request intake.'
    ],
    technologies: ['n8n', 'WhatsApp API', 'Audio Processing', 'Computer Vision'],
    category: 'AI Automation',
    role: 'Personal Project',
    focus: 'Multimodal Support Automation',
    imageUrl: '/projects/whatsapp-assistant.jpg',
    sourceCodeUrl: '#',
  },
  {
    id: '5',
    title: 'Healthy Tracker AI',
    description: 'Food analysis and personalized recommendation backend built with Spring Boot and a YOLO computer vision model.',
    detailedOverview: [
      'A nutrition and wellness application combining a Java Spring Boot backend with a YOLO computer vision model for automated meal analysis.',
      'Users can submit food images to detect ingredients and receive nutritional estimates along with personalized food and recommendation insights.'
    ],
    architectureSteps: [
      {
        title: 'Image Upload API',
        detail: 'Spring Boot REST endpoint receives meal photos and coordinates analysis.'
      },
      {
        title: 'YOLO Food Detection',
        detail: 'Runs the trained ML/YOLO model to identify food items present in the image.'
      },
      {
        title: 'Recommendations Engine',
        detail: 'Maps detected foods to nutritional information and generates tailored dietary and wellness recommendations.'
      }
    ],
    features: [
      'Automated meal photo analysis powered by YOLO object detection.',
      'Structured backend architecture built in Java Spring Boot.',
      'Personalized nutrition and recommendation outputs based on detected food items.'
    ],
    technologies: ['Spring Boot', 'YOLO', 'Java', 'ML Model'],
    category: 'AI/ML',
    role: 'Personal Project',
    focus: 'Food Analysis & ML Recommendations',
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '6',
    title: 'Flutter Nutrition App',
    description: 'Mobile app built with Flutter and a deep learning model for meal photo detection and instant nutritional insights.',
    detailedOverview: [
      'A cross-platform mobile application developed with Flutter that integrates a deep learning food-detection model so users can inspect meals directly from their phone.',
      'By combining image recognition with instant nutritional breakdowns, the app makes tracking everyday food choices fast and accessible.'
    ],
    architectureSteps: [
      {
        title: 'Capture or Select Meal',
        detail: 'Users take a photo or pick an existing image inside the Flutter interface.'
      },
      {
        title: 'Deep Learning Inference',
        detail: 'Passes the image through the DL model to recognize foods present in the frame.'
      },
      {
        title: 'Nutritional Summary',
        detail: 'Displays instant nutritional details and easy-to-read insights on mobile.'
      }
    ],
    features: [
      'Cross-platform mobile UI built with Flutter.',
      'Integrated deep learning model for food detection from photos.',
      'Instant nutritional insights formatted cleanly for everyday mobile use.'
    ],
    technologies: ['Flutter', 'DL Model', 'Computer Vision', 'Mobile'],
    category: 'Mobile',
    role: 'Personal Project',
    focus: 'Mobile Food Detection',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '7',
    title: 'Animal Adoption Platform',
    description: 'Full-stack web application built with Django and MySQL for managing animal shelter profiles and online adoption requests.',
    detailedOverview: [
      'A web platform developed with Django and MySQL that helps shelters organize animal listings and lets prospective adopters browse available pets and submit adoption requests online.',
      'The relational database structure keeps animal profiles, availability status, and adoption applications synchronized in a clean management interface.'
    ],
    features: [
      'Shelter management interface for creating, updating, and tracking animal profiles.',
      'Browseable listings so visitors can explore animals available for adoption.',
      'Online adoption request workflow backed by Django ORM and MySQL.'
    ],
    technologies: ['Django', 'Python', 'MySQL'],
    category: 'Web Dev',
    role: 'Personal Project',
    focus: 'Full-Stack Web Application',
    imageUrl: '/projects/animal-adoption.jpg',
    sourceCodeUrl: '#',
  },
  {
    id: '8',
    title: 'Virtual Study Groups Platform',
    description: 'Collaborative student web platform built with Java JEE and MySQL for sharing study resources, discussions, and group organization.',
    detailedOverview: [
      'A collaborative web application designed for students using Java JEE (MVC) and MySQL, providing a centralized place to organize study groups.',
      'The platform supports structured collaboration so students can manage groups, share learning materials, and keep discussions organized around their courses.'
    ],
    features: [
      'MVC architecture implemented with Java JEE for clear separation of views, controllers, and data access.',
      'Student group management and resource sharing backed by MySQL.',
      'Discussion and collaboration workflows tailored for academic study sessions.'
    ],
    technologies: ['Java JEE', 'MySQL', 'MVC'],
    category: 'Web Dev',
    role: 'Personal Project',
    focus: 'Collaborative Web Platform',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '9',
    title: 'E-commerce Application',
    description: 'Full online store built with ASP.NET and SQL Server featuring product catalog management, shopping cart, and order processing.',
    detailedOverview: [
      'A complete full-stack e-commerce web application built using ASP.NET and SQL Server covering the core online retail workflow.',
      'Shoppers can browse products, manage items inside a shopping cart, and place orders, while catalog and order data are persisted cleanly in SQL Server.'
    ],
    features: [
      'Product catalog browsing and management connected to SQL Server.',
      'Interactive shopping cart supporting item additions, quantity updates, and checkout.',
      'Order creation and tracking workflow built with ASP.NET.'
    ],
    technologies: ['ASP.NET', 'SQL Server', 'Full-Stack'],
    category: 'Web Dev',
    role: 'Personal Project',
    focus: 'E-commerce Web Application',
    imageUrl: '/projects/ecommerce-app.jpg',
    sourceCodeUrl: '#',
  }
];

export const FEATURED_PROJECT_IDS = ['10', '11', '12'];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    skills: [
      { name: 'Java', proficiency: 90 },
      { name: 'Python', proficiency: 95 },
      { name: 'JavaScript', proficiency: 85 },
    ]
  },
  {
    category: 'Frameworks',
    skills: [
      { name: 'React', proficiency: 90 },
      { name: 'Node.js', proficiency: 85 },
      { name: 'Django', proficiency: 80 },
      { name: 'FastAPI', proficiency: 88 },
    ]
  },
  {
    category: 'AI & Data',
    skills: [
      { name: 'Machine Learning', proficiency: 85 },
      { name: 'NLP', proficiency: 90 },
      { name: 'OCR', proficiency: 88 },
      { name: 'Data Analysis', proficiency: 85 },
      { name: 'Data Visualization', proficiency: 85 },
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', proficiency: 90 },
      { name: 'PostgreSQL', proficiency: 88 },
      { name: 'MongoDB', proficiency: 90 },
      { name: 'PL/SQL', proficiency: 80 },
      { name: 'T-SQL', proficiency: 80 },
      { name: 'SQLite', proficiency: 85 },
    ]
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Linux', proficiency: 85 },
      { name: 'Git', proficiency: 90 },
      { name: 'Postman', proficiency: 90 },
      { name: 'n8n', proficiency: 95 },
      { name: 'Ollama', proficiency: 92 },
    ]
  },
  {
    category: 'Languages',
    skills: [
      { name: 'Arabic (Native)', proficiency: 100 },
      { name: 'French (B2)', proficiency: 85 },
      { name: 'English (B2)', proficiency: 85 },
    ]
  }
];

export const CONTACT_INFO = {
  email: 'fatimaouali.it@gmail.com',
  phone: '+212 605518251',
  location: 'Casablanca, Morocco',
  linkedin: 'https://www.linkedin.com/in/fatima-ouali/',
  github: '#'
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'Qualiso',
    role: 'AI Automation Engineer',
    employmentType: 'Full-Time',
    duration: 'April 2026 – December 2026',
    summary: 'Designed and deployed production AI automation pipelines using n8n, self-hosted Ollama LLMs and vision models and PostgreSQL, covering conversational analytics, document OCR and recruitment automation.',
    description: [
      'Built a conversational data agent for used-vehicle data (text or voice in; tables, charts or Excel out) with security checks, intent routing and an anomaly detection engine of about 20 rules (e.g. mileage rollback, duplicate chassis).',
      'Developed a fuel-ticket OCR pipeline with ImageMagick preprocessing, a 3-read voting system, validation and confidence scoring, plus an SSH-based file queue with retries and archiving.',
      'Built CV Helper: HMAC-secured webhook gateway, SHA-256 deduplication, AI CV data extraction, a FastAPI conversion service, job criteria evaluation and scoring (evidence checked by code) and CV classification, with signed Laravel callbacks.'
    ]
  },
  {
    company: 'IT GLOBAL SERVICES',
    role: 'AI Workflow Automation Intern',
    employmentType: 'Internship',
    duration: 'December 2025 – February 2026',
    summary: 'Developed n8n workflows to automate financial document processing, including invoices and banking statements.',
    description: [
      'Built intelligent data extraction using LLMs & RAG for invoices and banking statements.',
      'Implemented invoice verification and discrepancy reporting to flag inconsistencies automatically.'
    ]
  },
  {
    company: 'Ark-x Talent Solutions',
    role: 'AI Workflow Automation Intern',
    employmentType: 'Internship',
    duration: 'September 2025 – January 2026',
    summary: 'Built intelligent automation solutions by combining AI tools and backend development to turn ideas into practical workflows.',
    description: [
      'Engineered n8n automation workflows to streamline and optimize internal processes.',
      'Integrated APIs and LLMs to improve workflow intelligence and decision-making; led personal projects from concept to working build.'
    ]
  },
  {
    company: 'EM300 (Suyula)',
    role: 'Full Stack & AI Developer Intern',
    employmentType: 'Internship',
    duration: 'March 2025 – September 2025',
    summary: 'Engineered the full-stack development of Suyula, a fintech platform for the secondary private equity market in the MEA region.',
    description: [
      'Implemented core features with the MERN stack: multi-role onboarding with KYC verification, an equity marketplace and Stripe Connect payments.',
      'Integrated AWS S3 and MongoDB Atlas; worked in an Agile-Scrum team to deliver a production-ready MVP.'
    ]
  },
  {
    company: 'MNY Goods & Services',
    role: 'Machine Learning Intern',
    employmentType: 'Internship',
    duration: 'July 2024 – August 2024',
    summary: 'Fine-tuned the Llama 3 8B model to build a specialized Java code generator using NLP and transfer learning.',
    description: [
      'Managed the full model lifecycle: data preprocessing, optimization and performance evaluation for accurate code generation.'
    ]
  },
  {
    company: 'Marsa Maroc',
    role: 'Full-Stack Developer Intern',
    employmentType: 'Internship',
    duration: 'August 2023 – September 2023',
    summary: 'Contributed to a full-stack web app for ship assignment management using Django and Python, with a user-friendly interface.',
    description: [
      'Designed the database and data models with the Django ORM; developed automated assignment features to improve operational efficiency.'
    ]
  },
  {
    company: 'DECOD Group',
    role: 'Java Web Developer Intern',
    employmentType: 'Internship',
    duration: 'May 2021',
    summary: 'Developed a dynamic school management website with Java JEE (MVC), from design to deployment.',
    description: [
      'Designed the database schema, implemented CRUD operations, and built responsive HTML/CSS, JavaScript and JSP interfaces.'
    ]
  }
];

export const EDUCATION = [
  {
    institution: 'EMSI',
    degree: 'State Engineering Degree in Computer Science and Networks',
    year: '2022 – 2025',
    location: 'Casablanca'
  },
  {
    institution: 'BTS',
    degree: "Higher Technician's Certificate (BTS) in Information Systems Development",
    year: '2019 – 2021',
    location: 'Settat'
  },
  {
    institution: 'El Fachtali High School',
    degree: 'Baccalaureate in Life and Earth Sciences',
    year: '2018 – 2019',
    location: 'Casablanca'
  }
];

export const CERTIFICATIONS = [
  'Data Science Program – ALX Africa',
  'Precision Medicine & Cloud Computing with AI/ML in Healthcare – ALX & Stanford University',
  'Python for Everybody – University of Michigan (Coursera)',
  'Java Programming – University of Pennsylvania (Coursera)',
  'Machine Learning – IBM (Coursera)',
  'Generative AI Foundations – Udacity',
  'Big Data with Spark and Hadoop – IBM',
  'AI Fundamentals – IBM SkillsBuild'
];

export const INTERESTS = ['Digital Design', 'Reading'];