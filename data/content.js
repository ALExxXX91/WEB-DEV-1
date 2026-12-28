/* ============================================================================
 * FILE: data/content.js
 * PROJECT: Ranit Karmakar — Portfolio Website
 * DESCRIPTION:
 *   Single source of truth for portfolio identity, hero facts, Google reviews,
 *   selected work, optional showreel video, services, about copy, and contact
 *   settings.
 *
 * HOW TO UPDATE YOUR PORTFOLIO:
 *   1. Swap real project copy inside `projects` below.
 *   2. To replace a procedural artwork with a real image/thumbnail, paste a
 *      relative path (e.g. "assets/poster-01.webp") or URL into `mediaImage`.
 *   3. To enable the Showreel section and its navigation link, add a real
 *      video file path (e.g. "assets/showreel.mp4") into `showreel.videoSrc`.
 *      Leave `videoSrc` empty to keep the Showreel section and nav link hidden.
 *   4. To receive Project Brief submissions directly without opening an email
 *      client, paste your Formspree or Web3Forms URL into `contact.formEndpoint`.
 * ============================================================================ */

window.PORTFOLIO_CONTENT = {
  profile: {
    name: 'Ranit Karmakar',
    monogram: 'RK',
    shortBrand: 'Ranit',
    expandedBrand: 'Karmakar',
    roleLine: 'Independent Visual Designer & Editor',
    disciplines: ['Graphic Design', 'Brand Identity', 'Digital & Motion'],
    location: 'Kolkata, India',
    availability: 'Remote Projects',
    email: 'ranitkarmakar69@gmail.com',
    heroStatement:
      'Independent visual designer working across graphic design, brand identity, digital creatives and motion. Building thoughtful visual communication for brands and businesses.',
    facts: [
      'Freelancing since 2022',
      'Healthcare, Education, Real Estate, Events, Food & Beverage',
      'Clients in India and Australia',
    ],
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

  /* --------------------------------------------------------------------------
   * OPTIONAL SHOWREEL VIDEO
   * Add a real video path (e.g. "assets/showreel.mp4") to display the Showreel
   * section and its navigation link. Leave empty to keep both hidden.
   * -------------------------------------------------------------------------- */
  showreel: {
    videoSrc: '',
    posterImage: '',
    title: 'Showreel',
    summary: 'A short reel of recent motion graphics, video edits, and visual design work.',
    modalTitle: 'Ranit Karmakar — Showreel',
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
   *   when ready; leave "" to display the built-in procedural preview.
   * - `layout` controls desktop 12-col rhythm: "wide" (7 cols) or "compact" (5 cols).
   * -------------------------------------------------------------------------- */
  projects: [
    {
      id: 'monochrome-identity',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      year: '2026',
      layout: 'wide',
      title: 'Monochrome Brand & Poster System',
      excerpt:
        'Modular brand identity, typographic posters, and cohesive social media templates built for visual consistency across print and digital.',
      mediaImage: '',
      visualKind: 'graphic-identity',
      tags: ['Brand Identity', 'Poster Design', 'Social Systems'],
      caseStudy: {
        summary:
          'A complete visual identity and poster system built around clean grid geometry, high-contrast typography, and scalable social media templates.',
        challenge:
          'Unify fragmented event posters, announcement carousels, and channel branding into one recognizable visual language that stays fast to produce weekly.',
        approach:
          'Developed a 12-column grid kit, clear type hierarchy, modular poster lockups, and reusable social and thumbnail masters for rapid campaign rollout.',
        outcomes: [
          { label: 'Deliverables', value: '36 Assets' },
          { label: 'Turnaround', value: '2.5× Faster' },
          { label: 'Format Scope', value: 'Print + Web' },
        ],
      },
    },
    {
      id: 'kinetic-commercial-reel',
      category: 'video-production',
      categoryLabel: 'Video Production',
      year: '2026',
      layout: 'compact',
      title: 'Commercial Cuts & Social Reels',
      excerpt:
        'High-retention commercial edits, sound-synced motion graphics, and vertical reels tailored for brand and creator launches.',
      mediaImage: '',
      visualKind: 'video-reel',
      tags: ['Video Editing', 'Motion Graphics', 'Reels'],
      caseStudy: {
        summary:
          'A multi-format video production suite combining crisp editorial cuts, clean title cards, and beat-locked transitions for campaign launches.',
        challenge:
          'Capture viewer attention within the first 1.5 seconds across short-form vertical feeds while retaining polished commercial pacing for widescreen cuts.',
        approach:
          'Structured tight audio-first timelines, custom animated typography callouts, disciplined color contrast, and modular aspect-ratio exports (16:9, 9:16, 1:1).',
        outcomes: [
          { label: 'Hook Hold', value: '78%+' },
          { label: 'Formats', value: '16:9 / 9:16' },
          { label: 'Frame Rate', value: '60 FPS' },
        ],
      },
    },
    {
      id: 'neo-calcutta-ai',
      category: 'ai-visuals',
      categoryLabel: 'AI Visuals',
      year: '2026',
      layout: 'compact',
      title: 'Neo-Calcutta Visual Campaign',
      excerpt:
        'AI-assisted concept art and art direction reimagining architectural atmospheres with editorial typography and lighting control.',
      mediaImage: '',
      visualKind: 'ai-campaign',
      tags: ['AI Concept Art', 'Art Direction', 'Campaign'],
      caseStudy: {
        summary:
          'An art-directed visual campaign exploring architectural storytelling through controlled generative workflows paired with manual graphic finishing.',
        challenge:
          'Move beyond generic one-prompt AI outputs by maintaining cohesive lighting, lens language, palette discipline, and typographic polish across an entire series.',
        approach:
          'Built multi-stage reference boards, iterative style-locked AI concept passes, manual retouching and compositing, and clean editorial poster framing.',
        outcomes: [
          { label: 'Concept Frames', value: '24 Stills' },
          { label: 'Style Match', value: '100% Unified' },
          { label: 'Pipeline', value: 'AI + Manual' },
        ],
      },
    },
    {
      id: 'creator-thumbnail-system',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      year: '2025',
      layout: 'wide',
      title: 'Creator Thumbnail & Social Grid Kit',
      excerpt:
        'YouTube thumbnail architecture, bold typographic framing, and repeatable channel branding designed for instant clarity on mobile feeds.',
      mediaImage: '',
      visualKind: 'graphic-thumbnails',
      tags: ['Thumbnails', 'Social Media Systems', 'Visual Hierarchy'],
      caseStudy: {
        summary:
          'A visual packaging system for digital creators, pairing crisp focal cutouts with restrained contrast and instant mobile readability.',
        challenge:
          'Stand out in crowded video feeds without resorting to cluttered clickbait graphics, while giving the channel a distinctive editorial look.',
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
      category: 'video-production',
      categoryLabel: 'Video Production',
      year: '2025',
      layout: 'wide',
      title: 'Launch Film & Title Sequence',
      excerpt:
        'Commercial product cut blending crisp editorial pacing, bespoke animated UI callouts, and sound-driven transitions.',
      mediaImage: '',
      visualKind: 'video-film',
      tags: ['Commercial Cuts', 'Title Sequences', 'Color & Rhythm'],
      caseStudy: {
        summary:
          'A 60-second launch cut and title package created to showcase product detail with editorial restraint and clear pacing.',
        challenge:
          'Communicate complex visual storytelling cleanly within a single minute without overwhelming viewers with heavy effects or stock templates.',
        approach:
          'Directed storyboards, custom geometric motion transitions, clean typographic supers, and master deliverables for web and social.',
        outcomes: [
          { label: 'Runtime', value: '01:00 Cut' },
          { label: 'Cutdowns', value: '6 Social Edits' },
          { label: 'Delivery', value: '4K Master' },
        ],
      },
    },
    {
      id: 'hybrid-ai-lookbook',
      category: 'ai-visuals',
      categoryLabel: 'AI Visuals',
      year: '2026',
      layout: 'compact',
      title: 'Editorial Lookbook — AI & Manual Finishing',
      excerpt:
        'Visual campaign series pairing AI-assisted imagery with graphic layout systems, consistent color grading, and motion-ready stills.',
      mediaImage: '',
      visualKind: 'ai-editorial',
      tags: ['Visual Campaigns', 'AI Visual Design', 'Art Direction'],
      caseStudy: {
        summary:
          'A campaign toolkit enabling fast pre-visualization, mood-consistent key visuals, and smooth handoff into motion reels and graphic collateral.',
        challenge:
          'Help lean brands produce cohesive campaign visuals on tight timelines without losing human creative judgment or typographic rigor.',
        approach:
          'Combined structured AI exploration with manual art direction, custom color alignment, subtle grain finishing, and grid-locked poster composition.',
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
      title: 'Graphic Design',
      capabilities: 'Brand identity, presentations, posters, social media systems, thumbnails',
      description:
        'Brand identities, clean presentations, posters, repeatable social media systems, and thumbnails built for strong visual hierarchy and real-world clarity.',
    },
    {
      title: 'Video Production',
      capabilities: 'Video editing, motion graphics, reels, commercial cuts',
      description:
        'Paced video editing, custom motion graphics, short-form social reels, and commercial cuts built to hold attention from the first frame.',
    },
    {
      title: 'AI-Assisted Visual Design',
      capabilities: 'Concept art, hybrid compositing, visual campaigns',
      description:
        'Art-directed concept art, manual retouching and compositing over generative passes, and cohesive campaign visuals with consistent taste and lighting.',
    },
  ],

  about: {
    eyebrow: 'About',
    heading: 'A bit about me.',
    paragraphs: [
      "I'm Ranit Karmakar, an independent designer and video editor based in Kolkata. I hold a degree in multimedia and graphic design, and I started out with an electronics engineering background — which still shapes how I organize files, grids, and visual systems.",
      "Outside client projects, I'm a comic artist. Drawing sequential stories taught me framing, pacing, and how to land an idea clearly without clutter.",
      "I've been freelancing since 2022, working directly with clients across healthcare, education, real estate, events, and food & beverage in India and Australia.",
    ],
    details: [
      { label: 'Degree', value: 'Multimedia & Graphic Design' },
      { label: 'Background', value: 'Electronics Engineering' },
      { label: 'Outside work', value: 'Comic Artist' },
      { label: 'Freelancing', value: 'Since 2022 · India & Australia' },
    ],
  },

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
