import type { Content } from './pt'

/** English content — mirrors the structure of `pt.ts`. */
export const en: Content = {
  lang: 'en',

  nav: {
    about: 'About',
    units: 'Units',
    solutions: 'Solutions',
    projects: 'Projects',
    contact: 'Contact',
    cta: 'Book a presentation',
    menu: 'Menu',
    close: 'Close',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to content',
    language: 'Language',
    home: 'TERA — home',
    primary: 'Main navigation',
    menuLead: 'An ecosystem of technology, development and creativity.',
    menuContact: 'Talk to TERA',
  },

  intro: { skip: 'Skip intro' },

  hero: {
    eyebrow: 'Tech Company · Fortaleza, Brazil',
    title: ['Technology that', 'turns *ideas*', 'into reality.'],
    description:
      'We connect technology, creativity and development to create solutions, develop products and turn possibilities into reality.',
    cta: 'Book a presentation',
    secondary: 'Explore the ecosystem',
    scroll: 'Scroll to explore',
    sceneLabel: 'Abstract three-dimensional sculpture in metal and glass that reacts to cursor movement.',
  },

  manifesto: {
    label: 'Manifesto',
    paragraphs: [
      'We believe every great transformation begins with an *idea*.',
      'It is *technology* that lets us explore it. *Creativity* that opens new paths. And the ability to *develop* that turns possibilities into reality.',
      'At TERA, we connect knowledge, innovation and creation to develop solutions, build products and explore *new frontiers*.',
      'We do not simply follow evolution. We seek to take part in *what comes next*.',
    ],
    closing: ['The future does not happen by chance.', 'It is *built*.'],
  },

  ecosystem: {
    label: 'TERA Ecosystem',
    title: 'Three units. *One* shared essence.',
    intro:
      'TERA is born as an ecosystem: units with their own skills and personalities, connected by the same technological and creative vision.',
    competencies: 'Capabilities',
    applications: 'Possible applications',
    relation: 'Within the ecosystem',
    unitCta: 'See solutions',
    units: [
      {
        id: 'lab',
        index: '01',
        name: 'LAB',
        signature: 'Where ideas take shape.',
        description:
          'TERA’s technology, development and digital fabrication unit. A space for engineering and experimentation where software, prototyping and fabrication meet to bring projects off the page.',
        competencies: [
          'Software development',
          'Custom technology solutions',
          '3D printing and digital fabrication',
          'Prototyping of physical projects',
        ],
        applications: [
          'Tailor-made systems and tools for companies',
          'Functional prototypes and validation parts',
          'Corporate gifts and special projects for events',
        ],
        relation:
          'LAB develops the technologies and solutions that can be applied to KIDS and STUDIO products.',
        sceneLabel: 'Geometric structure of metallic blocks that expands and reassembles.',
      },
      {
        id: 'kids',
        index: '02',
        name: 'KIDS',
        signature: 'Technology to imagine with.',
        description:
          'The unit dedicated to creating technological and creative products for children. A development front that treats discovery, imagination and play with the same rigor as a technology project.',
        competencies: [
          'Technological and interactive toys',
          'Creative games',
          'Educational products',
          'Bridging the physical and the digital',
        ],
        applications: [
          'Objects that invite children to build, test and invent',
          'Experiences that combine physical products and digital content',
          'Children’s accessories with innovative concepts',
        ],
        relation:
          'KIDS turns technology and creativity into experiences and products designed for children.',
        sceneLabel: 'Playful, colorful shapes that float and react to touch.',
      },
      {
        id: 'studio',
        index: '03',
        name: 'STUDIO',
        signature: 'From concept to product.',
        description:
          'The unit focused on developing, curating and bringing products to market. A design and strategy perspective that follows the full cycle: from researching opportunities to positioning and presentation.',
        competencies: [
          'Development of original products',
          'Opportunity research and validation',
          'Curation of selected products',
          'Brand building and positioning',
        ],
        applications: [
          'Product lines with their own identity',
          'Presentation and sales strategies',
          'Presence in digital channels and marketplaces',
        ],
        relation: 'STUDIO connects development, curation, positioning and commercialization.',
        sceneLabel: 'Minimalist object on a pedestal, lit like a design piece.',
      },
    ],
  },

  solutions: {
    label: 'Solutions',
    title: 'Capabilities to *build* what comes next.',
    intro:
      'Each unit brings together complementary skills. Together, they take an idea from the first sketch to a solution, an object or a product.',
    tabs: 'Solutions by unit',
    capabilities: 'Capabilities',
    applications: 'Application examples',
    note:
      'The fronts presented here reflect the skills and vision of the TERA ecosystem. Availability is aligned case by case — talk to us about your project.',
    cta: 'Talk about a project',
    units: [
      {
        id: 'lab',
        impact: 'Engineering, software and fabrication in a single flow.',
        description:
          'LAB combines software development and digital fabrication to create tailor-made solutions — from the system that organizes an operation to the object that embodies a brand.',
        capabilities: [
          'Software development',
          'Custom technology solutions',
          '3D printing and digital fabrication',
          'Prototyping',
          'Corporate gifts',
          'Custom products',
          'Special projects and events',
        ],
        applications: [
          'A digital tool built for a specific process in your company',
          'A physical prototype to test shape, fit and use before production',
          'A series of exclusive gifts designed from the brand’s identity',
          'Special pieces and activations for events and institutional initiatives',
        ],
      },
      {
        id: 'kids',
        impact: 'Products that treat curiosity as raw material.',
        description:
          'KIDS develops products that bring children closer to technology through creativity: objects to build, explore and imagine with, crafted with design and engineering care.',
        capabilities: [
          'Technological products for children',
          'Toys and creative experiences',
          'Educational and interactive products',
          'Product development connecting technology and creativity',
        ],
        applications: [
          'A building toy that connects to a digital experience',
          'A creative game to explore shapes, colors and logic',
          'An educational object developed with schools or brands',
        ],
      },
      {
        id: 'studio',
        impact: 'From development to storefront, with intent at every step.',
        description:
          'STUDIO looks after a product’s cycle: it identifies opportunities, develops, selects, positions and presents — with an editorial eye on how each product reaches the world.',
        capabilities: [
          'Development of original products',
          'Curation of selected products',
          'Product research and validation',
          'Strategy and positioning',
          'Sales in digital channels and marketplaces',
        ],
        applications: [
          'An original line of objects with its own identity and narrative',
          'Validating a product opportunity before investing',
          'Positioning and presenting a product for digital channels',
        ],
      },
    ],
  },

  projects: {
    label: 'Projects',
    title: 'Studies and *concepts* in development.',
    intro:
      'A selection of explorations from the TERA ecosystem. Each project clearly states its stage: delivered, prototype or concept.',
    disclaimer:
      'Every project in this selection is a concept: studies and development proposals, not commercially available products.',
    filter: 'Filter projects by unit',
    all: 'All',
    open: 'View details',
    empty: 'No projects in this unit yet.',
    status: {
      executed: 'Delivered project',
      prototype: 'Prototype',
      concept: 'Concept',
    },
    statusHelp: {
      executed: 'Actually developed or delivered.',
      prototype: 'Experiment in testing stage, not yet available as a product.',
      concept: 'Study or proposal, not yet presented as a commercially available product.',
    },
    modal: {
      unit: 'Unit',
      status: 'Status',
      context: 'Context',
      challenge: 'Challenge',
      solution: 'Proposal',
      technical: 'Technical approach under study',
      applications: 'Possible applications',
      close: 'Close project',
      cta: 'Talk about a similar idea',
    },
    items: [
      {
        id: 'modulo-origem',
        unit: 'lab',
        status: 'concept',
        title: 'Origin Module',
        tagline: 'A modular system to go from file to object.',
        context:
          'An internal study on bringing software development and digital fabrication together in a single workflow.',
        challenge:
          'Shortening the distance between an idea described in a conversation and the first physical prototype you can hold and evaluate.',
        solution:
          'A platform concept in modules: a digital layer that organizes requirements and variations, and a physical layer of standardized parts that speed up prototyping.',
        technical: [
          'Parametric modeling of components',
          'Standardized joints for 3D printing',
          'Web interface to configure variations',
        ],
        applications: ['Rapid prototyping for companies', 'Product validation kits', 'Tailor-made special projects'],
      },
      {
        id: 'serie-limiar',
        unit: 'lab',
        status: 'concept',
        title: 'Threshold Series',
        tagline: 'Corporate objects generated from a brand’s identity.',
        context: 'An exploration of corporate gifts as exclusive design pieces rather than catalog items.',
        challenge:
          'Creating objects that carry a brand’s identity in their very shape — not just in an applied logo.',
        solution:
          'A series concept in which curves, proportions and textures derive from brand parameters, resulting in pieces unique to each company.',
        technical: [
          'Parameter-driven form generation',
          'Small-batch digital fabrication',
          'Matte and translucent finishes',
        ],
        applications: ['Exclusive corporate gifts', 'Pieces for events and launches', 'Institutional presents'],
      },
      {
        id: 'blocos-vivos',
        unit: 'kids',
        status: 'concept',
        title: 'Living Blocks',
        tagline: 'Building pieces whose story continues in a digital experience.',
        context:
          'A study on integrating physical play and digital experiences without replacing one with the other.',
        challenge:
          'Using technology to expand a child’s imagination — not to hold their attention on a screen.',
        solution:
          'A concept of interlocking blocks whose constructions can be recognized by a companion digital experience that suggests new building challenges.',
        technical: [
          'Square-block interlocking system',
          'Piece identification by visual pattern',
          'Companion digital experience',
        ],
        applications: ['Construction toys', 'Creative group activities', 'Projects with schools'],
      },
      {
        id: 'atlas-de-bolso',
        unit: 'kids',
        status: 'concept',
        title: 'Pocket Atlas',
        tagline: 'A discovery object for exploring the world around you.',
        context:
          'A proposal for an educational product that encourages children to observe and record what they find day to day.',
        challenge:
          'Turning curiosity into habit: giving children a simple, beautiful and durable instrument to investigate with.',
        solution:
          'A concept for a compact kit with interchangeable parts — lenses, gauges and challenge cards — rearranged for each expedition.',
        technical: [
          'Interchangeable components',
          'Safe, durable materials under study',
          'Activity cards in themed series',
        ],
        applications: ['Educational products', 'Family experiences', 'Initiatives with educational institutions'],
      },
      {
        id: 'linha-zero',
        unit: 'studio',
        status: 'concept',
        title: 'Line Zero',
        tagline: 'A first original line of objects for the work desk.',
        context: 'A study of an in-house collection that translates TERA’s language into everyday objects.',
        challenge:
          'Designing products that work as design pieces and, at the same time, make sense as an offer in digital channels.',
        solution:
          'A concept for a lean collection, with few pieces, restrained materials and a single visual narrative from packaging to storefront.',
        technical: [
          'Product and packaging design',
          'Research into materials and finishes',
          'Feasibility study for small batches',
        ],
        applications: ['Original products', 'Limited editions', 'Brand collaborations'],
      },
      {
        id: 'vitrine-editorial',
        unit: 'studio',
        status: 'concept',
        title: 'Editorial Showcase',
        tagline: 'A method for presenting products as stories.',
        context:
          'An exploration of how positioning and presentation change a product’s perceived value in digital channels.',
        challenge: 'Moving away from price comparison and building desire through image, text and context.',
        solution:
          'A concept for a presentation system — image direction, page structure and tone of voice — applicable to different products and marketplaces.',
        technical: [
          'Image and composition guidelines',
          'Content structure for product pages',
          'Curation and positioning criteria',
        ],
        applications: ['Product launches', 'Repositioning of product lines', 'Marketplace presence'],
      },
    ],
  },

  about: {
    label: 'About TERA',
    title: 'A company made to *build* possibilities.',
    paragraphs: [
      'TERA is a Tech Company that connects technology, creativity, development and fabrication to turn ideas into solutions and products.',
      'We were born with an ecosystem vision: units with their own skills, linked by the same essence. What one develops, another expands — and new possibilities emerge from that connection.',
      'We measure our work not only by what we deliver, but by what it makes possible next.',
    ],
    pillars: [
      {
        title: 'Vision',
        text: 'To actively take part in what comes next, rather than simply follow evolution.',
      },
      {
        title: 'Technology + creativity',
        text: 'To treat engineering and imagination as parts of the same creative process.',
      },
      {
        title: 'Ecosystem',
        text: 'Three distinct units, one shared structure and one way of thinking.',
      },
      {
        title: 'Ability to develop',
        text: 'To take ideas from concept to form: software, objects, products and experiences.',
      },
    ],
    closing: 'TERA — Technology that turns ideas into reality.',
  },

  contact: {
    label: 'Contact',
    title: 'Every great idea starts with a *conversation*.',
    text: 'Want to develop a solution, create a product or explore new possibilities with TERA? Tell us a little about your project.',
    emailLabel: 'Or write directly to',
    whatsappLabel: 'Or message us on WhatsApp',
    sceneLabel: 'Rings of glass and metal slowly rotating.',
  },

  form: {
    title: 'Book a presentation',
    progress: 'Step {current} of {total}',
    steps: ['About you', 'Interest', 'Project', 'Review'],
    stepIntro: [
      'To begin, who are you?',
      'Which areas interest your company? Select one or more.',
      'Tell us a little about what you need.',
      'Review your information before sending.',
    ],
    fields: {
      name: 'Full name',
      company: 'Company',
      email: 'Work email',
      phone: 'Phone / WhatsApp',
      interests: 'Areas of interest',
      description: 'Describe your need',
      extra: 'Additional relevant information',
    },
    placeholders: {
      name: 'What should we call you?',
      company: 'Company name',
      email: 'you@company.com',
      phone: '+55 85 90000-0000',
      description: 'What would you like to develop, create or solve?',
      extra: 'Deadlines, references, project context…',
    },
    optional: 'optional',
    interests: {
      software: 'Software development and technology solutions',
      printing: '3D printing and digital fabrication',
      gifts: 'Corporate gifts and custom products',
      product: 'Product development',
      kids: 'TERA Kids products and projects',
      partnership: 'Commercial and strategic partnerships',
      other: 'Other subjects',
    },
    errors: {
      required: 'Please fill in this field.',
      short: 'Please write a little more so we can understand.',
      long: 'This text exceeds the allowed length.',
      email: 'Enter a valid email, such as you@company.com.',
      phone: 'Enter a valid phone number, including area code.',
      select: 'Select at least one area of interest.',
      consent: 'You need to agree before sending the request.',
    },
    errorSummary: 'Review the highlighted fields to continue.',
    back: 'Back',
    next: 'Continue',
    submit: 'Send request',
    sending: 'Sending…',
    edit: 'Edit',
    empty: 'Not provided',
    honeypot: 'Do not fill in this field',
    privacyNotice:
      'We use your data only to reply to this request and arrange the presentation. Learn more in our',
    privacyLink: 'Privacy Policy',
    consent: 'I agree to the use of my data so TERA can contact me about this request.',
    success: {
      title: 'Thank you for your interest in TERA!',
      text: 'We have received your request. Our team will get in touch shortly to better understand your needs and arrange a presentation.',
      again: 'Send another request',
    },
    failure: {
      title: 'We could not send it right now.',
      text: 'Please try again in a moment or write directly to',
      retry: 'Try again',
    },
  },

  footer: {
    tagline: 'Technology that turns ideas into reality.',
    institutional: 'Company',
    units: 'Units',
    contact: 'Contact',
    legal: 'Privacy and legal information',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    preferences: 'Cookie preferences',
    rights: 'All rights reserved.',
    location: 'Fortaleza, Ceará — Brazil',
    socialLabel: 'TERA on {name} (opens in a new tab)',
    backToTop: 'Back to top',
  },

  cookies: {
    title: 'Your privacy',
    text: 'We use strictly necessary cookies to make the site work and, with your permission, analytics cookies to understand how it is used.',
    accept: 'Accept all',
    reject: 'Reject optional',
    customize: 'Customize',
    save: 'Save preferences',
    policy: 'Cookie Policy',
    essential: {
      title: 'Strictly necessary',
      text: 'Store your cookie choice and basic browsing preferences. They cannot be disabled.',
      always: 'Always active',
    },
    analytics: {
      title: 'Analytics',
      text: 'Google Analytics 4: aggregated metrics on visits, sections viewed and form usage.',
    },
  },

  legalPage: {
    back: 'Back to the site',
    updated: 'Last updated',
  },

  notFound: {
    code: 'Error 404',
    title: 'This piece is out of place.',
    text: 'The page you are looking for does not exist or has been moved. The rest of the ecosystem is still in place.',
    cta: 'Back to home',
    links: 'Or continue to',
    illustration: 'The number 404 built from blocks, with one green block loose and out of place.',
  },
}
