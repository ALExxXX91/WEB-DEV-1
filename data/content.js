/* ============================================================================
 * FILE: data/content.js
 * PROJECT: Ranit Karmakar — Graphic Designer & AI-Driven Creative Portfolio
 * DESCRIPTION:
 *   Single source of truth for portfolio identity, services, featured projects,
 *   showreel chapters, and contact/social settings.
 *
 * HOW TO UPDATE YOUR PORTFOLIO:
 *   1. Swap real client case studies and verified metrics inside `projects`.
 *   2. To replace a procedural artwork with a real image/thumbnail, paste a
 *      relative path (e.g. "assets/poster-01.webp") or URL into `mediaImage`.
 *   3. To receive Project Brief submissions directly without opening an email
 *      client, paste your Formspree or Web3Forms URL into `contact.formEndpoint`.
 * ============================================================================ */

window.PORTFOLIO_CONTENT = {
  profile: {
    name: 'Ranit Karmakar',
    monogram: 'RK',
    shortBrand: 'RANIT',
    expandedBrand: 'KARMAKAR',
    roleLine: 'Graphic Designer & AI-Driven Creative',
    location: 'Kolkata, India',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
    coordinates: '22.5726° N, 88.3639° E',
    availability: 'Open to Remote Projects',
    email: 'ranitkarmakar69@gmail.com',
    heroStatement:
      'Graphic designer and AI-driven creative professional based in Kolkata—combining brand & presentation design, video production, AI-assisted visual workflows, and emerging web development for brands and businesses.',
    highlights: [
      { label: 'Core Disciplines', value: '03' },
      { label: 'Base & Timezone', value: 'IST' },
      { label: 'Availability', value: 'Worldwide' },
    ],
    footerCredit:
      'Built as part of my Agentic AI & web development journey with Claude and Antigravity.',
  },

  /* --------------------------------------------------------------------------
   * GOOGLE REVIEWS & TESTIMONIALS (Verbatim Client Feedback)
   * Source: Ranit Karmakar — Google Business Profile (5.0 ★ across 84 reviews)
   * -------------------------------------------------------------------------- */
  testimonials: {
    googleBusinessUrl: 'https://maps.app.goo.gl/1Kc2XoVXD86DD2FLA',
    overallRating: '5.0',
    reviewCount: 84,
    reviews: [
      {
        name: 'Sayan Bose',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/cza6jPfnuEQQsvKS8',
        text: 'Ranit has a wonderful flair for creating presentations. His design aesthetics strike a great balance between creativity and professionalism. Wishing him all the very best in all his future endeavors.',
      },
      {
        name: 'Dipayan Bhowmik',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/R74UWqskuidDEm5o9',
        text: "Ranit has an incredible eye for detail and design. He went above and beyond, offering creative solutions I hadn't considered. The final deliverables were beyond expectations.Working with him was an absolute pleasure .He’s highly creative and professional.",
      },
      {
        name: 'Aratrika Majumder',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/onuaXx6fxNeEZguZ6',
        text: 'The design of the card is amazing . Thanks to Ranit Karmakar for making the invite a memorable one . It will always remain in the deepest core of our heart .',
      },
      {
        name: 'sushmita roy',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/mQR2exDz7pm4NBFQA',
        text: 'I had the pleasure of working with Ranit and he is truly efficient and creative. He listens carefully to client needs and consistently delivers the best results. His attention to detail and ability to translate ideas into stunning designs are remarkable. Highly recommend his services :)',
      },
      {
        name: 'CHANDRANI COMPLIMENTS',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/dmVnjzhMVJTy1xvp7',
        text: 'We were very happy with the design and PowerPoint work provided by Mr. Ranit Karmakar. The designs were clean, professional, and matched our brand well. The presentation looked great and helped us share our ideas clearly and effectively.\n\nHe was easy to work with, met our deadlines, and made the process smooth from start to finish. We appreciate his effort and would gladly work with him again. Highly recommended!"',
      },
      {
        name: 'Ideal Health',
        business: '',
        stars: 5,
        reviewUrl: 'https://maps.app.goo.gl/UidkjmB1gAYQ1ZLr7',
        text: 'We partnered with Mr Ranit Karmakar and his team to design our Google Business listing and our photo/ video content. They helped us refresh our digital presence with high quality edited visuals and improved Google listing. We appreciate their professionalism and dedication and will continue working with them . Highly recommended.',
      },
    ],
  },

  showreel: {
    topLabel: 'REEL 2026 // DESIGN, VIDEO & AI',
    durationLabel: '16:9 • 01:30',
    bottomLabel: 'GRAPHIC DESIGN / VIDEO PRODUCTION / AI WORKFLOWS',
    modalTitle: 'Ranit Karmakar — Design, Video & AI Visual Reel',
    chapters: [
      { kind: 'graphic-identity', label: '01 // GRAPHIC & PRESENTATION DESIGN' },
      { kind: 'video-reel', label: '02 // VIDEO PRODUCTION & MOTION' },
      { kind: 'ai-campaign', label: '03 // AI-ASSISTED VISUAL WORKFLOWS' },
      { kind: 'video-film', label: '04 // DIGITAL & COMMERCIAL EDITS' },
    ],
  },

  categories: [
    { id: 'all', label: 'All' },
    { id: 'graphic-design', label: 'Graphic Design' },
    { id: 'video-production', label: 'Video Production' },
    { id: 'ai-visuals', label: 'AI Visuals' },
  ],

  /* --------------------------------------------------------------------------
   * FEATURED PROJECTS & CAPABILITY STUDIES
   * Note: Unverified placeholder statistics have been removed so all copy
   * stays strictly factual until specific client case-study assets and metrics
   * are added in Phase 2.
   * -------------------------------------------------------------------------- */
  projects: [
    {
      id: 'monochrome-identity',
      index: '01',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      year: '2026',
      layout: 'wide',
      title: 'Brand Collateral, Presentations & Print Design',
      excerpt:
        'Brand-aligned PowerPoint presentations, custom print and invitation collateral, and structured social graphics designed for clear business communication.',
      mediaTag: 'PRESENTATIONS • PRINT • BRAND ASSETS',
      mediaImage: '',
      visualKind: 'graphic-identity',
      tags: ['Presentation Design', 'Brand Collateral', 'Print & Invites'],
      caseStudy: {
        summary:
          'Graphic design work centered on structured presentation decks, custom event and invitation cards, and cohesive brand graphics across print and digital channels.',
        challenge:
          'Translate business ideas and event details into clean, professional layouts that stay faithful to an existing brand identity while remaining easy for audiences to scan.',
        approach:
          'Applied clear typographic hierarchy, grid-aligned slide and print layouts, and reusable visual templates tailored to each brief and deadline.',
        outcomes: [
          { label: 'Core Deliverables', value: 'Decks & Print' },
          { label: 'Design Focus', value: 'Brand Clarity' },
          { label: 'Format Scope', value: 'Print + Digital' },
        ],
      },
    },
    {
      id: 'kinetic-commercial-reel',
      index: '02',
      category: 'video-production',
      categoryLabel: 'Video Production',
      year: '2026',
      layout: 'compact',
      title: 'Digital Presence Photo & Video Content',
      excerpt:
        'Edited photo and short-form video visuals produced to refresh brand listings, social feeds, and local business digital presence.',
      mediaTag: 'VIDEO EDITING • PHOTO • DIGITAL LISTINGS',
      mediaImage: '',
      visualKind: 'video-reel',
      tags: ['Video Editing', 'Visual Refresh', 'Google Business'],
      caseStudy: {
        summary:
          'Edited photo and video content paired with updated Google Business and social visuals to give businesses a cleaner, more credible online presence.',
        challenge:
          'Present real business services clearly across search listings and short-form social feeds where outdated or inconsistent visuals weaken trust.',
        approach:
          'Combined clean video cuts, color-balanced photography edits, legible on-screen callouts, and platform-ready aspect ratios for web and mobile viewing.',
        outcomes: [
          { label: 'Channels', value: 'Web & Listings' },
          { label: 'Formats', value: '16:9 / 9:16' },
          { label: 'Deliverables', value: 'Photo + Video' },
        ],
      },
    },
    {
      id: 'neo-calcutta-ai',
      index: '03',
      category: 'ai-visuals',
      categoryLabel: 'AI Visuals',
      year: '2026',
      layout: 'compact',
      title: 'Neo-Calcutta — AI Architectural Concept Study',
      excerpt:
        'Self-directed AI concept art and hybrid compositing study exploring Kolkata architectural atmospheres with manual lighting and typographic finishing.',
      mediaTag: 'CONCEPT STUDY • AI + MANUAL COMPOSITING',
      mediaImage: '',
      visualKind: 'ai-campaign',
      tags: ['Concept Study', 'AI Visual Workflow', 'Art Direction'],
      caseStudy: {
        summary:
          'An exploratory visual study combining controlled generative image passes with manual retouching, color grading, and editorial poster typography.',
        challenge:
          'Avoid inconsistent one-prompt AI outputs by maintaining unified lighting, perspective, and palette discipline across a multi-frame visual series.',
        approach:
          'Built structured reference boards, iterative style-consistent generation passes, manual Photoshop compositing, and grid-based typographic framing.',
        outcomes: [
          { label: 'Project Type', value: 'Concept Study' },
          { label: 'Consistency', value: 'Style-Locked' },
          { label: 'Workflow', value: 'AI + Manual' },
        ],
      },
    },
    {
      id: 'creator-thumbnail-system',
      index: '04',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      year: '2025',
      layout: 'wide',
      title: 'Creator Thumbnail & Social Template System',
      excerpt:
        'Repeatable YouTube thumbnail layouts, social carousel frames, and channel graphics built for fast legibility on small mobile screens.',
      mediaTag: 'THUMBNAILS • SOCIAL TEMPLATES',
      mediaImage: '',
      visualKind: 'graphic-thumbnails',
      tags: ['Thumbnails', 'Social Media Graphics', 'Visual Hierarchy'],
      caseStudy: {
        summary:
          'A modular visual packaging system pairing clear subject cutouts, concise headline lockups, and repeatable social templates for digital creators and brands.',
        challenge:
          'Maintain immediate readability in crowded mobile feeds without relying on cluttered layouts, while keeping recurring uploads visually consistent.',
        approach:
          'Checked focal contrast at small feed sizes, limited text to short high-contrast hooks, and structured editable template files for recurring publishing.',
        outcomes: [
          { label: 'Readability', value: 'Mobile-First' },
          { label: 'System Type', value: 'Editable Kit' },
          { label: 'Channels', value: 'YouTube & Social' },
        ],
      },
    },
    {
      id: 'product-launch-film',
      index: '05',
      category: 'video-production',
      categoryLabel: 'Video Production',
      year: '2025',
      layout: 'wide',
      title: 'Short-Form Promotional Edit & Motion Titles',
      excerpt:
        'Paced promotional video editing with custom animated title cards, clean UI/text callouts, and audio-synced transitions.',
      mediaTag: 'PROMO EDIT • MOTION TITLES',
      mediaImage: '',
      visualKind: 'video-film',
      tags: ['Promo Editing', 'Motion Graphics', 'Title Design'],
      caseStudy: {
        summary:
          'A short-form promotional edit and motion-title workflow focused on clear pacing, legible typographic supers, and clean multi-platform exports.',
        challenge:
          'Communicate key product or event details concisely within a short runtime without distracting viewers with heavy stock transitions.',
        approach:
          'Structured audio-led edit timelines, custom geometric motion graphics, restrained color treatment, and web-ready master exports.',
        outcomes: [
          { label: 'Focus', value: 'Pacing & Titles' },
          { label: 'Aspect Ratios', value: 'Horizontal + Vertical' },
          { label: 'Output', value: 'Web & Social' },
        ],
      },
    },
    {
      id: 'hybrid-ai-lookbook',
      index: '06',
      category: 'ai-visuals',
      categoryLabel: 'AI Visuals',
      year: '2026',
      layout: 'compact',
      title: 'Hybrid AI Art Direction & Editorial Workflow',
      excerpt:
        'Workflow study pairing AI-generated visual concepts with manual color matching, retouching, and graphic layout systems for campaign pre-visualization.',
      mediaTag: 'WORKFLOW STUDY • HYBRID DIRECTION',
      mediaImage: '',
      visualKind: 'ai-editorial',
      tags: ['AI Workflow', 'Pre-Visualization', 'Editorial Layout'],
      caseStudy: {
        summary:
          'A creative workflow study demonstrating how generative concept exploration integrates with human art direction, retouching, and structured graphic layout.',
        challenge:
          'Turn raw generative concepts into usable, brand-consistent campaign moodboards and layouts that retain human typographic and compositional control.',
        approach:
          'Paired prompt-guided visual exploration with manual color matching, subtle texture alignment, and clean editorial grid composition.',
        outcomes: [
          { label: 'Project Type', value: 'Workflow Study' },
          { label: 'Control', value: 'Human-Directed' },
          { label: 'Application', value: 'Concept to Layout' },
        ],
      },
    },
  ],

  services: [
    {
      index: '01',
      title: 'Graphic Design',
      capabilities: 'Brand identity, presentations, posters, social media systems, thumbnails',
      description:
        'Brand identities, clean PowerPoint & pitch presentations, print/event collateral, social media graphics, and thumbnails crafted for sharp hierarchy and clarity.',
    },
    {
      index: '02',
      title: 'Video Production',
      capabilities: 'Video editing, motion graphics, reels, digital presence visuals',
      description:
        'Rhythmic video editing, custom motion title cards, short-form social reels, and edited photo/video visuals designed to communicate clearly from the first frame.',
    },
    {
      index: '03',
      title: 'AI-Driven Creative & Web Workflows',
      capabilities: 'AI concept art, hybrid art direction, AI workflows & emerging web builds',
      description:
        'Art-directed AI visuals, generative-plus-manual compositing, and emerging AI-assisted web & creative development workflows guided by disciplined design taste.',
    },
  ],

  contact: {
    // Optional: add a Formspree / Web3Forms endpoint (e.g. "https://formspree.io/f/xxxxxxx")
    // When empty, submissions validate and generate a ready-to-send brief + mailto & copy actions.
    formEndpoint: '',
    serviceOptions: ['Graphic Design', 'Video Production', 'AI-Assisted Visual Design'],
    budgetOptions: ['Under $500 / ₹40k', '$500 – $1,500', '$1,500 – $3,000', '$3,000+ / Retainer'],
    socials: [
      { label: 'GitHub', href: 'https://github.com/ALExxXX91' },
      { label: 'Behance', href: 'https://www.behance.net' },
      { label: 'Instagram', href: 'https://www.instagram.com' },
      { label: 'YouTube', href: 'https://www.youtube.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com' },
      { label: 'X / Twitter', href: 'https://x.com' },
    ],
  },
};
