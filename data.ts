import { Product, JournalArticle } from './types';
// @ts-ignore
import glowingRingHalo from './assets/images/glowing_ring_halo_1781594210968.jpg';
// @ts-ignore
import regeneratedImage1781665203199 from './assets/images/regenerated_image_1781665203199.jpg';
// @ts-ignore
import regeneratedImage1781688336158 from './assets/images/regenerated_image_1781688336158.jpg';
// @ts-ignore
import regeneratedImage1781689061211 from './assets/images/regenerated_image_1781689061211.jpg';
// @ts-ignore
import regeneratedImage1781689590135 from './assets/images/regenerated_image_1781689590135.jpg';
// @ts-ignore
import regeneratedImage1781689883621 from './assets/images/regenerated_image_1781689883621.png';
// @ts-ignore
import regeneratedImage1781703062429 from './assets/images/regenerated_image_1781703062429.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Calculated Ambivalence Hoodie',
    priceINR: 8400,
    priceUSD: 110,
    priceEUR: 100,
    category: 'TRUTH COLLECTION',
    description: 'Heavyweight loopback cotton fleece hoodie. Features a structural drop-shoulder silhouette, raw-edge contrast panels, and subtle risk equations printed vertically along the spine.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    details: [
      '100% Organic Cotton Loopback Fleece',
      '450 GSM heavyweight knit',
      'Tonal coverstitch construction',
      'Designed in India / Made in Portugal',
      'Dry clean only'
    ]
  },
  {
    id: 'prod-02',
    name: 'Inevitable Outlier Tee',
    priceINR: 4200,
    priceUSD: 55,
    priceEUR: 50,
    category: 'TRUTH COLLECTION',
    description: 'Mediumweight combed cotton jersey tee. Oversized boxy drape with double-needle stitch detailing and binary coordinates embroidered at the collar.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    details: [
      '100% Suprima Long-Staple Cotton',
      '260 GSM single jersey',
      'Ribbed bound neckline with nylon reinforcement',
      'Signature distressed shoulder seam'
    ]
  },
  {
    id: 'prod-03',
    name: 'Standard Deviation Cap',
    priceINR: 2500,
    priceUSD: 33,
    priceEUR: 30,
    category: 'TRUTH COLLECTION',
    description: 'Unstructured six-panel crown built from water-repellent Japanese memory nylon. Laser-perforated side breathers with sliding steel-buckle closure.',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595642527925-4d41cb0016a2?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['ONE SIZE'],
    details: [
      '100% Japanese Ripstop Tech Nylon',
      'Waterproof seam-sealed lining',
      'Laser-cut ventilation ports',
      'Brushed stainless steel rear slider'
    ]
  },
  {
    id: 'prod-04',
    name: 'Asymmetric Risk Cargo Pant',
    priceINR: 12000,
    priceUSD: 160,
    priceEUR: 145,
    category: 'TRUTH COLLECTION',
    description: 'Technical high-density cotton-synthetic canvas pants. Sculpted knees, adjustable hem-cinches, and magnetic bellows pockets for rapid access.',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['S', 'M', 'L'],
    details: [
      '70% Cotton / 30% Cordura Nylon Blend',
      'Teflon hydrophobic stain-resistant coating',
      'YKK AquaGuard locking zippers',
      'Gusseted inner stride for boundless movement'
    ]
  },
  {
    id: 'prod-05',
    name: 'Deterministic Chaos Tote',
    priceINR: 3800,
    priceUSD: 50,
    priceEUR: 45,
    category: 'ACCESSORIES',
    description: 'Heavy duty waterproof ballistic vinyl-laminated tote bag. Generous main compartment with modular internal organizing matrix.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['ONE SIZE'],
    details: [
      '1680D Ballistic Tech Vinyl Canvas',
      'Nylon seatbelt-weave handles',
      'Dual exterior fast-reach sleeves',
      '18L secure internal volume capacity'
    ]
  },
  {
    id: 'prod-06',
    name: 'Optimal Inaction Sunglasses',
    priceINR: 9500,
    priceUSD: 125,
    priceEUR: 115,
    category: 'ACCESSORIES',
    description: 'Milled bio-acetate frames featuring bold geometric proportions. Hypoallergenic premium metal hinge mechanics and protective polarizing lenses.',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['ONE SIZE'],
    details: [
      'Premium Custom Block Cellulose Acetate',
      '100% UVA/UVB Eye Protection',
      'German-engineered 5-barrel barrel pins',
      'Deep polarized grey gradient tint filter'
    ]
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'jou-01',
    title: 'Content Clipping',
    category: 'CLIPPING & EDITING',
    date: 'SERVICE 01',
    readTime: 'VIRAL',
    summary: 'One piece of content can become dozens of opportunities.',
    content: `I help creators, businesses, and personal brands maximize their content reach by transforming long-form videos into attention-grabbing short clips designed for today's fastest-growing platforms.

### SERVICES

• Short-Form Video Editing
• Podcast Clipping
• Viral Clip Selection
• Captions & Subtitles
• Social Media Content Repurposing
• Hook Optimization
• Format Optimization for Reels, TikTok & Shorts
• Content Packaging & Delivery

### WHY WORK WITH ME?

• Fast Turnaround
• Platform-Optimized Editing
• Attention-Grabbing Hooks
• Clean Captions & Professional Finishing
• Content Designed to Increase Reach & Engagement

### GET IN TOUCH

Need clips that capture attention and drive results?

Let's turn your long-form content into a consistent stream of high performing short videos.`,
    image: regeneratedImage1781703062429,
    images: [
      regeneratedImage1781703062429,
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'jou-02',
    title: 'Website Development',
    category: 'DESIGN & DEVELOPMENT',
    date: 'SERVICE 02',
    readTime: 'GROWTH',
    summary: 'From concept to deployment, I build modern, high-performance websites that help businesses establish a professional online presence, build credibility, and generate more leads.',
    content: `### SERVICES

• Landing Pages
• Business Websites
• Portfolio Websites
• Custom UI/UX Design
• Domain & Hosting Setup
• Responsive Development
• Website Optimization
• Full Deployment & Launch

### WHY WORK WITH ME?

• Modern & Professional Design
• Mobile-First Experience
• Fast Loading Performance
• Clean User Experience
• Built for Growth & Conversions
• End-to-End Project Management

### GET IN TOUCH

Looking for a website that represents your brand and drives results?

Let's build something exceptional together.`,
    image: regeneratedImage1781689590135,
    images: [
      regeneratedImage1781689590135,
      'https://images.unsplash.com/photo-1547658719-da2b8116c1d0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'jou-03',
    title: 'Agentic Ai & Automation',
    category: 'AI & AUTOMATION',
    date: 'SERVICE 03',
    readTime: 'AUTOMATION',
    summary: 'Transform Manual Work Into Intelligent Systems. I help businesses streamline operations with AI-powered workflows that automate communication, lead management, reporting, notifications, and repetitive tasks—allowing teams to focus on growth instead of administration.',
    content: `### SOLUTIONS

• AI Calling Systems
• Email Automation
• WhatsApp Automation
• Lead Capture & Follow-Up Systems
• Daily Reports & News Briefings
• Customer Support Automation
• Business Workflow Automation
• Custom AI Agents

### WHY WORK WITH ME?

• Reduced Manual Work
• Faster Response Times
• Improved Lead Conversion
• Scalable Automated Processes
• Custom Solutions Tailored To Your Business
• End-to-End Setup & Deployment

### GET IN TOUCH

Looking to automate repetitive tasks and increase efficiency?

Let's build intelligent systems that work for your business 24/7.`,
    image: regeneratedImage1781689061211,
    images: [
      regeneratedImage1781689061211,
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'jou-04',
    title: 'Trading & Networking',
    category: 'GLOBAL MARKETS • CRYPTO • FOREX • COMMODITIES',
    date: 'SERVICE 04',
    readTime: 'TRADING',
    summary: 'Active in global financial markets, with experience across cryptocurrencies, forex, commodities, and funded trading programs. Focused on market analysis, risk management, and connecting with a network of traders, investors, and market participants worldwide.',
    content: `### FOCUS AREAS

• Market Research
• Trade Analysis
• Risk Management
• Funded Trading Programs
• Trader Networking
• Market Discussions

### GET IN TOUCH

Interested in trading, markets, or connecting with like-minded traders?

Let's connect.`,
    image: regeneratedImage1781688336158,
    images: [
      regeneratedImage1781688336158,
      'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1642790106117-e829e14a795f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'jou-05',
    title: 'Sarika Nursery',
    category: 'LANDSCAPING & GARDEN MANAGEMENT',
    date: 'SERVICE 05',
    readTime: 'NATURE',
    summary: 'Professional Landscaping & Garden Management. Based in Sinnar, Nashik, we provide landscaping, garden development, and maintenance services for residential, commercial, and industrial properties.',
    content: `### SERVICES

• Garden Maintenance
• Landscape Development
• Corporate Garden Projects
• Plant Supply
• Site Beautification
• Long-Term Maintenance Contracts

### WHY CHOOSE US?

• Professional Service
• Experienced Team
• Sustainable Solutions
• Reliable Maintenance
• Quality Plant Selection
• End-to-End Project Execution

### GET IN TOUCH

Looking for landscaping or garden maintenance services?

Let's create and maintain beautiful outdoor spaces.`,
    image: regeneratedImage1781665203199,
    images: [
      regeneratedImage1781665203199,
      'https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=800&auto=format&fit=crop', // Peperomia/Desk plant in terracotta
      'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=800&auto=format&fit=crop', // Snake plant in black cylinder
      'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop', // Echeveria in beige pot
      'https://images.unsplash.com/photo-1506543731388-9757b3068945?q=80&w=800&auto=format&fit=crop', // Snake plant in concrete pot
      'https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=800&auto=format&fit=crop', // Fiddle leaf fig in pot
      'https://images.unsplash.com/photo-1509316712076-2ea891c68e37?q=80&w=800&auto=format&fit=crop'  // Fern in clay pot
    ]
  }
];
