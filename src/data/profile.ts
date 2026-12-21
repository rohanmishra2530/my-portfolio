export const siteConfig = {
  /** Toggle to false to anonymize client/creator names into generic labels */
  showClientNames: true,
  /** Optional Formspree-style contact form on /connect (off by default) */
  enableContactForm: false,
  formspreeEndpoint: '',
  /** Optional Plausible analytics domain */
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '',
  /** Show "Building" toolkit row only after Rohan confirms tools */
  showBuildingToolkit: false,
};

export const profile = {
  name: 'Rohan Mishra',
  shortMark: 'R.',
  headline: 'Product Manager | Customer Success | SaaS',
  location: 'Noida, India',
  availability: 'Open to Product Manager roles',
  email: 'rohanmishra.x30@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohan-mishra-288080202',
  github: 'https://github.com/rohanmishra2530',
  resumePath: '/cv/Rohan%20Product%20Manager%20Resume.pdf',
  photoPath: '/images/rohan.jpg',
  languages: [
    { name: 'Hindi', level: 'Native' },
    { name: 'English', level: 'Native' },
  ],
  hero: {
    title: 'I turn "can we just add this?" into products people use.',
    intro:
      'I am a Product Manager and Customer Success leader with 6+ years in SaaS and EdTech, turning customer and business requirements into prioritised, shippable product work. I bridge Product, Engineering, QA, and Operations across web and Android/iOS products.',
    toolChips: ['Jira', 'Trello', 'Salesforce', 'Zoho CRM', 'TeleCRM'],
  },
  summary:
    'Product-focused professional with 6+ years in SaaS and EdTech, turning customer and business requirements into prioritised, shippable product work across Product, Engineering, QA and Operations. Experienced in Voice of Customer programs, requirements gathering, POCs, UAT and release coordination, and cross-functional delivery on web and Android/iOS products. Currently pursuing an MBA in IT Management (Product Management) at NMIMS.',
  stats: [
    { value: 6, suffix: '+', label: 'Years in product, SaaS & EdTech' },
    { value: 150, suffix: '+', label: 'B2B SaaS accounts managed' },
    { prefix: '₹', value: 9, suffix: ' Cr+', label: 'ARR portfolio' },
    { value: 92, suffix: '%+', label: 'CSAT sustained' },
    { value: 18, suffix: '%', label: 'YoY retention improvement' },
    { value: 30, suffix: '%', label: 'Faster average onboarding' },
    { value: 95, suffix: '%+', label: 'SLA adherence on escalations' },
    { value: 50, suffix: '+', label: 'Critical bugs tracked to sign-off' },
    {
      value: 30,
      suffix: 'M+',
      label: 'Combined Play Store downloads',
      footnote: 'across apps I worked on',
    },
  ],
  roles: [
    {
      title: 'Product Manager',
      description:
        'Own requirements gathering, feature and issue prioritisation, roadmap input, and release coordination from discovery to launch.',
    },
    {
      title: 'Customer Success Lead',
      description:
        'Manage 150+ B2B SaaS accounts and a ₹9 Cr+ ARR portfolio, running Voice of Customer loops and executive reviews.',
    },
    {
      title: 'Product Operations / Delivery',
      description:
        'Build onboarding playbooks, SOPs, and UAT workflows that cut onboarding time by 30% and hold 95%+ SLA adherence.',
    },
  ],
  principles: [
    {
      title: 'Start with the customer problem',
      description:
        'Every feature request begins as a symptom. I run Voice of Customer loops to separate one-off asks from recurring problems worth solving.',
    },
    {
      title: 'Validate cheaply with POCs',
      description:
        'Before committing engineering sprints, I run focused POC cycles—demos, solution mapping, and stakeholder sign-off—to prove value early.',
    },
    {
      title: 'Make trade-offs visible',
      description:
        'I rank customer-reported issues and feature requests against business impact and engineering effort so stakeholders see why something ships now or later.',
    },
    {
      title: 'Judge by outcomes',
      description:
        'Shipping is the midpoint, not the finish line. I measure success by adoption, retention, CSAT, and whether the support queue actually drops.',
    },
  ],
  flightPlan: [
    {
      code: 'DEL',
      city: 'New Delhi',
      period: '04/2019 – 07/2021',
      role: 'Operations Manager',
      company: 'Vivanta Edu Tech',
      highlight: 'Built SOPs, owned institutional escalations, coordinated IT & ops.',
    },
    {
      code: 'NOI',
      city: 'Noida',
      period: '06/2021 – Present',
      role: 'Senior CSM & Product Manager',
      company: 'Creator Economy Tech (AppX & CreatorX)',
      highlight: '150+ B2B SaaS accounts, ₹9 Cr+ ARR, 30M+ app downloads.',
    },
  ],
  testimonials: [
    {
      quote:
        'I had the pleasure of working directly with Rohan at AppX, and I can confidently say that he was an invaluable member of our team. Rohan is not only highly diligent and hardworking, but he also approaches every task with a positive and cooperative attitude. His ability to build strong relationships with clients and colleagues alike stands out, as does his dedication to ensuring our customers had the best possible experience. No matter how challenging the situation, Rohan remained focused, reliable, and always willing to go the extra mile.',
      name: 'Anuj Gupta',
      title: 'Ex-CTO @ AppX | YC S21',
    },
    {
      quote:
        "Super quick. That's all. That's Rohan. He understands the value of time. Basically someone that gets the work done in time. And most customers need just this. I am assuming his work would increase client retention and success both.",
      name: 'Paritosh Sharma',
      title: 'Educator and Narrative Shaper with 800K followers and 190M views',
    },
    {
      quote:
        'Rohan has been my success manager for around a year now and has been incredibly supportive. He has been available at all times, handled all requests patiently and helped as much as possible. Love his attitude towards work and grateful to have him!',
      name: 'Keerti Purswani',
      title: 'Founder - Educosys | Teacher | YouTuber (400K+ Subs) | LinkedIn Top Voice 2022',
    },
  ],
  toolkit: [
    {
      group: 'Product',
      items: [
        'Product Discovery',
        'Requirements Gathering',
        'Voice of Customer',
        'Feature & Issue Prioritisation',
        'Roadmap Input',
        'POC Coordination',
        'UAT & Release Coordination',
        'Agile / Scrum',
        'Product Adoption',
      ],
    },
    {
      group: 'Metrics',
      items: ['CSAT', 'SLA', 'Retention', 'ARR'],
    },
    {
      group: 'Tools',
      items: ['Jira', 'Trello', 'Salesforce', 'Zoho CRM', 'TeleCRM'],
    },
    {
      group: 'Delivery & Ops',
      items: [
        'SOP & Process Documentation',
        'Stakeholder Management',
        'Executive Reviews',
      ],
    },
    ...(siteConfig.showBuildingToolkit
      ? [
          {
            group: 'Building',
            items: ['[ADD: Flutter / Supabase / AI tools]'],
          },
        ]
      : []),
  ],
  education: [
    {
      degree: 'MBA, IT Management (Product Management)',
      institution: "SVKM's NMIMS",
      period: '2026 – present',
    },
    {
      degree: 'Bachelor of Arts (BA)',
      institution: 'School of Open Learning, University of Delhi',
      period: 'June 2022',
    },
    {
      degree: 'Diploma in Computer Application',
      institution: 'Delhi',
      period: 'November 2019',
    },
  ],
  certifications: [
    {
      name: 'Certified Customer Success Manager (CCSM)',
      issuer: 'Customersuccessu.org',
      date: 'October 2025',
    },
    {
      name: 'Manual Testing Fundamentals',
      issuer: 'QATestLab',
      date: 'August 2022',
    },
  ],
  experience: [
    {
      role: 'Senior Customer Success Manager & Product Manager',
      company: 'Creator Economy Tech (AppX & CreatorX)',
      location: 'Noida',
      period: '06/2021 – present',
      current: true,
      groups: [
        {
          heading: 'Product',
          bullets: [
            'Translate client requirements into prioritised work; partner with Product and Engineering to rank customer-reported issues and feature requests against business needs.',
            'Run Voice of Customer feedback loops that turn recurring issues into product and process improvements.',
            'Act as primary point of contact between clients and technical teams for custom requirements; run POC cycles covering demos, solution mapping, testing, feedback and stakeholder sign-off.',
          ],
        },
        {
          heading: 'Delivery',
          bullets: [
            'Track deliverables, dependencies, timelines and escalations; maintain 95%+ SLA adherence on critical escalations.',
            'Coordinate UAT and manual testing for web and Android products with Product, QA and Engineering; log and track 50+ critical bugs to sign-off.',
            'Own onboarding and implementation through playbooks, SOPs and workflows that cut average onboarding time by 30%.',
          ],
        },
        {
          heading: 'Customer',
          bullets: [
            'Lead a team and own the customer-facing product agenda across 150+ B2B SaaS accounts and a ₹9 Cr+ ARR portfolio, sustaining 92%+ CSAT.',
            'Design customer success plans that contributed to an 18% YoY improvement in retention.',
            'Run executive reviews on progress, risks, requirements, outcomes and next steps.',
          ],
        },
      ],
    },
    {
      role: 'Operations Manager',
      company: 'Vivanta Edu Tech',
      location: 'New Delhi',
      period: '04/2019 – 07/2021',
      current: false,
      groups: [
        {
          heading: 'Delivery',
          bullets: [
            'Coordinated end-to-end client delivery across academic, operations, IT and support teams.',
            'Designed SOPs and process documentation that standardised delivery and reduced bottlenecks.',
          ],
        },
        {
          heading: 'Customer',
          bullets: [
            'Primary escalation owner for institutional clients.',
            'Recruited, trained and coached operations staff.',
          ],
        },
      ],
    },
  ],
};
