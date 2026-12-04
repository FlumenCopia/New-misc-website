import { getServices, getServiceBySlug, getSubServices, resolveMediaUrl } from './api';

export const fallbackServicesCatalog = [
  {
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    route: '/services/digital-marketing',
    iconImage: '/assets/images/services/service-card-02.webp',
    badge: 'DIGITAL GROWTH',
    taglineLines: ['Strategy-Led.', 'People-Focused.', 'Results-Driven.'],
    shortDescription:
      'Digital marketing works best when it feels natural, not forced. At MiscArchive in Thiruvananthapuram (Trivandrum), Kerala, we help businesses grow their search visibility and capture qualified leads.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Strategy-Led. People-Focused. Results-Driven.</h3>
        <p>Digital marketing works best when it feels natural, not forced. At MiscArchive, we help businesses in Thiruvananthapuram (Trivandrum), Kerala, and beyond build sustainable SEO, AEO, and social visibility that converts visitors into loyal brand advocates.</p>
        
        <h4>Our Strategic Approach</h4>
        <ul>
          <li><strong>Audience Understanding:</strong> We dive deep into buyer persona behavior, search intent, and engagement patterns.</li>
          <li><strong>Data-Backed Optimization:</strong> Ongoing A/B testing, multivariate analysis, and conversion rate optimization (CRO).</li>
          <li><strong>Channel Synergy:</strong> Unifying SEO, social, email, and paid channels into one cohesive customer acquisition funnel.</li>
        </ul>

        <h4>Key Capabilities</h4>
        <p>Whether you require targeted local reach or national scale, our integrated campaigns combine high-converting ad copy, precision targeting, and transparent performance dashboards.</p>
      </div>
    `,
    features: [
      'Search Engine Optimization (SEO)',
      'Social Media Marketing (SMM)',
      'Performance Advertising (PPC / SEM)',
      'Story-Driven Content Creation',
      'Targeted Email Marketing Automations',
      'Actionable Web Analytics & Attribution',
    ],
    subServices: [
      {
        title: 'Search Engine Optimization (SEO)',
        slug: 'seo',
        route: '/services/digital-marketing/seo',
        shortDescription: 'Rank higher on Google searches and attract high-intent organic visitors.',
      },
      {
        title: 'Social Media Marketing (SMM)',
        slug: 'smm',
        route: '/services/digital-marketing/smm',
        shortDescription: 'Build engaged communities across Instagram, LinkedIn, and Facebook.',
      },
      {
        title: 'Search Engine Marketing (SEM)',
        slug: 'sem',
        route: '/services/digital-marketing/sem',
        shortDescription: 'High ROI Google Ads and PPC campaigns optimized for real conversions.',
      },
      {
        title: 'E-mail Marketing',
        slug: 'email',
        route: '/services/digital-marketing/email',
        shortDescription: 'Automated drip sequences and newsletters that nurture leads into buyers.',
      },
    ],
    approach: {
      badge: 'OUR APPROACH',
      titleHighlight: 'Approach',
      taglineLines: ['Strategy-Led. People-Focused.', 'Results-Driven.'],
      subtitle:
        'Digital marketing works best when it feels natural, not forced. At MiscArchive, we help businesses in Thiruvananthapuram (Trivandrum), Kerala, and beyond grow their online presence.',
      steps: [
        {
          step: '01',
          title: 'Audience Understanding',
          description: "We dive deep into understanding your audience's behavior and intent.",
        },
        {
          step: '02',
          title: 'Location Strategy',
          description: 'Strategies tailored for your Thiruvananthapuram, Kerala, and global market.',
        },
        {
          step: '03',
          title: 'Goal Alignment',
          description: 'Every campaign supports clear business objectives.',
        },
      ],
    },
    whyPartner: {
      title: 'Why Partner With Us',
      points: [
        'Thiruvananthapuram-based core marketing, SEO, and creative team.',
        'Transparent communication and sprint-based reporting.',
        'Dedicated account managers and post-launch support.',
      ],
    },
    uniqueRequirement: {
      badge: "LET'S TALK",
      title: 'Have a unique\nrequirement?',
      subtitle: 'Our consultants will review your goals and create a custom implementation blueprint.',
      btnText: 'Speak With an Expert',
      btnRoute: '/contact',
    },
    offerings: [
      {
        step: '01',
        title: 'SEO Optimization',
        description: 'Improve your organic search visibility.',
        route: '/services/digital-marketing/seo',
      },
      {
        step: '02',
        title: 'Social Media',
        description: 'Engage and grow communities.',
        route: '/services/digital-marketing/smm',
      },
      {
        step: '03',
        title: 'Performance Campaigns',
        description: 'ROI-focused paid advertising.',
        route: '/services/digital-marketing/sem',
      },
      {
        step: '04',
        title: 'Content Creation',
        description: 'Story-driven brand content.',
        route: '/services/digital-marketing',
      },
      {
        step: '05',
        title: 'Email Marketing',
        description: 'Lead nurturing campaigns.',
        route: '/services/digital-marketing/email',
      },
      {
        step: '06',
        title: 'Analytics & Reporting',
        description: 'Actionable insights.',
        route: '/services/digital-marketing',
      },
    ],
    ctaTarget: 'Digital Presence?',
    ctaSubtitle: "Let's discuss how we can help your business grow.",
    specializedPillars: {
      eyebrow: 'SPECIALIZED PILLARS',
      title: 'Explore Focused',
      titleHighlight: 'Specializations',
      subtitle:
        'From strategy to execution, our specialized digital marketing services help businesses grow with precision, creativity, and measurable results.',
      pillars: [
        {
          step: '01',
          title: 'E-mail Marketing',
          description:
            'Transform Connections into Conversions with Email Marketing. In the fast-paced digital era, email marketing remains one of the most personal and cost-effective ways to reach your audience.',
          route: '/services/digital-marketing/email',
          linkText: 'Explore Service',
        },
        {
          step: '02',
          title: 'Search Engine Marketing (SEM)',
          description:
            'Boost Visibility, Drive Traffic, and Achieve Measurable Results with Precision-Powered SEM Strategies. Dominate search engine results pages with strategic paid advertising.',
          route: '/services/digital-marketing/sem',
          linkText: 'Explore Service',
        },
        {
          step: '03',
          title: 'Search Engine Optimization (SEO)',
          description:
            'Increase organic rankings, high-intent traffic, and lasting authority across search engines. Build sustainable search presence through technical optimization and content strategy.',
          route: '/services/digital-marketing/seo',
          linkText: 'Explore Service',
        },
        {
          step: '04',
          title: 'Social Media Marketing (SMM)',
          description:
            'Unlock the power of social media to grow your brand and engage with your audience like never before. Strategic campaigns across Facebook, Instagram, LinkedIn, and more.',
          route: '/services/digital-marketing/smm',
          linkText: 'Explore Service',
        },
      ],
    },
    order: 1,
    isActive: true,
  },
  {
    title: 'Web & Mobile App Development',
    slug: 'web-development',
    route: '/services/web-development',
    iconImage: '/assets/images/services/service-card-03.webp',
    badge: 'WEB & MOBILE ENGINEERING',
    taglineLines: ['Websites & Mobile Apps', 'Engineered to Perform.', 'Built to Scale.'],
    shortDescription:
      'MiscArchive builds ultra-fast websites, custom web platforms, and native/cross-platform Android & iOS mobile apps for startups and enterprises across Thiruvananthapuram (Trivandrum), Kerala, and India.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Web &amp; Mobile App Development Built for Growth</h3>
        <p>Your website and mobile application are the core digital storefronts of your business. Serving businesses across Technopark, Kazhakootam, Kowdiar, Neyyattinkara, wider Thiruvananthapuram, Kerala, and India, we engineer digital products that look distinctive, load in milliseconds, and convert visitors seamlessly across desktop, Android, and iOS.</p>
        
        <h4>Full-Stack Web &amp; Mobile Engineering</h4>
        <ul>
          <li><strong>Next.js &amp; React Web Architecture:</strong> High-speed, SEO-first websites and enterprise portals engineered for sub-second Core Web Vitals.</li>
          <li><strong>Android &amp; iOS Mobile App Development:</strong> Scalable cross-platform (React Native, Flutter) and native mobile apps designed for smooth everyday use.</li>
          <li><strong>SEO, AEO &amp; Accessibility Built-In:</strong> Semantic HTML5, valid JSON-LD structured data, and WCAG 2.2 AA accessible interfaces.</li>
        </ul>

        <h4>Scalable Solutions for Kerala &amp; India</h4>
        <p>From custom e-commerce stores and SaaS dashboards to customer-facing booking and loyalty mobile applications, our Thiruvananthapuram engineering team ships reliable, maintainable code built to scale.</p>
      </div>
    `,
    features: [
      'Custom Next.js Websites & Corporate Portals',
      'Android & iOS Mobile App Development (React Native / Flutter)',
      'SEO-Ready Semantic Architecture & Speed Optimization',
      'Sub-Second Core Web Vitals & Mobile-First UX/UI',
      'Conversion-Optimized E-Commerce & Payment Integrations',
      'Headless CMS, Cloud APIs & Maintenance Support',
    ],
    approach: {
      badge: 'OUR APPROACH',
      titleHighlight: 'Approach',
      subtitle:
        'We follow an engineering-driven, user-first process to architect and launch high-performance web applications and mobile apps across Thiruvananthapuram, Kerala, and India.',
      steps: [
        {
          step: '01',
          title: 'UX Architecture & Planning',
          description: 'Blueprint intuitive web & mobile app user journeys, wireframes, and scalable system structures.',
        },
        {
          step: '02',
          title: 'Web & Mobile App Engineering',
          description: 'Build ultra-fast, clean code using Next.js, React, React Native, Flutter, and cloud APIs.',
        },
        {
          step: '03',
          title: 'Speed, SEO & App Store Launch',
          description: 'Rigorous QA testing, Core Web Vitals tuning, App Store/Play Store readiness, and ongoing support.',
        },
      ],
    },
    uniqueRequirement: {
      title: 'Planning a website or mobile app?',
      subtitle: 'Our Thiruvananthapuram web and mobile engineering team is ready to architect a custom solution for your business.',
      btnText: 'Talk to Our Team',
      btnRoute: '/contact',
    },
    offerings: [
      {
        step: '01',
        title: 'Custom Web Applications',
        description: 'Scalable Next.js and React websites built for speed and SEO.',
      },
      {
        step: '02',
        title: 'Mobile App Development',
        description: 'Android & iOS apps built with React Native, Flutter, and modern APIs.',
      },
      {
        step: '03',
        title: 'E-commerce Portals',
        description: 'High-conversion online stores and mobile shopping experiences.',
      },
      {
        step: '04',
        title: 'UI/UX Design & Prototyping',
        description: 'Mobile-first interfaces crafted for engagement and retention.',
      },
      {
        step: '05',
        title: 'Headless CMS & APIs',
        description: 'Unified backend content and data APIs for web and mobile apps.',
      },
      {
        step: '06',
        title: 'Cloud & Maintenance',
        description: 'Proactive security updates, performance tuning, and uptime monitoring.',
      },
    ],
    order: 2,
    isActive: true,
  },
  {
    title: 'Graphic Designing',
    slug: 'graphic-designing',
    route: '/services/graphic-designing',
    iconImage: '/assets/images/services/service-card-04.webp',
    badge: 'VISUAL IDENTITY',
    taglineLines: ['Visuals That Speak', 'Without Explaining.', 'Creative & Distinctive.'],
    shortDescription:
      'Visuals that speak without explaining. Good design does not just look attractive, it communicates. We craft distinctive brand assets and marketing visuals that improve business visibility.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Visuals That Speak Without Explaining</h3>
        <p>Good design does not just look attractive—it communicates value in an instant. Our graphic design services help brands build an unmistakable visual identity that feels consistent, premium, and memorable.</p>
        
        <h4>Purposeful Design Philosophy</h4>
        <ul>
          <li><strong>Brand Consistency:</strong> Cohesive color theory, typography systems, and graphic motifs across all channels.</li>
          <li><strong>Scroll-Stopping Creatives:</strong> Eye-catching social and digital campaign graphics designed for modern feed habits.</li>
          <li><strong>Print & Packaging Excellence:</strong> Production-ready print layouts, brochures, catalogs, and product packaging.</li>
        </ul>

        <h4>Creative Offerings</h4>
        <p>We combine strategic art direction with creative execution to ensure your brand stands out in crowded marketplaces.</p>
      </div>
    `,
    features: [
      'Brand Identity Systems & Visual Guidelines',
      'Scroll-Stopping Social Media Creatives & Ads',
      'High-Impact Website Graphics & Custom Vectors',
      'Marketing Collateral, Brochures & Print Media',
      'Packaging Design & Physical Brand Touchpoints',
      'Motion Graphics & Presentation Deck Design',
    ],
    approach: {
      badge: 'OUR APPROACH',
      titleHighlight: 'Approach',
      subtitle:
        'We combine strategic art direction with purposeful visual design to create assets that resonate deeply with your target audience.',
      steps: [
        {
          step: '01',
          title: 'Creative Brief & Discovery',
          description: 'Understanding your visual ethos, market position, and target demographic tastes.',
        },
        {
          step: '02',
          title: 'Design Exploration',
          description: 'Developing multiple distinct concept directions with bespoke typography and palettes.',
        },
        {
          step: '03',
          title: 'Production & Brand Kit',
          description: 'Delivering versatile, pixel-perfect digital and print-ready vector files.',
        },
      ],
    },
    order: 3,
    isActive: true,
  },
  {
    title: 'Branding',
    slug: 'branding',
    route: '/services/branding',
    iconImage: '/assets/images/services/service-card-05.webp',
    badge: 'STRATEGY & IDENTITY',
    taglineLines: ['Shape Your Identity.', 'Elevate Your Impact.', 'Built For Trust.'],
    shortDescription:
      'Shape your identity and elevate your market impact. We define compelling brand narratives, distinctive logo marks, and cohesive design languages that earn customer trust.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Shape Your Brand Identity and Elevate Your Impact</h3>
        <p>Branding is far more than a logo—it is the emotional resonance and expectation people hold about your business. MiscArchive creates timeless brand strategies that connect deeply with your audience.</p>
        
        <h4>What We Define</h4>
        <ul>
          <li><strong>Brand Positioning & Persona:</strong> Finding your distinct market wedge and authentic voice.</li>
          <li><strong>Comprehensive Identity Systems:</strong> Logo marks, iconography, color palettes, and typography.</li>
          <li><strong>Brand Guidelines Manual:</strong> Detailed usage rules ensuring complete cross-team consistency.</li>
        </ul>
      </div>
    `,
    features: [
      'Strategic Brand Positioning & Market Research',
      'Logo Mark & Typography Design',
      'Tone of Voice & Messaging Frameworks',
      'Comprehensive Brand Guidelines Book',
      'Collateral & Brand Touchpoint Alignment',
      'Rebranding & Brand Modernization',
    ],
    order: 4,
    isActive: true,
  },
  {
    title: 'Search Engine Optimisation (SEO)',
    slug: 'seo',
    route: '/services/digital-marketing/seo',
    iconImage: '/assets/images/services/service-card-06.webp',
    badge: 'ORGANIC VISIBILITY',
    taglineLines: ['Higher Rankings.', 'Targeted Traffic.', 'Measurable ROI.'],
    shortDescription:
      'SEO improves visibility, drives qualified inbound traffic, and converts searches into loyal customers. We optimize your ranking using ethical, data-backed strategies.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Data-Driven Organic Search Domination</h3>
        <p>When potential buyers look for solutions online, being on page one makes all the difference. Our comprehensive SEO solutions combine technical site health with high-value content strategy.</p>
        
        <h4>Four Pillars of Our SEO</h4>
        <ul>
          <li><strong>Technical Audits:</strong> Crawlability, indexing, site speed, and structured data implementation.</li>
          <li><strong>Intent-Based Keyword Targeting:</strong> Aligning content with commercial and informational search intent.</li>
          <li><strong>Authoritative Backlinks:</strong> Earning authentic editorial links that build domain authority.</li>
          <li><strong>Local SEO:</strong> Google Business Profile optimization for regional dominance in Kerala and beyond.</li>
        </ul>
      </div>
    `,
    features: [
      'Comprehensive Technical SEO Audits',
      'Keyword Research & Competitor Gap Analysis',
      'On-Page Optimization & Meta Architecture',
      'High-Authority Link Building & Outreach',
      'Local Map Pack & Google Business Optimization',
      'Monthly Ranking & Organic Revenue Reporting',
    ],
    order: 5,
    isActive: true,
  },
  {
    title: 'Misc Audible',
    slug: 'miscaudibles',
    route: '/services/miscaudibles',
    iconImage: '/assets/images/services/service-card-07.webp',
    badge: 'SOUND & VOICE',
    shortDescription:
      'Sound that carries emotion. Misc Audible is our dedicated production house for podcasts, audiobooks, sound design, and sonic branding crafted by expert sound engineers.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Sound That Carries Emotion</h3>
        <p>Audio has the power to connect instantly with listeners. Misc Audible offers end-to-end audio production from recording to post-production and distribution.</p>
        
        <h4>Audio Capabilities</h4>
        <ul>
          <li><strong>Podcast Production:</strong> Multi-track recording, editing, mixing, sound design, and show hosting.</li>
          <li><strong>Audiobook Narration:</strong> Professional voice talent casting, ACX-standard mastering, and proofing.</li>
          <li><strong>Sonic Branding:</strong> Custom audio logos, jingles, and brand soundscapes.</li>
        </ul>
      </div>
    `,
    features: [
      'Full-Cycle Podcast Production & Editing',
      'Audiobook Narration & ACX Mastering',
      'Sonic Branding & Audio Identity Logos',
      'Commercial Voiceover Recording & Casting',
      'Sound Design, Foley & Mixing for Film/Ads',
      'Multi-Language Translation & Dubbing',
    ],
    order: 6,
    isActive: true,
  },
  {
    title: 'RPA / AI Solutions',
    slug: 'rpa-ai',
    route: '/services/rpa-ai',
    iconImage: '/assets/images/services/service-card-08.webp',
    badge: 'AUTOMATION & INTELLIGENCE',
    shortDescription:
      'Automate repetitive tasks and harness intelligent machine learning. Our RPA and AI solutions streamline business processes, eliminate human error, and accelerate productivity.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Intelligent Automation for the Modern Enterprise</h3>
        <p>Robotic Process Automation (RPA) combined with modern Artificial Intelligence (AI) allows your team to focus on high-value creative and strategic tasks while software bots handle the mundane.</p>
        
        <h4>Transformation Areas</h4>
        <ul>
          <li><strong>Workflow Automation:</strong> Automating data entry, invoice processing, and CRM sync.</li>
          <li><strong>Conversational AI:</strong> Custom enterprise chatbots and customer support assistants.</li>
          <li><strong>Predictive Analytics:</strong> Forecasting trends and customer behavior using ML models.</li>
        </ul>
      </div>
    `,
    features: [
      'Repetitive Task & Workflow Automation',
      'Custom AI Chatbots & Customer Service Agents',
      'Document Parsing & OCR Data Extraction',
      'Predictive Business Intelligence & ML Models',
      'System Integration Across ERP & CRM',
      'Employee Training & Change Management',
    ],
    order: 7,
    isActive: true,
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    route: '/services/mobile-app-development',
    iconImage: '/assets/images/services/service-card-03.webp',
    badge: 'NATIVE & CROSS-PLATFORM',
    shortDescription:
      'Turn your app vision into an intuitive digital experience. We engineer high-performance native and cross-platform mobile apps for iOS and Android with delightful user interactions.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>High-Performance Mobile Apps Built to Delight</h3>
        <p>From initial wireframing to App Store deployment and post-launch maintenance, we build scalable mobile apps using Flutter, React Native, and native iOS/Android toolchains.</p>
        
        <h4>Core Strengths</h4>
        <ul>
          <li><strong>Cross-Platform Efficiency:</strong> Single codebase apps with native performance and smooth 60fps animations.</li>
          <li><strong>Offline-First Resilience:</strong> Intelligent caching and local data persistence.</li>
          <li><strong>Secure Cloud Backends:</strong> Real-time syncing, push notifications, and payment gateways.</li>
        </ul>
      </div>
    `,
    features: [
      'iOS & Android Native Development',
      'Cross-Platform Flutter & React Native Apps',
      'User Journey Mapping & Mobile UI/UX Design',
      'Cloud Backend & Real-Time API Architecture',
      'Push Notifications, In-App Purchases & Analytics',
      'App Store Optimization (ASO) & Release Management',
    ],
    order: 8,
    isActive: true,
  },
  {
    title: 'Recruiting & Talent Acquisition',
    slug: 'recruiting',
    route: '/services/recruiting',
    iconImage: '/assets/images/services/service-card-09.webp',
    badge: 'HUMAN CAPITAL',
    shortDescription:
      'We connect ambitious companies with exceptional talent across digital marketing, software development, creative design, and executive leadership.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Connecting Visionary Teams with Top-Tier Talent</h3>
        <p>Building a great organization starts with having the right people. Our recruitment division specializes in matching skilled professionals with companies where they can make a lasting impact.</p>
        
        <h4>Our Sourcing Process</h4>
        <ul>
          <li><strong>Technical & Cultural Vetting:</strong> Rigorous evaluation of technical expertise and cultural alignment.</li>
          <li><strong>Speed to Hire:</strong> Curated candidate shortlists delivered within days.</li>
          <li><strong>Flexible Staffing Models:</strong> Permanent hires, contract-to-hire, and dedicated team extensions.</li>
        </ul>
      </div>
    `,
    features: [
      'Specialized Tech & Digital Talent Sourcing',
      'Executive Search & Leadership Hiring',
      'Contract & Direct-Hire Placement',
      'Skill Assessments & Technical Screening',
      'Onboarding Support & Retention Advisory',
      'Competitive Salary Benchmarking Insights',
    ],
    order: 9,
    isActive: true,
  },
  {
    title: 'Event Management',
    slug: 'event-management',
    route: '/services/event-management',
    iconImage: '/assets/images/services/service-card-01.webp',
    badge: 'EXPERIENTIAL ACTIVATIONS',
    shortDescription:
      'End-to-end event planning, corporate conferences, product launches, and experiential marketing activations that leave lasting impressions on your audience.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Unforgettable Corporate & Brand Experiences</h3>
        <p>From large-scale corporate summits and product launches to intimate industry roundtables, we handle venue coordination, audio-visual production, branding, and guest management.</p>
        
        <h4>Comprehensive Event Services</h4>
        <ul>
          <li><strong>Concept & Theme Development:</strong> Crafting the event narrative and visual aesthetic.</li>
          <li><strong>Production & Staging:</strong> High-end sound, lighting, LED backdrops, and live broadcast.</li>
          <li><strong>Post-Event Media:</strong> Photography, video highlights, and social media coverage.</li>
        </ul>
      </div>
    `,
    features: [
      'Corporate Conferences & Industry Summits',
      'Brand Launch & Product Activation Events',
      'Exhibition Booth Design & Fabrication',
      'Live Audio-Visual Production & Streaming',
      'VIP Guest Relations & Registration Tech',
      'Event PR, Media Coverage & Photo/Video Recap',
    ],
    order: 10,
    isActive: true,
  },
  {
    title: 'Search Engine Marketing (SEM)',
    slug: 'sem',
    route: '/services/digital-marketing/sem',
    iconImage: '/assets/images/services/service-card-02.webp',
    badge: 'PAID SEARCH & ADS',
    parentService: { title: 'Digital Marketing', route: '/services/digital-marketing' },
    shortDescription:
      'Boost visibility, drive qualified search traffic, and achieve measurable conversions with precision-powered Google Ads and paid search advertising.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>High-ROI Search Engine Marketing (SEM)</h3>
        <p>Dominate high-intent search engine results pages with strategic paid advertising. MiscArchive manages targeted Google Ads campaigns engineered to maximize return on ad spend (ROAS).</p>
        <h4>Key Focus Areas</h4>
        <ul>
          <li><strong>Google Search & Performance Max:</strong> Capturing high-intent prospective buyers actively looking for your services.</li>
          <li><strong>Keyword Bidding Optimization:</strong> Reducing cost-per-click (CPC) while scaling quality score and impression share.</li>
          <li><strong>Conversion Rate Optimization:</strong> Tailoring landing pages for maximum click-to-lead conversion.</li>
        </ul>
      </div>
    `,
    features: [
      'Targeted Google Search & Display Ads',
      'Performance Max & Shopping Campaigns',
      'Continuous Bid & Budget Optimization',
      'A/B Split Testing for Ad Copy & Landers',
      'Negative Keyword Filtering & Fraud Protection',
      'Clear Conversion & ROAS Attribution Reporting',
    ],
    order: 11,
    isActive: true,
  },
  {
    title: 'Social Media Marketing (SMM)',
    slug: 'smm',
    route: '/services/digital-marketing/smm',
    iconImage: '/assets/images/services/service-card-02.webp',
    badge: 'SOCIAL ENGAGEMENT',
    parentService: { title: 'Digital Marketing', route: '/services/digital-marketing' },
    shortDescription:
      'Unlock the power of social media to build loyal brand communities and engage your target audience across Instagram, Facebook, LinkedIn, and YouTube.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Build Brand Equity and Active Communities</h3>
        <p>Social media is modern digital storefront where relationships are built and brand loyalty is earned. We create compelling content calendars, viral video hooks, and targeted social ad campaigns.</p>
        <h4>Strategic Approach</h4>
        <ul>
          <li><strong>Audience Segmentation:</strong> Tailoring tone and messaging per platform (LinkedIn for B2B, Instagram/Reels for B2C).</li>
          <li><strong>Community Management:</strong> Proactive engagement, comment moderation, and audience conversation nurturing.</li>
          <li><strong>Influencer & Creator Collaborations:</strong> Amplifying reach with authentic regional creators.</li>
        </ul>
      </div>
    `,
    features: [
      'Multi-Platform Content Calendar Strategy',
      'High-Engagement Reels, Shorts & Creative Posts',
      'Paid Social Ad Campaigns (Meta & LinkedIn Ads)',
      'Community Management & Follower Growth',
      'Influencer Outreach & Partnership Management',
      'Sentiment Analysis & Monthly Growth Dashboards',
    ],
    order: 12,
    isActive: true,
  },
  {
    title: 'E-mail Marketing',
    slug: 'email',
    route: '/services/digital-marketing/email',
    iconImage: '/assets/images/services/service-card-02.webp',
    badge: 'LIFETIME VALUE & RETENTION',
    parentService: { title: 'Digital Marketing', route: '/services/digital-marketing' },
    shortDescription:
      'Transform connections into conversions with automated email marketing. Reach your audience directly in their inbox with tailored nurture sequences and newsletters.',
    fullDescriptionHtml: `
      <div class="service-rich-body">
        <h3>Direct-to-Inbox Customer Retention & Nurturing</h3>
        <p>Email continues to deliver the highest ROI of any digital channel. We build intelligent automated email workflows that guide prospects from initial signup to repeat purchases.</p>
        <h4>Automations We Build</h4>
        <ul>
          <li><strong>Welcome & Onboarding Sequences:</strong> Introducing new subscribers to your brand story and core value.</li>
          <li><strong>Cart Abandonment & Re-engagement:</strong> Recovering lost revenue with timely reminder triggers.</li>
          <li><strong>Segmented Newsletters:</strong> Delivering valuable, relevant insights that keep your brand top-of-mind.</li>
        </ul>
      </div>
    `,
    features: [
      'Email List Segmentation & Health Hygiene',
      'Automated Drip Workflows & Triggered Sequences',
      'Mobile-Optimized Responsive HTML Templates',
      'Subject Line A/B Testing for Peak Open Rates',
      'Anti-Spam Compliance & High Deliverability Rates',
      'Revenue Per Subscriber Attribution Tracking',
    ],
    order: 13,
    isActive: true,
  },
];

/**
 * Normalizes a service object ensuring all expected fields exist
 */
export function normalizeService(raw, fallback = null) {
  if (!raw && !fallback) return null;
  const base = fallback || {};
  const s = raw || {};

  return {
    title: s.title || base.title || 'Service',
    slug: s.slug || base.slug || '',
    route: s.route || base.route || (s.slug ? `/services/${s.slug}` : '/services'),
    iconImage: resolveMediaUrl(
      (s.iconImage &&
      !s.iconImage.includes('devolepment') &&
      !s.iconImage.includes('dm.png') &&
      !s.iconImage.includes('seo.png')
        ? s.iconImage
        : null) ||
      s.coverImage ||
      s.image ||
      base.iconImage ||
      '/assets/images/services/service-card-01.webp'
    ),
    badge: s.badge || base.badge || 'SERVICES',
    taglineLines: Array.isArray(s.taglineLines) && s.taglineLines.length > 0
      ? s.taglineLines
      : (base.taglineLines || ['Strategy-Led.', 'People-Focused.', 'Results-Driven.']),
    shortDescription: s.shortDescription || s.description || base.shortDescription || '',
    fullDescriptionHtml: s.fullDescriptionHtml || s.descriptionHtml || base.fullDescriptionHtml || '',
    features: Array.isArray(s.features) && s.features.length > 0 ? s.features : (base.features || []),
    subServices: Array.isArray(s.subServices) && s.subServices.length > 0 ? s.subServices : (base.subServices || []),
    approach: s.approach || base.approach || {
      badge: 'OUR APPROACH',
      titleHighlight: 'Approach',
      subtitle: `We follow a structured and result-oriented approach to create strategies that work for your business, both locally and beyond.`,
      steps: [
        {
          step: '01',
          title: 'Audience Understanding',
          description: "We dive deep into understanding your audience's behavior and intent.",
        },
        {
          step: '02',
          title: 'Location Strategy',
          description: 'Strategies tailored for your local and regional market.',
        },
        {
          step: '03',
          title: 'Goal Alignment',
          description: 'Every campaign supports clear business objectives.',
        },
      ],
    },
    offerings: (Array.isArray(s.offerings) && s.offerings.length > 0)
      ? s.offerings
      : (base.offerings || (Array.isArray(s.features) ? s.features.map((f, i) => ({
          step: (i + 1).toString().padStart(2, '0'),
          title: typeof f === 'string' ? f : (f.title || `Capability ${i + 1}`),
          description: typeof f === 'object' && f.description ? f.description : 'High-impact solutions tailored for your business goals.',
          route: typeof f === 'object' && f.route ? f.route : null,
        })) : [])),
    ctaTarget: s.ctaTarget || base.ctaTarget || 'Digital Presence?',
    ctaSubtitle: s.ctaSubtitle || base.ctaSubtitle || "Let's discuss how we can help your business grow.",
    specializedPillars: s.specializedPillars || base.specializedPillars || {
      eyebrow: 'SPECIALIZED PILLARS',
      title: 'Explore Focused',
      titleHighlight: 'Specializations',
      subtitle: `From strategy to execution, our specialized ${s.title || 'digital'} services help businesses grow with precision, creativity, and measurable results.`,
      pillars: Array.isArray(s.subServices) && s.subServices.length > 0
        ? s.subServices.map((sub, idx) => ({
            step: (idx + 1).toString().padStart(2, '0'),
            title: sub.title,
            description: sub.shortDescription || 'Specialized capabilities tailored to your goals.',
            route: sub.route || `/services/${s.slug || 'service'}/${sub.slug || ''}`,
            linkText: 'Explore Service',
          }))
        : [
            {
              step: '01',
              title: 'Strategy & Consulting',
              description: 'Tailored strategic roadmap designed to accelerate business objectives and long-term positioning.',
              route: '/contact',
              linkText: 'Explore Service',
            },
            {
              step: '02',
              title: 'Core Implementation',
              description: 'End-to-end execution combining modern industry best practices, precision, and reliable delivery.',
              route: '/contact',
              linkText: 'Explore Service',
            },
            {
              step: '03',
              title: 'Quality & Optimization',
              description: 'Continuous refinement, performance audits, and high standards across all deliverables.',
              route: '/contact',
              linkText: 'Explore Service',
            },
            {
              step: '04',
              title: 'Scale & Performance',
              description: 'Sustainable growth frameworks built to handle scale and generate consistent business impact.',
              route: '/contact',
              linkText: 'Explore Service',
            },
          ],
    },
    whyPartner: s.whyPartner || base.whyPartner || {
      title: 'Why Partner With Us',
      points: [
        'Trivandrum-based core engineering and creative team.',
        'Transparent communication and sprint-based reporting.',
        'Dedicated account managers and post-launch support.',
      ],
    },
    uniqueRequirement: s.uniqueRequirement || base.uniqueRequirement || {
      badge: "LET'S TALK",
      title: 'Have a unique\nrequirement?',
      subtitle: 'Our consultants will review your goals and create a custom implementation blueprint.',
      btnText: 'Speak With an Expert',
      btnRoute: '/contact',
    },
    faqs:
      Array.isArray(s.faqs) && s.faqs.length > 0
        ? s.faqs
        : Array.isArray(base.faqs) && base.faqs.length > 0
          ? base.faqs
          : getDefaultServiceFaqs(s.slug || base.slug || ''),
    order: typeof s.order === 'number' ? s.order : (base.order || 0),
    isActive: s.isActive !== false,
  };
}

export function getDefaultServiceFaqs(slug) {
  const SERVICE_FAQS_BY_SLUG = {
    'digital-marketing': [
      {
        q: 'What digital marketing services does MiscArchive offer in Thiruvananthapuram?',
        a: 'MiscArchive provides full-funnel digital marketing from Thiruvananthapuram, including Search Engine Optimization (SEO), Google Ads & Search Engine Marketing (SEM), Social Media Marketing (SMM), Email Marketing, Answer Engine Optimization (AEO), and conversion-focused landing pages.',
      },
      {
        q: 'Does MiscArchive work with businesses outside Thiruvananthapuram and Kerala?',
        a: 'Yes. While our headquarters is in Kowdiar, Thiruvananthapuram with a training and service hub in Neyyattinkara, we partner with local Kerala businesses, Technopark startups, and national brands across India.',
      },
      {
        q: 'How does MiscArchive measure digital marketing campaign performance?',
        a: 'Every campaign is tracked through GA4 conversion events, organic ranking visibility, qualified enquiry volume, cost per lead, and transparent sprint reporting aligned to your revenue goals.',
      },
      {
        q: 'How do I start a digital marketing project with MiscArchive?',
        a: 'Book a consultation through our contact form or call +91 96330 22773. We begin with a technical audit, competitor benchmark, and channel roadmap tailored to your market.',
      },
    ],
    'web-development': [
      {
        q: 'What technologies does MiscArchive use for web and mobile app development?',
        a: 'Our Thiruvananthapuram engineering team builds high-speed websites and web portals with Next.js and React, alongside cross-platform Android and iOS mobile apps using React Native and Flutter.',
      },
      {
        q: 'Are websites built by MiscArchive optimized for Google SEO and Core Web Vitals?',
        a: 'Yes. Every website is architected with server-side rendering or static optimization, clean semantic HTML5 headings, schema markup, image compression, and responsive mobile-first layouts built for Core Web Vitals.',
      },
      {
        q: 'Do you build custom e-commerce websites and business portals in Kerala?',
        a: 'Yes. We design and engineer custom e-commerce storefronts, payment gateway integrations, booking systems, headless CMS workflows, and API-connected dashboards.',
      },
      {
        q: 'Does MiscArchive provide ongoing website maintenance and technical support?',
        a: 'Yes. We offer post-launch performance monitoring, security updates, content workflow support, and feature iterations after launch.',
      },
    ],
    'mobile-app-development': [
      {
        q: 'Does MiscArchive develop both Android and iOS mobile applications?',
        a: 'Yes. We build cross-platform mobile apps for Android and iOS using Flutter and React Native, as well as native mobile builds depending on performance and device integration needs.',
      },
      {
        q: 'Can you connect a mobile app with an existing website or backend CRM?',
        a: 'Yes. We develop REST and webhook integrations that sync user accounts, product catalogs, payments, notifications, and leads between your website, mobile app, and backend systems.',
      },
      {
        q: 'Do you handle Play Store and Apple App Store deployment?',
        a: 'Yes. Our team supports store listing preparation, release packaging, compliance checks, and post-launch app updates.',
      },
    ],
    seo: [
      {
        q: 'What is included in MiscArchive’s SEO services in Trivandrum?',
        a: 'Our SEO programs cover technical site audits, crawlability and indexation fixes, keyword and search-intent mapping, on-page optimization, Local SEO and Google Business Profile signals, Schema.org structured data, and editorial authority building.',
      },
      {
        q: 'Does MiscArchive optimize websites for AI Overviews, ChatGPT, and Perplexity (AEO & GEO)?',
        a: 'Yes. Alongside traditional Google rankings, we structure question-and-answer sections, entity-rich copy, valid JSON-LD schemas, and llms.txt discovery signals for answer engines and generative search.',
      },
      {
        q: 'How do Local SEO campaigns help Thiruvananthapuram businesses rank on Google Maps?',
        a: 'We align on-page location relevance, consistent NAP details, LocalBusiness schema, service-area content, and Google Business Profile optimization to capture local map-pack and “near me” searches.',
      },
      {
        q: 'When do SEO improvements typically begin showing measurable progress?',
        a: 'Technical fixes improve crawlability and indexing quickly, while competitive keyword rankings and sustained organic traffic build steadily over structured multi-month execution sprints.',
      },
    ],
    sem: [
      {
        q: 'What paid advertising platforms does MiscArchive manage for Search Engine Marketing?',
        a: 'We manage Google Search Ads, Display Ads, Performance Max, YouTube campaigns, and retargeting funnels engineered to capture high-intent commercial buyers.',
      },
      {
        q: 'How does MiscArchive reduce wasted ad spend in Google Ads?',
        a: 'We segment campaigns by match intent, maintain negative keyword lists, align ad copy with dedicated landing pages, and track real form enquiries instead of vanity clicks.',
      },
      {
        q: 'Can Google Ads and SEO work together for faster lead generation?',
        a: 'Yes. SEM delivers immediate visibility on competitive commercial queries while SEO builds compounding long-term organic traffic and lowers blended customer acquisition costs.',
      },
    ],
    smm: [
      {
        q: 'Which social media platforms does MiscArchive manage for brands?',
        a: 'We manage Instagram, LinkedIn, Facebook, X (Twitter), and short-form video channels with platform-native creative calendars, reels, copywriting, and paid social amplification.',
      },
      {
        q: 'How does social media marketing support lead generation and brand trust?',
        a: 'Consistent storytelling, educational carousels, creator-led video, and targeted Meta/LinkedIn lead ads keep your brand visible and route engaged audiences toward consultations or purchases.',
      },
      {
        q: 'Does MiscArchive produce social media creatives and reels in-house?',
        a: 'Yes. Our Thiruvananthapuram creative and design team handles static graphics, motion hooks, copywriting, and campaign creative testing under one roof.',
      },
    ],
    email: [
      {
        q: 'What types of email marketing campaigns does MiscArchive build?',
        a: 'We design automated welcome sequences, lead-nurturing drip workflows, product launch newsletters, re-engagement flows, and segmented promotional broadcasts.',
      },
      {
        q: 'How do you improve email open rates, deliverability, and conversions?',
        a: 'We configure sender authentication (SPF, DKIM, DMARC guidance), clean list segmentation, concise subject-line testing, and responsive email templates with clear calls to action.',
      },
      {
        q: 'Can email automation integrate with website lead forms and e-commerce checkouts?',
        a: 'Yes. Website enquiries and customer milestones can trigger personalized follow-up sequences automatically.',
      },
    ],
    'graphic-designing': [
      {
        q: 'What graphic design deliverables does MiscArchive create?',
        a: 'We create social media creatives, pitch decks, brochures, packaging systems, event collateral, digital ad banners, and campaign UI visuals aligned with your brand guidelines.',
      },
      {
        q: 'Do you deliver print-ready files as well as digital web formats?',
        a: 'Yes. You receive source files alongside press-ready CMYK PDFs for print and lightweight, web-optimized WebP/PNG/SVG assets for digital channels.',
      },
      {
        q: 'Can MiscArchive refresh existing brand marketing collateral without a full rebrand?',
        a: 'Yes. We can modernize campaign templates, typography hierarchy, and digital visuals while preserving your established logo and core palette.',
      },
    ],
    miscaudibles: [
      {
        q: 'What audio and podcast production services does Misc Audibles provide?',
        a: 'Misc Audibles offers end-to-end podcast production, audiobook narration, commercial voiceovers, sonic branding, sound design, and multi-language dubbing from our Thiruvananthapuram studio.',
      },
      {
        q: 'Do you master audiobooks and podcasts to platform standards?',
        a: 'Yes. Every episode and audiobook chapter goes through multi-track dialogue cleanup, loudness normalization, and ACX/streaming-ready mastering.',
      },
      {
        q: 'Can Misc Audibles produce branded audio ads and regional language voiceovers?',
        a: 'Yes. We cast voice talent and produce custom audio identities, commercials, and regional or bilingual narration for digital campaigns.',
      },
    ],
    branding: [
      {
        q: 'What is included in a complete brand identity project at MiscArchive?',
        a: 'Our branding engagements include brand positioning, verbal tone-of-voice, logo system design, color palettes, typography pairings, visual motifs, and a practical brand guidelines handbook.',
      },
      {
        q: 'Who benefits most from strategic branding services in Kerala and India?',
        a: 'Growing startups, retail and healthcare businesses, and established organizations repositioning for premium or national markets rely on cohesive branding to stand out and command trust.',
      },
      {
        q: 'Do you also apply the new brand identity to our website and social media?',
        a: 'Yes. Because MiscArchive combines brand design, web engineering, and digital marketing, we roll out your new identity consistently across digital touchpoints.',
      },
    ],
    'rpa-ai': [
      {
        q: 'How can RPA and AI automation help small and mid-sized businesses?',
        a: 'Robotic Process Automation and custom AI workflows eliminate repetitive manual tasks such as data entry, invoice handling, CRM lead routing, document extraction, and tier-one customer support.',
      },
      {
        q: 'Does MiscArchive build custom AI chatbots for business websites and customer support?',
        a: 'Yes. We design controlled conversational assistants integrated with your knowledge base and enquiry pipelines to qualify leads and answer common customer questions cleanly.',
      },
      {
        q: 'Can automation tools integrate with our existing ERP or CRM?',
        a: 'Yes. We connect workflow automations via APIs and webhooks so existing business tools share accurate data without manual re-entry.',
      },
    ],
  };
  return SERVICE_FAQS_BY_SLUG[slug] || [];
}

/**
 * Retrieve unified service data by slug (CMS + Seed fallback)
 */
export async function getUnifiedService(slug) {
  if (!slug) return null;
  const normalizedSlug = slug.toLowerCase().trim();
  const fallback = fallbackServicesCatalog.find(
    (s) => s.slug.toLowerCase() === normalizedSlug || s.route.toLowerCase().endsWith(normalizedSlug)
  );

  try {
    const cmsService = await getServiceBySlug(normalizedSlug);
    if (cmsService) {
      return normalizeService(cmsService, fallback);
    }
  } catch (err) {
    console.warn(`[servicesData] CMS fetch failed for ${normalizedSlug}:`, err.message);
  }

  return fallback ? normalizeService(null, fallback) : null;
}

/**
 * Retrieve all active unified services (CMS + Seed fallback)
 */
export async function getAllUnifiedServices() {
  let cmsServices = null;
  try {
    cmsServices = await getServices(true);
  } catch (err) {
    console.warn('[servicesData] CMS getServices failed:', err.message);
  }

  if (Array.isArray(cmsServices) && cmsServices.length > 0) {
    // Map CMS items and fill in any seed items not present
    const combined = cmsServices.map((cmsItem) => {
      const match = fallbackServicesCatalog.find(
        (f) => f.slug === cmsItem.slug || (f.title && f.title.toLowerCase() === cmsItem.title?.toLowerCase())
      );
      return normalizeService(cmsItem, match);
    });

    // Also include any fallback services missing from CMS
    fallbackServicesCatalog.forEach((fb) => {
      const exists = combined.some((c) => c.slug === fb.slug);
      if (!exists && fb.slug !== 'main-services') {
        combined.push(normalizeService(null, fb));
      }
    });

    return combined.sort((a, b) => a.order - b.order);
  }

  return fallbackServicesCatalog.map((fb) => normalizeService(null, fb));
}
