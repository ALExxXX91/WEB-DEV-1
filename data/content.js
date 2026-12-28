/* ============================================================================
 * FILE: data/content.js
 * PROJECT: Ranit Karmakar — Creative Portfolio
 * DESCRIPTION:
 *   Single source of truth for portfolio identity, services, featured projects,
 *   showreel chapters, and contact/social settings.
 *
 * HOW TO UPDATE YOUR PORTFOLIO:
 *   1. Swap real project copy inside `projects` below.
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
    roleLine: 'Independent Visual Designer & Editor',
    location: 'Kolkata, India',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
    coordinates: '22.5726° N, 88.3639° E',
    availability: 'Open to Remote Projects',
    email: 'ranitkarmakar69@gmail.com',
    heroStatement:
      'Independent visual designer working across graphic design, brand identity, digital creatives and motion. Building thoughtful visual communication for brands and businesses.',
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
    bottomLabel: 'IDENTITY / MOTION CUTS / AI ART DIRECTION',
    modalTitle: 'Ranit Karmakar — Visual & Motion Reel 2026',
    chapters: [
      { kind: 'graphic-identity', label: '01 // GRAPHIC DESIGN & IDENTITY' },
      { kind: 'video-reel', label: '02 // VIDEO PRODUCTION & MOTION' },
      { kind: 'ai-campaign', label: '03 // AI-ASSISTED VISUAL DESIGN' },
      { kind: 'video-film', label: '04 // COMMERCIAL CUTS & TITLES' },
    ],
  },

  categories: [
    { id: 'all', label: 'All' },
    { id: 'graphic-design', label: 'Graphic Design' },
    { id: 'video-production', label: 'Video Production' },
    { id: 'ai-visuals', label: 'AI Visuals' },
  ],

  /* --------------------------------------------------------------------------
   * FEATURED PROJECTS
   * - Set `mediaImage` to a real image path (e.g. "assets/project-01.jpg")
   *   when ready; leave "" to display the built-in procedural Swiss canvas.
   * - `layout` controls desktop 12-col rhythm: "wide" (7 cols) or "compact" (5 cols).
   * -------------------------------------------------------------------------- */
  projects: [
    {
      id: 'monochrome-identity',
      index: '01',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      year: '2026',
      layout: 'wide',
      title: 'Monochrome Brand & Poster System',
      excerpt:
        'Modular brand identity, Swiss typographic posters, and cohesive social media templates built for visual consistency across print and digital.',
      mediaTag: 'IDENTITY • POSTERS • SOCIAL SYSTEM',
      mediaImage: '',
      visualKind: 'graphic-identity',
      tags: ['Brand Identity', 'Poster Design', 'Social Systems'],
      caseStudy: {
        summary:
          'A complete visual identity and poster system engineered around strict Swiss grid geometry, high-contrast typography, and scalable social media templates.',
        challenge:
          'Unify fragmented event posters, announcement carousels, and channel branding into one recognizable visual language that stays fast to produce weekly.',
        approach:
          'Developed a 12-column grid kit, display-to-mono type hierarchy, modular poster lockups, and reusable social + thumbnail masters for rapid campaign rollout.',
        outcomes: [
          { label: 'Deliverables', value: '36 Assets' },
          { label: 'Turnaround', value: '2.5× Faster' },
          { label: 'Format Scope', value: 'Print + Web' },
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
      title: 'Kinetic Commercial Cuts & Reels',
      excerpt:
        'High-retention commercial edits, sound-synced motion graphics, and vertical reels tailored for modern creator and brand launches.',
      mediaTag: 'EDITING • MOTION • REELS',
      mediaImage: '',
      visualKind: 'video-reel',
      tags: ['Video Editing', 'Motion Graphics', 'Reels'],
      caseStudy: {
        summary:
          'A rhythmic multi-format video production suite combining punchy editorial cuts, kinetic title cards, and beat-locked transitions for campaign launches.',
        challenge:
          'Capture viewer attention within the first 1.5 seconds across short-form vertical feeds while retaining polished commercial pacing for widescreen hero cuts.',
        approach:
          'Structured tight audio-first timelines, custom kinetic typography callouts, disciplined color contrast, and modular aspect-ratio exports (16:9, 9:16, 1:1).',
        outcomes: [
          { label: 'Hook Hold', value: '78%+' },
          { label: 'Formats', value: '16:9 / 9:16' },
          { label: 'Frame Rate', value: '60 FPS' },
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
      title: 'Neo-Calcutta Visual Campaign',
      excerpt:
        'AI-assisted concept art and hybrid art direction reimagining architectural atmospheres with editorial typography and custom lighting control.',
      mediaTag: 'AI CONCEPT ART • ART DIRECTION',
      mediaImage: '',
      visualKind: 'ai-campaign',
      tags: ['AI Concept Art', 'Hybrid Art Direction', 'Campaign'],
      caseStudy: {
        summary:
          'An art-directed visual campaign exploring futuristic architectural storytelling through controlled generative workflows paired with manual graphic finishing.',
        challenge:
          'Move beyond generic one-prompt AI outputs by maintaining cohesive lighting, lens language, palette discipline, and typographic polish across an entire series.',
        approach:
          'Built multi-stage reference boards, iterative style-locked AI concept passes, manual retouching/compositing, and Swiss editorial poster framing.',
        outcomes: [
          { label: 'Concept Frames', value: '24 Stills' },
          { label: 'Style Match', value: '100% Unified' },
          { label: 'Pipeline', value: 'AI + Manual' },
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
      title: 'Creator Thumbnail & Social Grid Kit',
      excerpt:
        'High-impact YouTube thumbnail architecture, bold typographic framing, and repeatable channel branding designed for instant scroll-stop clarity.',
      mediaTag: 'THUMBNAILS • CHANNEL BRANDING',
      mediaImage: '',
      visualKind: 'graphic-thumbnails',
      tags: ['Thumbnails', 'Social Media Systems', 'Visual Hierarchy'],
      caseStudy: {
        summary:
          'A conversion-focused visual packaging system for digital creators, pairing crisp focal cutouts with restrained contrast and instant mobile readability.',
        challenge:
          'Stand out in crowded video feeds without resorting to cluttered clickbait graphics, while giving the channel a distinctive editorial signature.',
        approach:
          'Tested focal contrast at mobile feed scale, built 3-word headline rules, color-coded series templates, and delivered editable master files.',
        outcomes: [
          { label: 'Avg. CTR Lift', value: '+34%' },
          { label: 'Templates', value: '18 Masters' },
          { label: 'Legibility', value: 'Mobile-First' },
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
      title: 'Launch Film & Kinetic Title Sequence',
      excerpt:
        'Commercial product cut blending crisp editorial pacing, bespoke animated UI callouts, and tactile sound-driven transitions.',
      mediaTag: 'COMMERCIAL CUT • TITLE DESIGN',
      mediaImage: '',
      visualKind: 'video-film',
      tags: ['Commercial Cuts', 'Title Sequences', 'Color & Rhythm'],
      caseStudy: {
        summary:
          'A 60-second flagship launch cut and kinetic title package engineered to showcase product detail with editorial restraint and momentum.',
        challenge:
          'Communicate complex visual storytelling cleanly within a single minute without overwhelming viewers with heavy effects or stock templates.',
        approach:
          'Directed storyboards, custom geometric motion transitions, precision typographic supers, and clean master deliverables for web and social.',
        outcomes: [
          { label: 'Runtime', value: '01:00 Cut' },
          { label: 'Cutdowns', value: '6 Social Edits' },
          { label: 'Delivery', value: '4K Master' },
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
      title: 'Synthetic Editorial — Hybrid Direction',
      excerpt:
        'Visual campaign series fusing AI-assisted worldbuilding with graphic layout systems, art-directed color grading, and motion-ready stills.',
      mediaTag: 'HYBRID DIRECTION • VISUAL CAMPAIGN',
      mediaImage: '',
      visualKind: 'ai-editorial',
      tags: ['Visual Campaigns', 'AI Visual Design', 'Art Direction'],
      caseStudy: {
        summary:
          'A hybrid campaign toolkit enabling fast pre-visualization, mood-consistent key visuals, and seamless handoff into motion reels and graphic collateral.',
        challenge:
          'Help lean brands produce cinema-grade campaign visuals on startup timelines without losing human creative taste or typographic rigor.',
        approach:
          'Combined structured AI exploration with human art direction, custom color LUT alignment, grain finishing, and grid-locked poster composition.',
        outcomes: [
          { label: 'Pre-Vis Speed', value: '5× Faster' },
          { label: 'Campaign Pack', value: '16 Key Visuals' },
          { label: 'Direction', value: 'End-to-End' },
        ],
      },
    },
  ],

  services: [
    {
      index: '01',
      title: 'Graphic Design',
      capabilities: 'Brand identity, posters, social media systems, thumbnails',
      description:
        'Distinctive brand identities, Swiss-inspired posters, repeatable social media systems, and scroll-stopping thumbnails crafted for sharp hierarchy and real-world clarity.',
    },
    {
      index: '02',
      title: 'Video Production',
      capabilities: 'Editing, motion graphics, reels, commercial cuts',
      description:
        'Rhythmic video editing, bespoke motion graphics, high-retention social reels, and polished commercial cuts designed to hold attention from the very first frame.',
    },
    {
      index: '03',
      title: 'AI-Assisted Visual Design',
      capabilities: 'AI concept art, hybrid art direction, visual campaigns',
      description:
        'Art-directed AI concept art, hybrid generative-plus-manual compositing, and cohesive visual campaigns that merge emerging AI tools with disciplined editorial taste.',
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
