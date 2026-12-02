/**
 * Centralized portfolio content configuration.
 * Edit text, media paths, placeholders, and links in this single file.
 */

export const portfolioData = {
  meta: {
    brand: 'SURJITH',
    role: 'ASPIRING UI/UX DESIGNER',
    scrollPrompt: 'SCROLL TO EXPLORE',
    location: 'TRICHY, INDIA',
    availability: 'OPEN TO INTERNSHIPS & COLLABORATIONS',
  },

  navLinks: [
    { label: 'Index', href: '#hero' },
    { label: 'Portrait', href: '#portrait' },
    { label: 'About', href: '#about' },
    { label: 'Craft', href: '#skills' },
    { label: 'Work', href: '#projects' },
    { label: 'Credentials', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],

  portrait: {
    // Replace public/images/profile.jpg with your own photograph at any time.
    image: '/images/profile.jpg',
    imageAlt: 'Monochrome editorial portrait of Surjith',
    headline: "HELLO, I'M SURJITH.",
    statement:
      'An aspiring UI/UX designer passionate about creating meaningful digital experiences.',
    caption: 'FIG. 01 — PORTRAIT STUDY / 2026',
  },

  about: {
    sectionIndex: '02',
    sectionLabel: 'ABOUT ME',
    headline: 'Designing with clarity, restraint, and human empathy.',
    intro:
      'I am Surjith, an aspiring UI/UX designer and frontend developer focused on shaping intuitive interfaces where structure meets emotion. Grounded in user-centered thinking and clean technical execution, I explore how typography, spatial rhythm, and thoughtful interaction turn everyday software into calm, memorable digital experiences.',
    facts: [
      { label: 'Name', value: 'Surjith' },
      { label: 'Degree', value: 'B.Tech Information Technology' },
      {
        label: 'Institution',
        value:
          'University College of Engineering, BIT Campus, Anna University, Trichy.',
      },
      { label: 'Graduation', value: '2027' },
    ],
  },

  skills: {
    sectionIndex: '03',
    sectionLabel: 'DISCIPLINES & TOOLS',
    heading: 'Core Capabilities',
    subtext:
      'A focused toolkit bridging visual interface craft, systems thinking, and foundational code.',
    items: [
      {
        id: 'figma',
        index: '01',
        name: 'Figma',
        category: 'Interface & Prototyping',
        focus: 'Component systems, auto-layout grids, wireframing & interactive flows.',
      },
      {
        id: 'uiux',
        index: '02',
        name: 'UI/UX Design',
        category: 'Experience Architecture',
        focus: 'User-centered thinking, visual hierarchy, usability & editorial layouts.',
      },
      {
        id: 'html',
        index: '03',
        name: 'HTML',
        category: 'Semantic Markup',
        focus: 'Accessible document structure, landmark hierarchy & clean DOM semantics.',
      },
      {
        id: 'css',
        index: '04',
        name: 'CSS',
        category: 'Visual Styling & Motion',
        focus: 'Responsive grid architecture, fluid typography & refined transitions.',
      },
      {
        id: 'python',
        index: '05',
        name: 'Python',
        category: 'Logic & Problem Solving',
        focus: 'Structured programming, algorithmic thinking & foundational scripting.',
      },
    ],
  },

  projects: {
    sectionIndex: '04',
    sectionLabel: 'SELECTED WORK',
    heading: 'Featured Case Studies',
    categories: [
      { id: 'ALL', label: 'All Projects' },
      { id: 'UI/UX DESIGN', label: 'UI/UX Design' },
      { id: 'DATA ANALYTICS', label: 'Data Analytics' },
      { id: 'SOFTWARE DEVELOPMENT', label: 'Software Development' },
    ],
    items: [
      {
        id: 'dineease',
        number: '01',
        featured: true,
        categoryGroup: 'UI/UX DESIGN',
        categoryBadge: 'UI/UX DESIGN',
        title: 'DINEEASE',
        tagline: 'Your Table. Your Time.',
        overview:
          'DINEEASE is a modern restaurant table reservation app concept designed to make restaurant discovery and table booking simple, convenient and seamless.',
        stackLabel: 'Tools & Discipline',
        stack: ['Figma', 'UI/UX Design', 'Design System', 'Mobile & Admin Flows'],
        // Replace with your exported Figma cover screenshot when ready
        image: '/images/project-dineease.svg',
        imageAlt:
          'DINEEASE concept architecture showing Forest Green, Deep Green, Luxury Gold tokens and wireframe screen slots',
        status: 'Primary UI/UX Design Case Study',
        ctaLabel: 'Explore Case Study',
        designSystem: {
          colors: [
            { name: 'Forest Green', hex: '#123B2A', role: 'Primary Brand Surface' },
            { name: 'Deep Green', hex: '#09271D', role: 'Canvas & Elevated Cards' },
            { name: 'Luxury Gold', hex: '#D4AF37', role: 'Primary Action & Accents' },
          ],
          typographyNote:
            'Elegant premium typography pairing editorial serif display headings with crisp sans-serif UI controls for rapid menu and reservation scanning.',
        },
        features: [
          'Restaurant discovery',
          'Restaurant details and menus',
          'Table selection',
          'Table availability',
          'Reservation date and time selection',
          'Booking confirmation',
          'Customer account experience',
          'Restaurant admin dashboard',
        ],
        showcaseItems: [
          {
            title: 'Mobile App Mockups',
            slotLabel: 'Figma Export Slot — public/images/dineease-mobile.png',
            caption:
              'Primary customer mobile concept framing restaurant discovery, details, and visual hierarchy.',
          },
          {
            title: 'Customer Booking Flow',
            slotLabel: 'Figma Export Slot — public/images/dineease-flow.png',
            caption:
              'Guided progression from restaurant selection through reservation date, party size, and time slot.',
          },
          {
            title: 'Table Selection Screens',
            slotLabel: 'Figma Export Slot — public/images/dineease-tables.png',
            caption:
              'Interactive floorplan concept showing real-time table availability states and seating preferences.',
          },
          {
            title: 'Booking Confirmation Screen',
            slotLabel: 'Figma Export Slot — public/images/dineease-confirm.png',
            caption:
              'Clear reservation summary card displaying venue, selected table, date/time, and customer account sync.',
          },
          {
            title: 'Restaurant Admin Dashboard',
            slotLabel: 'Figma Export Slot — public/images/dineease-admin.png',
            caption:
              'Operational view for restaurant hosts to manage live floor availability and incoming reservations.',
          },
        ],
        caseStudy: {
          scope: 'UI/UX Design Concept — Figma Architecture',
          overview:
            'DINEEASE ("Your Table. Your Time.") reimagines dining reservations as a calm, refined experience across two connected surfaces: a customer mobile reservation app and a restaurant admin dashboard.',
          problemStatement:
            'Many restaurant reservation flows bury table availability behind slow multi-page forms, separate menu browsing from booking, and leave diners uncertain about seating options until arrival.',
          designGoals: [
            'Unify restaurant discovery, menu exploration, and live table selection in one cohesive flow.',
            'Eliminate booking friction with transparent date, time, and table availability feedback.',
            'Pair warm hospitality luxury (#123B2A, #09271D, #D4AF37) with crisp legibility.',
            'Equip restaurant staff with a structured admin dashboard aligned to customer booking states.',
          ],
          userFlow: [
            { step: '01', title: 'Restaurant Discovery', detail: 'Browse curated venues by cuisine, ambiance, and location.' },
            { step: '02', title: 'Details & Menus', detail: 'Inspect venue atmosphere, curated menu highlights, and hours.' },
            { step: '03', title: 'Date & Time Selection', detail: 'Choose party size, reservation date, and open dining slots.' },
            { step: '04', title: 'Availability & Table Selection', detail: 'View available tables and choose preferred seating.' },
            { step: '05', title: 'Booking Confirmation', detail: 'Review reservation summary and receive instant confirmation.' },
            { step: '06', title: 'Customer Account & Admin Sync', detail: 'Manage upcoming bookings while hosts monitor floor status.' },
          ],
          wireframesPlaceholder:
            'Low-fidelity Figma wireframe frames mapping the 8 core modules (discovery, menus, availability, table map, confirmation, account, and admin dashboard). Replace or attach exported wireframe images from Figma here.',
          finalScreensNote:
            'Figma screen slots below are prepared for direct PNG/JPG exports once finalized in Figma. No synthetic finished UI screens or unverified user testing metrics are fabricated.',
          designDecisions: [
            {
              title: 'Atmospheric Hospitality Palette',
              detail:
                'Forest Green (#123B2A) and Deep Green (#09271D) establish a calm, intimate dining mood, while Luxury Gold (#D4AF37) is reserved strictly for primary CTAs and selected table states.',
            },
            {
              title: 'Spatial Table Clarity Before Checkout',
              detail:
                'Placing table availability and visual table selection directly after date/time selection sets clear expectations and reduces reservation ambiguity.',
            },
            {
              title: 'Dual-Surface Consistency',
              detail:
                'Sharing reservation status vocabulary and layout tokens between the customer account experience and restaurant admin dashboard keeps booking updates predictable.',
            },
          ],
        },
      },
      {
        id: 'fingraph',
        number: '02',
        featured: false,
        categoryGroup: 'DATA ANALYTICS',
        categoryBadge: 'DATA ANALYTICS / FINTECH',
        title: 'FinGraph',
        tagline: 'Real-Time Graph-Based Fraud Analytics',
        overview:
          'Streaming financial transaction intelligence pipeline combining Kafka event ingestion, Flink real-time stream processing, and Neo4j graph analytics to surface coordinated fraud patterns and entity rings.',
        stackLabel: 'Architecture & Stack',
        stack: ['Apache Kafka', 'Apache Flink', 'Neo4j', 'Graph-Based Fraud Analytics'],
        image: '/images/project-fingraph.svg',
        imageAlt: 'FinGraph streaming Kafka, Flink, and Neo4j graph topology diagram',
        status: 'Data Analytics / FinTech Case Study',
        ctaLabel: 'View Case Study',
        caseStudy: {
          scope: 'DATA ANALYTICS / FINTECH',
          overview:
            'FinGraph models financial transactions as an evolving relationship graph so anomalous transfers, shared device networks, and multi-hop fraud rings can be inspected in real time.',
          problemStatement:
            'Traditional row-by-row rules evaluate isolated transactions and miss coordinated fraud patterns hidden across linked accounts, shared identifiers, and rapid multi-hop transfers.',
          designGoals: [
            'Ingest high-throughput transaction streams reliably through Apache Kafka topics.',
            'Enrich and aggregate sliding-window behavioral signals in Apache Flink.',
            'Persist connected entities and money-flow edges in Neo4j for multi-hop graph traversal.',
          ],
          editableFields: [
            {
              heading: '01 / Streaming Ingestion — Kafka & Flink',
              body: 'Event streams pass through Kafka into stateful Flink operators to compute velocity checks and structural graph updates without blocking transaction throughput.',
            },
            {
              heading: '02 / Graph Modeling — Neo4j',
              body: 'Accounts, cards, devices, and transactions are linked in Neo4j to support graph-based fraud analytics, path inspection, and ring detection queries.',
            },
            {
              heading: '03 / Analyst Visibility',
              body: 'Structuring suspicious clusters into clear node-relationship summaries enables faster investigation of connected risk signals.',
            },
          ],
        },
      },
      {
        id: 'careflow',
        number: '03',
        featured: false,
        categoryGroup: 'DATA ANALYTICS',
        categoryBadge: 'DATA ANALYTICS / HEALTHCARE',
        title: 'CareFlow',
        tagline: 'Clinical Process Mining & Pathway Analytics',
        overview:
          'Healthcare workflow analytics pipeline leveraging Python, PM4Py process mining, BigQuery, and dbt to transform raw clinical event logs into structured care-pathway insights and bottleneck visibility.',
        stackLabel: 'Architecture & Stack',
        stack: ['Python', 'PM4Py', 'BigQuery', 'dbt'],
        image: '/images/project-careflow.svg',
        imageAlt: 'CareFlow clinical process mining architecture using Python, PM4Py, BigQuery, and dbt',
        status: 'Data Analytics / Healthcare Case Study',
        ctaLabel: 'View Case Study',
        caseStudy: {
          scope: 'DATA ANALYTICS / HEALTHCARE',
          overview:
            'CareFlow applies process mining techniques to healthcare event data, uncovering real patient journey sequences, transition delays, and pathway deviations.',
          problemStatement:
            'Hospital and clinic event logs are often fragmented across systems, making it difficult for operations teams to trace actual patient pathways against intended clinical protocols.',
          designGoals: [
            'Standardize and model raw healthcare event timestamps in BigQuery using modular dbt transformations.',
            'Apply PM4Py in Python for process discovery, variant analysis, and conformance checking.',
            'Highlight waiting-time bottlenecks and pathway variations clearly for care-operations review.',
          ],
          editableFields: [
            {
              heading: '01 / Data Modeling — BigQuery & dbt',
              body: 'Clean SQL models in dbt organize patient encounter events, timestamps, and activity labels into validated BigQuery analytical tables.',
            },
            {
              heading: '02 / Process Mining — Python & PM4Py',
              body: 'PM4Py discovers directly-follows graphs and pathway variants to reveal actual care sequences and transition durations.',
            },
            {
              heading: '03 / Operational Clarity',
              body: 'Separating common care trajectories from rare edge variants helps teams focus attention on high-impact workflow bottlenecks.',
            },
          ],
        },
      },
      {
        id: 'atm-management-system',
        number: '04',
        featured: false,
        categoryGroup: 'SOFTWARE DEVELOPMENT',
        categoryBadge: 'SOFTWARE DEVELOPMENT',
        title: 'ATM Management System',
        tagline: 'Project Overview Placeholder',
        // Replace with your detailed project overview when ready
        overview:
          'Project overview placeholder — designed to structure core ATM workflows with clarity, reliability, and intuitive user guidance. Replace this editable summary with your problem statement, design decisions, and key outcomes.',
        // Replace with your exact stack items when ready
        stackLabel: 'Technology Stack Placeholder',
        stack: [
          'Tech Stack Placeholder 01',
          'Tech Stack Placeholder 02',
          'Tech Stack Placeholder 03',
        ],
        image: '/images/project-atm.svg',
        imageAlt: 'ATM Management System architectural visual placeholder',
        status: 'Editable Case Study Placeholder',
        ctaLabel: 'View Project',
        caseStudy: {
          scope: 'SOFTWARE DEVELOPMENT — Editable Placeholder',
          overview:
            'This project preview serves as an editable case study container for the ATM Management System. Add your real screenshots, architecture notes, user flow diagrams, and repository link here once finalized.',
          editableFields: [
            {
              heading: '01 / Problem Statement (Placeholder)',
              body: 'Describe the core user friction or system requirement addressed by the ATM Management System.',
            },
            {
              heading: '02 / Design & System Approach (Placeholder)',
              body: 'Document screen hierarchy, transaction flow clarity, error prevention, or logic architecture.',
            },
            {
              heading: '03 / Technology Stack (Placeholder)',
              body: 'List the finalized languages, frameworks, and tools used to build and test the project.',
            },
          ],
        },
      },
    ],
  },

  certificates: {
    sectionIndex: '05',
    sectionLabel: 'CREDENTIALS',
    heading: 'Certifications',
    items: [
      {
        id: 'udemy-cert-01',
        index: '01',
        provider: 'Udemy',
        // Replace with exact Udemy course title once ready
        courseTitle: 'Course Title Placeholder — UI/UX & Frontend Studies',
        status: 'Editable Certificate Placeholder',
        // Replace with actual certificate image path (e.g. /images/certificate-udemy.jpg)
        image: '/images/certificate-placeholder.svg',
        imageAlt: 'Udemy certificate placeholder frame',
        note: 'Placeholder entry — update course title, completion date, and certificate image in src/data/portfolioData.js.',
      },
    ],
  },

  contact: {
    sectionIndex: '06',
    sectionLabel: 'INITIATE DIALOGUE',
    heading: "LET'S CREATE SOMETHING MEANINGFUL.",
    subtext:
      'Available for UI/UX design internships, collaborative digital products, and thoughtful frontend builds.',
    email: 'surjith2610@gmail.com',
    socials: [
      {
        label: 'LinkedIn',
        handle: '/in/surjiths26',
        url: 'https://www.linkedin.com/in/surjiths26',
      },
      {
        label: 'GitHub',
        handle: '@surjith2610-bit',
        url: 'https://github.com/surjith2610-bit',
      },
    ],
  },
};
