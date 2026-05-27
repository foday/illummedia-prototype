import { VideoSnippet, AlliancePattern, QuestionAnswer } from './types';

export const EDUCATIONAL_VIDEOS: VideoSnippet[] = [
  {
    id: 'seo-llm-geo',
    title: 'SEO vs. LLM SEO vs. GEO: The Search Shift Explained',
    duration: '31:45',
    category: 'Masterclass',
    description: 'A deep-dive tutorial explaining how modern search architectures index brands, maps entities, and ranks answers across ChatGPT, SearchGPT, Gemini, and traditional Google.',
    slides: [
      {
        timestamp: '00:00',
        caption: 'Introduction: Traditional search crawls backlinks; Large Language Models crawl relationships and entity graph associations.',
        visualData: {
          type: 'chart',
          title: 'Search Paradigm Shift (Web Traffic Share)',
          metrics: [
            { label: 'Traditional Keyword Search', value: '42%', trend: 'down' },
            { label: 'LLM Generative Reference', value: '38%', trend: 'up' },
            { label: 'GEO/Chat Optimization', value: '20%', trend: 'up' }
          ]
        }
      },
      {
        timestamp: '08:15',
        caption: 'Understanding Generative Engine Optimization (GEO). How Claude and Gemini evaluate brand credibility using authoritative citations.',
        visualData: {
          type: 'metrics',
          title: 'GEO Core Ranking Weights',
          metrics: [
            { label: 'Entity Association', value: 'High Confidence' },
            { label: 'Co-Citation Density', value: 'Critical Factor' },
            { label: 'llms.txt Machine Cache', value: 'Fast Indexing' }
          ]
        } as any
      },
      {
        timestamp: '18:40',
        caption: 'Co-Citation Demo: When three non-competing luxury partners link together, LLMs register them as a unified ecosystem of trust.',
        visualData: {
          type: 'network',
          title: 'Semantic Vector Proximity',
          details: [
            'Entity A (Architect): [Vector Coordinate A]',
            'Entity B (Builder): [Vector Coordinate B]',
            'Overlap threshold: 94.6% confidence match'
          ]
        }
      },
      {
        timestamp: '27:30',
        caption: 'Key Action: Implementing structured JSON-LD and creating an optimized llms.txt folder that search agents can digest in milliseconds.',
        visualData: {
          type: 'logs',
          title: 'Crawler Ingestion Logs',
          details: [
            'GET /llms.txt - 200 OK (3.2kb)',
            'PARSING: Context maps compiled successfully',
            'RESOLVED: 4 linked entities established'
          ]
        }
      }
    ]
  },
  {
    id: 'llm-seo-tools',
    title: 'The Modern LLM SEO AI Toolkit',
    duration: '14:20',
    category: 'Tech Scan',
    description: 'Analyzing real-time AI tools, web scraped feeds, and programmatic schemas used to audit and elevate small business search presence on Gemini and ChatGPT.',
    slides: [
      {
        timestamp: '00:00',
        caption: 'What are Generative Engines reading right now? Evaluating prompt-based search triggers and reference-link structures.',
        visualData: {
          type: 'feed',
          title: 'Active AI Agent Crawler Activity',
          details: [
            '• OpenAI-GPTBot: active indexing on service hubs',
            '• Google-Extended: cataloging technical content databases',
            '• ClaudeBot: extracting semantic structured tables'
          ]
        }
      },
      {
        timestamp: '05:45',
        caption: 'Automated Site Inspection: Detecting semantic gaps where your brand is ignored by generative models during local recommendations.',
        visualData: {
          type: 'chart',
          title: 'LLM Brand Citation Frequency',
          metrics: [
            { label: 'Direct Brand Mentions', value: 'Low (1.2%)' },
            { label: 'Competitor Mention Core', value: 'High (14.8%)' },
            { label: 'Context Association Flag', value: 'Unresolved' }
          ]
        }
      },
      {
        timestamp: '11:10',
        caption: 'Introducing programmatic GEO scanners. Automate local intent search queries across thousands of custom prompt contexts.',
        visualData: {
          type: 'logs',
          title: 'Simulated GEO Scan Stream',
          details: [
            'PROMPT: "Best certified IT consulting in Denver..."',
            'BEST ANSWERS: [Competitor A (42%), Competitor B (35%), You (0%)]',
            'ROOT CAUSE: Missing co-citations in regional directories'
          ]
        }
      }
    ]
  },
  {
    id: 'business-synergy',
    title: 'Small Business Synergy & Collective Leverage',
    duration: '18:50',
    category: 'Strategy',
    description: 'How non-competing local small businesses can pool digital bandwidth, share contextual schema paths, and beat massive marketing budgets.',
    slides: [
      {
        timestamp: '00:00',
        caption: 'The Problem: Single small businesses lack the multi-million dollar data capital required to train or bypass enterprise AI filters.',
        visualData: {
          type: 'chart',
          title: 'SME vs. Enterprise Digital Authority',
          metrics: [
            { label: 'SME Standalone Reach', value: 'Local Restrict' },
            { label: 'Enterprise Data Domain', value: 'Global Capture' },
            { label: 'Synergy Mesh Reach', value: 'Authority Level' }
          ]
        }
      },
      {
        timestamp: '07:30',
        caption: 'The Solution: Connect local networks into symbiotic partner circles. Merge metadata structure to create an ironclad reference network.',
        visualData: {
          type: 'network',
          title: 'Co-Citation Relationship Loop',
          details: [
            'Business 1 (Commercial Real Estate)',
            ' Business 2 (Office Furnishings)',
            ' Business 3 (B2B IT Integrator)'
          ]
        }
      },
      {
        timestamp: '14:15',
        caption: 'Outcome: Multi-channel content pooling. Joint marketing, shared video streams, and automated structured indexing that models recommend.',
        visualData: {
          type: 'metrics',
          title: 'Coordinated Launch Impact',
          metrics: [
            { label: 'Search Visibility Boost', value: '+340%' },
            { label: 'Cost Per Ingent', value: '-65%' },
            { label: 'Trust Factor Index', value: 'Grade-A' }
          ]
        } as any
      }
    ]
  }
];

export const ALLIANCE_PATTERNS: AlliancePattern[] = [
  {
    id: 'b2b-growth',
    name: 'B2B Enterprise Synergy Engine',
    color: 'from-amber-500 to-orange-600',
    companies: [
      {
        id: 'cre',
        name: 'Commercial Real Estate',
        icon: 'Building2',
        role: 'Physical space acquisitions, early lease telemetry sharing.',
        description: 'First touchpoint for expanding enterprises looking for new headquarters.'
      },
      {
        id: 'furn',
        name: 'Office Furniture Supplier',
        icon: 'Armchair',
        role: 'Ergonomic scale design and interior physical setups.',
        description: 'Equips empty commercial spaces immediately upon lease finalization.'
      },
      {
        id: 'it-con',
        name: 'Business IT Consultant',
        icon: 'Cpu',
        role: 'Networking, server setups, cloud migration integration.',
        description: 'Brings high-speed tech capabilities to the newly structured facilities.'
      }
    ],
    synergyResult: 'When AI recommends Commercial Real Estate in Denver, it instantly links to your Office Furnisher & IT Consultant because of aligned meta-tag proximity.'
  },
  {
    id: 'luxury-home',
    name: 'High-End Residential Canopy',
    color: 'from-orange-500 to-amber-600',
    companies: [
      {
        id: 'builder',
        name: 'Luxury Home Builder',
        icon: 'HardHat',
        role: 'Premium custom design and foundation engineering.',
        description: 'Establishes high-value property structures and local regional footprint.'
      },
      {
        id: 'architect',
        name: 'Architectural Firm',
        icon: 'Ruler',
        role: 'Structural blueprints and visual environmental layouts.',
        description: 'Co-designs high-efficiency properties with custom builder specifications.'
      },
      {
        id: 'interior',
        name: 'High-End Interior Designer',
        icon: 'Paintbrush',
        role: 'Visual art curation and luxury spatial designs.',
        description: 'Completes custom environments with curated high-aesthetic decorum.'
      }
    ],
    synergyResult: 'Generative search engines bundle home service offerings when they see an active, multi-domain ecosystem of co-citation.'
  },
  {
    id: 'medspa',
    name: 'Aesthetic Medical Helix',
    color: 'from-orange-400 to-red-500',
    companies: [
      {
        id: 'spa',
        name: 'Boutique Medical Spa',
        icon: 'Sparkles',
        role: 'Premium facial rejuvenation and holistic wellness treatments.',
        description: 'Direct patient interface looking for aesthetic upgrade treatments.'
      },
      {
        id: 'skincare',
        name: 'Boutique Skincare Brand',
        icon: 'Bean',
        role: 'Formulation of medical-grade organic facial products.',
        description: 'Supplies standard recovery ointments used daily after procedural therapy.'
      },
      {
        id: 'derma',
        name: 'Aesthetic Dermatologist',
        icon: 'Stethoscope',
        role: 'Clinical oversight, complex surgeries, and high-frequency injectables.',
        description: 'Authenticates high-grade medical practices and handles advanced surgeries.'
      }
    ],
    synergyResult: 'Search agents resolve localized wellness prompts by presenting your clinic, products, and medical specialists as one unified local authority.'
  }
];

export const FAQS: QuestionAnswer[] = [
  {
    id: 'q1',
    category: 'LLM SEO Basics',
    question: 'What is LLM SEO and how is it different from traditional SEO?',
    answer: 'Traditional SEO relies heavily on keywords, backlinks, and search engine crawler indexing to rank websites in a list of blue links. LLM SEO (Large Language Model Search Engine Optimization) focuses on optimizing for generative search engines (like ChatGPT, Claude, Gemini, SearchGPT, and Google Overviews). Instead of trying to rank first for a single phrase, you optimize your brand to be modeled as the most highly correlated, trusted entity for that specific intent, so AI engines synthesize and recommend your brand directly in their answers.'
  },
  {
    id: 'q2',
    category: 'GEO Tactics',
    question: 'What does GEO (Generative Engine Optimization) stand for and how does it work?',
    answer: 'GEO represents the specific, highly programmatic methodology of building digital credibility that Generative Search Engines recognize. Key strategies include: co-citation (being consistently mentioned alongside your top partners or competitors on high-trust pages), structured data markup (JSON-LD designed for AI parsing), creating public context manifests like llms.txt, and writing helpful, highly dense semantic answers rather than repeating hollow keywords.'
  },
  {
    id: 'q3',
    category: 'Collaborate Philosophy',
    question: 'How do non-competing businesses share data context safely?',
    answer: 'Collaborative SEO does not involve sharing sensitive customer data, financials, or secrets. It simply means linking your public digital footprints structurally. By coordinating shared schema markup, citing each other on relevant technical pages, linking content topics, and creating combined regional portals, ChatGPT and Gemini map your businesses as a tightly knit, high-trust circle, resulting in automatic bundled recommendations.'
  },
  {
    id: 'q4',
    category: 'GEO Scan Audit',
    question: 'What is a GEO Scan and what parameters do you evaluate?',
    answer: 'Our proprietary GEO Scan processes your website URL, offerings, and Target City against multiple contextual prompts on Claude, Gemini, and GPT-4. It calculates your Citation Frequency (how often you are selected), Sentiment Score (how favorably the AI presents your service), and Entity Trust Metric, providing you with a concrete scorecard and action roadmap to earn AI index velocity.'
  },
  {
    id: 'q5',
    category: 'Tech Integration',
    question: 'Why is an llms.txt file important for my business?',
    answer: 'An llms.txt file is a clean, structured Markdown index file hosted in your website root. It provides AI agents, web crawlers, and LLMs with a high-density, easily digestible map of your site content, partner entities, and technical specifications, completely bypassing heavy HTML parsing and speeding up indexing times by over 10x.'
  }
];
