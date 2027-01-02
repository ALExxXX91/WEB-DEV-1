/* ============================================================================
 * FILE: data/content.js
 * PROJECT: Ranit Karmakar — Graphic Designer & AI-Driven Creative Portfolio
 * DESCRIPTION:
 *   Single source of truth for portfolio identity, verbatim Google reviews,
 *   showreel chapters, structured project case studies (overview, objectives,
 *   process, deliverables, outcomes), AI & Development Lab experiments,
 *   core services, and contact/social settings.
 *
 * HOW TO UPDATE YOUR PORTFOLIO:
 *   1. Edit or add projects inside `projects` (and re-sync `work/<id>.html`
 *      when adding new dedicated pages).
 *   2. Paste a relative image path (e.g. "assets/project-01.webp") into
 *      `mediaImage` to swap a procedural Swiss-grid canvas with real artwork.
 *   3. Add new web apps, scripts, or AI workflows inside `labProjects`.
 *   4. Paste a Formspree or Web3Forms URL into `contact.formEndpoint` for
 *      direct form submissions.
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
    siteUrl: 'https://alexxxx91.github.io/WEB-DEV-1/',
    heroStatement:
      "I'm Ranit Karmakar, a graphic designer and video producer in Kolkata. I design clear presentations, brand collateral, short-form video edits, and art-directed AI visuals for businesses and creators. Available worldwide on IST hours.",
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

  /* --------------------------------------------------------------------------
   * MINIMAL PROOF STRIP (Editable Client Types & Core Deliverables Slots)
   * Swap or expand items anytime without modifying layout code.
   * -------------------------------------------------------------------------- */
  proofStrip: {
    label: 'Who I work with and core deliverables',
    groups: [
      {
        heading: 'Client types',
        items: ['Local businesses', 'Founders & teams', 'Creators & studios'],
      },
      {
        heading: 'Core deliverables',
        items: [
          'Pitch decks & print',
          'Brand & social kits',
          'Short-form video edits',
          'Art-directed AI visuals',
        ],
      },
      {
        heading: 'Client rating',
        items: ['5.0 ★ · 84 Google Reviews'],
      },
    ],
  },

  categories: [
    { id: 'all', label: 'All' },
    { id: 'graphic-design', label: 'Graphic Design' },
    { id: 'video-production', label: 'Video Production' },
    { id: 'ai-visuals', label: 'AI Visuals' },
  ],

  /* --------------------------------------------------------------------------
   * FEATURED PROJECTS & STRUCTURED CASE STUDIES
   * Each entry powers both the homepage quick-view inspector modal and its
   * dedicated indexable page under `work/<id>.html`.
   * -------------------------------------------------------------------------- */
  projects: [
    {
      id: 'monochrome-identity',
      index: '01',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      projectType: 'Client Deliverable Practice',
      year: '2026',
      layout: 'wide',
      detailUrl: 'work/monochrome-identity.html',
      title: 'Brand Collateral, Presentations & Print Design',
      excerpt:
        'Brand-aligned PowerPoint presentations, custom print and invitation collateral, and structured social graphics designed for clear business communication.',
      mediaTag: 'PRESENTATIONS • PRINT • BRAND ASSETS',
      mediaImage: '',
      visualKind: 'graphic-identity',
      tags: ['Presentation Design', 'Brand Collateral', 'Print & Invites'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display real project mockups here.',
        clientProblemPlaceholder:
          'Client slot: [Add client name & industry]. Problem: Translate dense business points and event details into clean, brand-faithful presentations and print layouts that audiences can scan effortlessly.',
        overview:
          'Graphic design work centered on structured business presentations, custom invitation and print cards, and cohesive brand graphics built to communicate clearly across meetings, events, and digital channels.',
        summary:
          'Graphic design work centered on structured business presentations, custom invitation and print cards, and cohesive brand graphics built to communicate clearly across meetings, events, and digital channels.',
        challenge:
          'Translate dense business points and event details into clean, professional layouts that stay faithful to an existing brand identity while remaining effortless for audiences to scan.',
        approach:
          'Applied disciplined typographic hierarchy, 12-column slide and print alignment, and reusable layout masters tailored to each brief and deadline.',
        objectives: [
          'Align slide decks, print cards, and digital graphics with the client’s established brand tone and palette.',
          'Clarify complex talking points through disciplined visual hierarchy, spacing, and focal contrast.',
          'Deliver clean, editable source files and print-ready exports on schedule.',
        ],
        process: [
          {
            phase: '01. Brief & Content Structuring',
            detail:
              'Review key messages, audience context, brand references, and format constraints before sketching slide or print hierarchy.',
          },
          {
            phase: '02. Grid & Visual System',
            detail:
              'Establish consistent margins, type scales, and color accents so multi-slide decks and print pieces read as one unified system.',
          },
          {
            phase: '03. Refinement & Final Production',
            detail:
              'Polish alignment, visual pacing, and export specs across editable PowerPoint/design masters and high-resolution print or web files.',
          },
        ],
        deliverables: [
          'Brand-Aligned PowerPoint & Pitch Presentations',
          'Custom Event & Invitation Card Designs',
          'Print-Ready Posters & Marketing Collateral',
          'Cohesive Social Media Announcement Graphics',
        ],
        outcomeSummary:
          'Outcome slot: [Add measurable result when real case study is ready]. Produces clear, brand-consistent presentation and print assets without visual clutter.',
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
      projectType: 'Client Deliverable Practice',
      year: '2026',
      layout: 'compact',
      detailUrl: 'work/kinetic-commercial-reel.html',
      title: 'Digital Presence Photo & Video Content',
      excerpt:
        'Edited photo and short-form video visuals produced to refresh brand listings, social feeds, and local business digital presence.',
      mediaTag: 'VIDEO EDITING • PHOTO • DIGITAL LISTINGS',
      mediaImage: '',
      visualKind: 'video-reel',
      tags: ['Video Editing', 'Visual Refresh', 'Google Business'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display real photo and video stills here.',
        clientProblemPlaceholder:
          'Client slot: [Add business name & location]. Problem: Present real spaces and services clearly across search listings and short-form social feeds where inconsistent lighting or unedited clips weaken first impressions.',
        overview:
          'Edited photo and short-form video content paired with updated Google Business and social visuals to give businesses a cleaner, more trustworthy online presence.',
        summary:
          'Edited photo and short-form video content paired with updated Google Business and social visuals to give businesses a cleaner, more trustworthy online presence.',
        challenge:
          'Present real business spaces and services clearly across search listings and short-form social feeds where inconsistent lighting or unedited clips weaken first impressions.',
        approach:
          'Combined clean timeline cuts, color-balanced photo finishing, legible on-screen callouts, and platform-ready aspect ratios for web and mobile.',
        objectives: [
          'Refresh outdated digital listings with cohesive, accurately graded photo and video assets.',
          'Pace short-form video edits so key service details register immediately on mobile screens.',
          'Maintain visual consistency between Google Business profiles, web pages, and social feeds.',
        ],
        process: [
          {
            phase: '01. Footage & Asset Audit',
            detail:
              'Select the strongest raw clips and photographs, mapping out core service highlights needed for search listings and social posts.',
          },
          {
            phase: '02. Rhythm, Color & Callouts',
            detail:
              'Cut tight timelines, balance exposure and color consistency across stills and video, and add restrained typographic callouts.',
          },
          {
            phase: '03. Multi-Platform Delivery',
            detail:
              'Export optimized widescreen (16:9), vertical (9:16), and listing-ready visual packages for immediate publishing.',
          },
        ],
        deliverables: [
          'Edited Short-Form Promotional & Social Videos',
          'Color-Corrected Business & Service Photography',
          'Google Business Profile Visual Refresh Assets',
          'Multi-Aspect Exports (16:9, 9:16, 1:1)',
        ],
        outcomeSummary:
          'Equips businesses with cohesive, high-clarity photo and video visuals that strengthen credibility across Google Business listings and social channels.',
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
      projectType: 'Concept & Workflow Study',
      year: '2026',
      layout: 'compact',
      detailUrl: 'work/neo-calcutta-ai.html',
      title: 'Neo-Calcutta — AI Architectural Concept Study',
      excerpt:
        'Self-directed AI concept art and hybrid compositing study exploring Kolkata architectural atmospheres with manual lighting and typographic finishing.',
      mediaTag: 'CONCEPT STUDY • AI + MANUAL COMPOSITING',
      mediaImage: '',
      visualKind: 'ai-campaign',
      tags: ['Concept Study', 'AI Visual Workflow', 'Art Direction'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display final retouched frames here.',
        clientProblemPlaceholder:
          'Study slot: [Self-directed or client brief]. Problem: Avoid inconsistent one-prompt AI outputs by maintaining unified lighting, architectural perspective, and palette discipline across a multi-frame series.',
        overview:
          'A self-directed art-direction study combining controlled generative image passes with manual retouching, color grading, and editorial poster typography.',
        summary:
          'A self-directed art-direction study combining controlled generative image passes with manual retouching, color grading, and editorial poster typography.',
        challenge:
          'Avoid inconsistent one-prompt AI outputs by maintaining unified lighting, architectural perspective, and palette discipline across a multi-frame series.',
        approach:
          'Built structured reference boards, iterative style-locked generation passes, manual compositing, and Swiss-inspired typographic framing.',
        objectives: [
          'Establish repeatable lighting, lens, and color consistency across multiple generative concept frames.',
          'Eliminate generative artifacts through manual retouching, masking, and tonal finishing.',
          'Integrate editorial poster typography so frames read as designed campaign visuals rather than raw AI renders.',
        ],
        process: [
          {
            phase: '01. Reference & Mood Conditioning',
            detail:
              'Curate architectural moodboards, lighting direction, and color constraints before running initial concept generations.',
          },
          {
            phase: '02. Controlled Iterative Passes',
            detail:
              'Refine composition, depth, and structural coherence through guided image-to-image and regional refinement passes.',
          },
          {
            phase: '03. Manual Compositing & Type',
            detail:
              'Composite clean details, unify color grading and fine grain, and pair with structured editorial poster typography.',
          },
        ],
        deliverables: [
          'Art-Directed Concept Visual Series',
          'Style-Consistent Reference & Prompt Framework',
          'Retouched High-Resolution Editorial Posters',
        ],
        outcomeSummary:
          'Demonstrates a repeatable hybrid workflow where generative tools accelerate concept exploration while human art direction governs the final composition.',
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
      projectType: 'Design System Practice',
      year: '2025',
      layout: 'wide',
      detailUrl: 'work/creator-thumbnail-system.html',
      title: 'Creator Thumbnail & Social Template System',
      excerpt:
        'Repeatable YouTube thumbnail layouts, social carousel frames, and channel graphics built for fast legibility on small mobile screens.',
      mediaTag: 'THUMBNAILS • SOCIAL TEMPLATES',
      mediaImage: '',
      visualKind: 'graphic-thumbnails',
      tags: ['Thumbnails', 'Social Media Graphics', 'Visual Hierarchy'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display thumbnail and carousel mockups here.',
        clientProblemPlaceholder:
          'Client slot: [Add creator or channel name]. Problem: Maintain immediate readability in crowded mobile feeds without clickbait clutter while keeping recurring uploads visually recognizable.',
        overview:
          'A modular visual packaging system pairing clear subject cutouts, concise headline lockups, and repeatable social templates for creators and brands.',
        summary:
          'A modular visual packaging system pairing clear subject cutouts, concise headline lockups, and repeatable social templates for creators and brands.',
        challenge:
          'Maintain immediate readability in crowded mobile feeds without relying on cluttered clickbait layouts, while keeping recurring uploads recognizable.',
        approach:
          'Checked focal contrast at small mobile preview sizes, limited copy to short high-contrast hooks, and structured layered template masters.',
        objectives: [
          'Ensure subject focal points and three-word hooks remain legible at mobile feed thumbnail scale.',
          'Create a consistent channel signature across video thumbnails, community posts, and social carousels.',
          'Organize clean layered source files so recurring episodes can be packaged without starting from scratch.',
        ],
        process: [
          {
            phase: '01. Feed & Legibility Review',
            detail:
              'Evaluate contrast, type weight, and subject separation against dark and light mobile feed interfaces.',
          },
          {
            phase: '02. Focal & Type Lockups',
            detail:
              'Design rule-of-thirds subject framing, crisp rim/depth separation, and disciplined headline lockups.',
          },
          {
            phase: '03. Reusable Template Kit',
            detail:
              'Package organized master templates with clear layer groups for rapid recurring episode and social rollout.',
          },
        ],
        deliverables: [
          'YouTube Thumbnail Master Layouts',
          'Social Media Carousel & Post Templates',
          'Channel Banner & Visual Consistency Guide',
        ],
        outcomeSummary:
          'Provides creators and social channels with a clean, repeatable packaging system that prioritizes instant mobile legibility and cohesive branding.',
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
      projectType: 'Motion & Editing Practice',
      year: '2025',
      layout: 'wide',
      detailUrl: 'work/product-launch-film.html',
      title: 'Short-Form Promotional Edit & Motion Titles',
      excerpt:
        'Paced promotional video editing with custom animated title cards, clean UI/text callouts, and audio-synced transitions.',
      mediaTag: 'PROMO EDIT • MOTION TITLES',
      mediaImage: '',
      visualKind: 'video-film',
      tags: ['Promo Editing', 'Motion Graphics', 'Title Design'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display promo frames or motion stills here.',
        clientProblemPlaceholder:
          'Client slot: [Add brand or campaign name]. Problem: Communicate key product, service, or event details concisely within a short runtime without distracting viewers with heavy stock transitions.',
        overview:
          'A short-form promotional editing and motion-title workflow focused on crisp pacing, legible typographic supers, and clean multi-platform delivery.',
        summary:
          'A short-form promotional editing and motion-title workflow focused on crisp pacing, legible typographic supers, and clean multi-platform delivery.',
        challenge:
          'Communicate key product, service, or event details concisely within a short runtime without distracting viewers with heavy stock transitions.',
        approach:
          'Structured audio-led timelines, custom geometric motion title cards, restrained color contrast, and web-ready master exports.',
        objectives: [
          'Anchor viewer attention in the opening seconds using clean visual rhythm and purposeful audio cues.',
          'Present key feature or event callouts with crisp, brand-matched animated typography.',
          'Deliver clean horizontal and vertical cutdowns ready for web embeds and social feeds.',
        ],
        process: [
          {
            phase: '01. Storyboard & Audio Beat Map',
            detail:
              'Outline the narrative arc and lock audio cues first so every visual cut and title entrance lands purposefully.',
          },
          {
            phase: '02. Motion Titles & Callouts',
            detail:
              'Build custom typographic supers, lower thirds, and clean geometric transitions matched to the brand palette.',
          },
          {
            phase: '03. Color Polish & Mastering',
            detail:
              'Balance tonal contrast, check mobile text safe-zones, and render clean web and social master files.',
          },
        ],
        deliverables: [
          'Widescreen Promotional Hero Edit',
          'Custom Animated Title & Callout Graphics',
          'Vertical Social Cutdowns (Reels / Shorts)',
        ],
        outcomeSummary:
          'Delivers tightly paced promotional edits where motion typography and sound-synced cuts clarify the message rather than competing with it.',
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
      projectType: 'Workflow Study',
      year: '2026',
      layout: 'compact',
      detailUrl: 'work/hybrid-ai-lookbook.html',
      title: 'Hybrid AI Art Direction & Editorial Workflow',
      excerpt:
        'Workflow study pairing AI-generated visual concepts with manual color matching, retouching, and graphic layout systems for campaign pre-visualization.',
      mediaTag: 'WORKFLOW STUDY • HYBRID DIRECTION',
      mediaImage: '',
      visualKind: 'ai-editorial',
      tags: ['AI Workflow', 'Pre-Visualization', 'Editorial Layout'],
      caseStudy: {
        mockupSlotNote:
          'Placeholder visual — add a relative image path in mediaImage (data/content.js) to display lookbook spreads or stills here.',
        clientProblemPlaceholder:
          'Study slot: [Add campaign or editorial brief]. Problem: Turn raw generative concepts into usable, brand-consistent campaign moodboards and editorial layouts that preserve human typographic rigor.',
        overview:
          'A creative workflow study showing how generative concept exploration integrates with human art direction, retouching, and structured graphic layout.',
        summary:
          'A creative workflow study showing how generative concept exploration integrates with human art direction, retouching, and structured graphic layout.',
        challenge:
          'Turn raw generative concepts into usable, brand-consistent campaign moodboards and editorial layouts that preserve human typographic rigor.',
        approach:
          'Paired prompt-guided visual exploration with manual color matching, subtle texture alignment, and grid-locked layout composition.',
        objectives: [
          'Bridge rapid AI concept generation with structured graphic design grids and real typography.',
          'Unify disparate concept frames under one controlled color grade and tonal mood.',
          'Prepare layered visual assets suitable for static layouts or downstream motion adaptation.',
        ],
        process: [
          {
            phase: '01. Visual Direction & Palette Lock',
            detail:
              'Define target mood, framing ratios, and color palette rules prior to generating concept variations.',
          },
          {
            phase: '02. Curated Selection & Retouching',
            detail:
              'Filter raw generations strictly, correcting anatomy, edges, lighting, and tonal balance by hand.',
          },
          {
            phase: '03. Editorial Grid Integration',
            detail:
              'Bring finished stills into structured poster and digital campaign layouts with deliberate typographic hierarchy.',
          },
        ],
        deliverables: [
          'Campaign Pre-Visualization Key Visuals',
          'Color-Matched Editorial Lookbook Layouts',
          'Layered Stills Ready for Graphic & Motion Use',
        ],
        outcomeSummary:
          'Illustrates a practical, designer-led approach to AI tools—treating generative passes as raw material shaped by manual retouching and editorial typography.',
        outcomes: [
          { label: 'Project Type', value: 'Workflow Study' },
          { label: 'Control', value: 'Human-Directed' },
          { label: 'Application', value: 'Concept to Layout' },
        ],
      },
    },
  ],

  /* --------------------------------------------------------------------------
   * AI & DEVELOPMENT LAB (Experimental Web Builds, AI Workflows & Automation)
   * Strictly documents real, verifiable builds and workflows in active use.
   * -------------------------------------------------------------------------- */
  labProjects: [
    {
      id: 'portfolio-case-study-engine',
      index: 'LAB 01',
      category: 'Web Development • Frontend Architecture',
      status: 'LIVE ON GITHUB',
      title: 'Zero-Framework Portfolio & Case-Study Engine',
      summary:
        'Custom dark-mode portfolio and static case-study system built with semantic HTML5, modular CSS custom properties, real-time 2D canvas choreography, and a centralized data store.',
      highlights: [
        'Data-driven rendering from a single data/content.js source of truth',
        'Viewport-gated 2D canvas animations with reduced-motion & hidden-tab pausing',
        'Indexable static case-study pages, JSON-LD schema, and GitHub Pages CI deployment',
      ],
      stack: ['Semantic HTML5', 'CSS Custom Properties', 'Vanilla JS', 'Canvas 2D', 'GitHub Pages'],
      href: 'https://github.com/ALExxXX91/WEB-DEV-1',
      external: true,
      ctaLabel: 'View Repository ↗',
    },
    {
      id: 'structured-brief-formatter',
      index: 'LAB 02',
      category: 'Workflow Automation • Client Intake',
      status: 'ACTIVE ON SITE',
      title: 'Client Project Brief Formatter & Dispatch Tool',
      summary:
        'Zero-backend client intake workflow embedded on this site that validates service scope, budget, and timeline inputs and compiles a structured creative brief ready for email or clipboard copy.',
      highlights: [
        'Context-aware service pre-selection when launched from any project case study',
        'Instant structured brief preview with one-click mailto and Clipboard API handoff',
        'Optional webhook endpoint support (Formspree / Web3Forms) without external SDKs',
      ],
      stack: ['Vanilla JS', 'Form Validation', 'Clipboard API', 'Workflow UX'],
      href: '#contact',
      external: false,
      ctaLabel: 'Test Brief Tool ↓',
    },
    {
      id: 'hybrid-ai-visual-pipeline',
      index: 'LAB 03',
      category: 'AI Creative Workflow • Art Direction',
      status: 'ACTIVE WORKFLOW',
      title: 'Style-Locked Generative + Manual Design Pipeline',
      summary:
        'Multi-stage creative pipeline combining reference-locked AI concept exploration with manual compositing, color grading, and Swiss grid typography for consistent visual outputs.',
      highlights: [
        'Reference & lighting conditioning to maintain visual continuity across frames',
        'Manual Photoshop retouching and tonal matching to eliminate raw AI artifacts',
        'Structured handoff into print posters, social templates, and motion sequences',
      ],
      stack: ['Prompt Conditioning', 'Reference Locking', 'Manual Compositing', 'Editorial Grid'],
      href: 'work/neo-calcutta-ai.html',
      external: false,
      ctaLabel: 'Read Workflow Study →',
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

  /* --------------------------------------------------------------------------
   * FAQ STARTER STRUCTURE (Editable Accordion Above Inquiry Form)
   * -------------------------------------------------------------------------- */
  faqs: [
    {
      question: 'What types of projects do you take on?',
      answer:
        'I work across three core areas: graphic and presentation design (pitch decks, print or event collateral, thumbnails, social kits), short-form video editing with motion titles, and art-directed AI visual concepts finished manually.',
    },
    {
      question: 'What do you need from me to get started?',
      answer:
        'Share your goal, audience, existing brand assets (logo, fonts, colors), any visual references you like, and your target timeline in the brief form below. I reply within 24 hours on IST.',
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Timelines depend on scope: focused presentation decks, thumbnail kits, or short social edits usually turn around within a few days, while multi-asset brand collateral or campaign visual sets run 1–3 weeks.',
    },
    {
      question: 'How do you use AI in your creative workflow?',
      answer:
        'AI tools are used selectively for rapid concept exploration and pre-visualization—never raw one-prompt outputs. Every deliverable goes through manual retouching, color matching, and grid-based typographic layout.',
    },
    {
      question: 'Do you work with clients outside Kolkata?',
      answer:
        'Yes. I am based in Kolkata (IST) and collaborate remotely with local businesses, startups, and independent creators across India and internationally with clear milestone check-ins.',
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
