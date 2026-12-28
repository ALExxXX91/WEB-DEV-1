/* ============================================================================
 * FILE: data/content.js
 * PROJECT: Ranit Karmakar — Portfolio
 * DESCRIPTION:
 *   Single source of truth for portfolio identity, verbatim Google reviews,
 *   showreel slot, featured projects, services, and contact settings.
 * ============================================================================ */

window.PORTFOLIO_CONTENT = {
  profile: {
    name: 'Ranit Karmakar',
    monogram: 'RK',
    roleLine: 'Independent visual designer & video editor',
    disciplines: ['Graphic design', 'Brand identity', 'Motion & video'],
    location: 'Kolkata, India',
    availability: 'Remote projects',
    email: 'ranitkarmakar69@gmail.com',
    heroStatement:
      'Independent visual designer working across graphic design, brand identity, digital creatives, and motion. Building thoughtful visual communication for brands and businesses.',
  },

  /* --------------------------------------------------------------------------
   * GOOGLE REVIEWS (Verbatim Client Feedback)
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
    title: 'Showreel 2026',
    durationLabel: '1:30',
    subtitle: 'Identity, motion edits, and AI-assisted art direction',
    modalTitle: 'Visual & motion showreel 2026',
    chapters: [
      { kind: 'graphic-identity', label: 'Graphic design & identity' },
      { kind: 'video-reel', label: 'Video production & motion' },
      { kind: 'ai-campaign', label: 'AI-assisted visual design' },
      { kind: 'video-film', label: 'Commercial cuts & titles' },
    ],
  },

  categories: [
    { id: 'all', label: 'All' },
    { id: 'graphic-design', label: 'Graphic design' },
    { id: 'video-production', label: 'Video production' },
    { id: 'ai-visuals', label: 'AI visuals' },
  ],

  projects: [
    {
      id: 'monochrome-identity',
      category: 'graphic-design',
      categoryLabel: 'Graphic design',
      year: '2026',
      layout: 'wide',
      title: 'Monochrome Brand & Poster System',
      excerpt:
        'Modular brand identity, typographic posters, and cohesive social media templates built for visual consistency across print and digital.',
      mediaImage: '',
      visualKind: 'graphic-identity',
      tags: ['Brand identity', 'Poster design', 'Social systems'],
      caseStudy: {
        summary:
          'A complete visual identity and poster system engineered around strict grid geometry, high-contrast typography, and scalable social media templates.',
        challenge:
          'Unify fragmented event posters, announcement carousels, and channel branding into one recognizable visual language that stays fast to produce weekly.',
        approach:
          'Developed a 12-column grid kit, clear type hierarchy, modular poster lockups, and reusable social and thumbnail masters for rapid campaign rollout.',
        outcomes: [
          { label: 'Deliverables', value: '36 assets' },
          { label: 'Turnaround', value: '2.5× faster' },
          { label: 'Format scope', value: 'Print + web' },
        ],
      },
    },
    {
      id: 'kinetic-commercial-reel',
      category: 'video-production',
      categoryLabel: 'Video production',
      year: '2026',
      layout: 'compact',
      title: 'Commercial Cuts & Social Reels',
      excerpt:
        'High-retention commercial edits, sound-synced motion graphics, and vertical reels tailored for modern creator and brand launches.',
      mediaImage: '',
      visualKind: 'video-reel',
      tags: ['Video editing', 'Motion graphics', 'Reels'],
      caseStudy: {
        summary:
          'A rhythmic multi-format video production suite combining punchy editorial cuts, clean title cards, and beat-locked transitions for campaign launches.',
        challenge:
          'Capture viewer attention within the first 1.5 seconds across short-form vertical feeds while retaining polished commercial pacing for widescreen hero cuts.',
        approach:
          'Structured tight audio-first timelines, custom animated typography callouts, disciplined color contrast, and modular aspect-ratio exports (16:9, 9:16, 1:1).',
        outcomes: [
          { label: 'Hook hold', value: '78%+' },
          { label: 'Formats', value: '16:9 / 9:16' },
          { label: 'Frame rate', value: '60 fps' },
        ],
      },
    },
    {
      id: 'neo-calcutta-ai',
      category: 'ai-visuals',
      categoryLabel: 'AI visuals',
      year: '2026',
      layout: 'compact',
      title: 'Neo-Calcutta Visual Campaign',
      excerpt:
        'AI-assisted concept art and hybrid art direction reimagining architectural atmospheres with editorial typography and custom lighting control.',
      mediaImage: '',
      visualKind: 'ai-campaign',
      tags: ['AI concept art', 'Art direction', 'Campaign'],
      caseStudy: {
        summary:
          'An art-directed visual campaign exploring architectural storytelling through controlled generative workflows paired with manual graphic finishing.',
        challenge:
          'Move beyond generic one-prompt AI outputs by maintaining cohesive lighting, lens language, palette discipline, and typographic polish across an entire series.',
        approach:
          'Built multi-stage reference boards, iterative style-locked AI concept passes, manual retouching and compositing, and editorial poster framing.',
        outcomes: [
          { label: 'Concept frames', value: '24 stills' },
          { label: 'Style match', value: '100% unified' },
          { label: 'Pipeline', value: 'AI + manual' },
        ],
      },
    },
    {
      id: 'creator-thumbnail-system',
      category: 'graphic-design',
      categoryLabel: 'Graphic design',
      year: '2025',
      layout: 'wide',
      title: 'Creator Thumbnail & Social Grid Kit',
      excerpt:
        'YouTube thumbnail architecture, bold typographic framing, and repeatable channel branding designed for instant clarity on mobile feeds.',
      mediaImage: '',
      visualKind: 'graphic-thumbnails',
      tags: ['Thumbnails', 'Social media systems', 'Visual hierarchy'],
      caseStudy: {
        summary:
          'A conversion-focused visual packaging system for digital creators, pairing crisp focal cutouts with restrained contrast and instant mobile readability.',
        challenge:
          'Stand out in crowded video feeds without resorting to cluttered clickbait graphics, while giving the channel a distinctive editorial signature.',
        approach:
          'Tested focal contrast at mobile feed scale, built 3-word headline rules, color-coded series templates, and delivered editable master files.',
        outcomes: [
          { label: 'Avg. CTR lift', value: '+34%' },
          { label: 'Templates', value: '18 masters' },
          { label: 'Legibility', value: 'Mobile-first' },
        ],
      },
    },
    {
      id: 'product-launch-film',
      category: 'video-production',
      categoryLabel: 'Video production',
      year: '2025',
      layout: 'wide',
      title: 'Launch Film & Title Sequence',
      excerpt:
        'Commercial product cut blending crisp editorial pacing, bespoke animated UI callouts, and tactile sound-driven transitions.',
      mediaImage: '',
      visualKind: 'video-film',
      tags: ['Commercial cuts', 'Title sequences', 'Color & rhythm'],
      caseStudy: {
        summary:
          'A 60-second flagship launch cut and title package engineered to showcase product detail with editorial restraint and clear momentum.',
        challenge:
          'Communicate complex visual storytelling cleanly within a single minute without overwhelming viewers with heavy effects or stock templates.',
        approach:
          'Directed storyboards, custom geometric motion transitions, precision typographic supers, and clean master deliverables for web and social.',
        outcomes: [
          { label: 'Runtime', value: '1:00 cut' },
          { label: 'Cutdowns', value: '6 social edits' },
          { label: 'Delivery', value: '4K master' },
        ],
      },
    },
    {
      id: 'hybrid-ai-lookbook',
      category: 'ai-visuals',
      categoryLabel: 'AI visuals',
      year: '2026',
      layout: 'compact',
      title: 'Synthetic Editorial — Hybrid Direction',
      excerpt:
        'Visual campaign series pairing AI-assisted imagery with graphic layout systems, art-directed color grading, and motion-ready stills.',
      mediaImage: '',
      visualKind: 'ai-editorial',
      tags: ['Visual campaigns', 'AI visual design', 'Art direction'],
      caseStudy: {
        summary:
          'A hybrid campaign toolkit enabling fast pre-visualization, mood-consistent key visuals, and smooth handoff into motion reels and graphic collateral.',
        challenge:
          'Help lean brands produce cinema-grade campaign visuals on tight timelines without losing human creative taste or typographic rigor.',
        approach:
          'Combined structured AI exploration with manual art direction, custom color alignment, grain finishing, and grid-locked poster composition.',
        outcomes: [
          { label: 'Pre-vis speed', value: '5× faster' },
          { label: 'Campaign pack', value: '16 key visuals' },
          { label: 'Direction', value: 'End-to-end' },
        ],
      },
    },
  ],

  services: [
    {
      title: 'Graphic design',
      capabilities: 'Brand identity, presentations, posters, social media systems, thumbnails',
      description:
        'Distinctive brand identities, clean presentations, posters, repeatable social media systems, and thumbnails crafted for sharp hierarchy and real-world clarity.',
    },
    {
      title: 'Video production',
      capabilities: 'Video editing, motion graphics, reels, commercial cuts',
      description:
        'Rhythmic video editing, custom motion graphics, high-retention social reels, and polished commercial cuts designed to hold attention from the first frame.',
    },
    {
      title: 'AI-assisted visual design',
      capabilities: 'Concept art, hybrid compositing, visual campaigns',
      description:
        'Art-directed concept art, manual retouching and compositing over generative passes, and cohesive visual campaigns with disciplined editorial taste.',
    },
  ],

  contact: {
    formEndpoint: '',
    serviceOptions: ['Graphic design', 'Video production', 'AI-assisted visual design'],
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
