/**
 * Authentic Portfolio Data — Source of Truth for Temperate Okhiria (T. Okhiria)
 * All projects, services, skills, and contact details are strictly authentic.
 * Zero invented clients, testimonials, statistics, or experience.
 */

export const SITE_META = {
  brand: 'T. Okhiria',
  fullName: 'Temperate E. Okhiria',
  role: 'WordPress Designer & Front-End Developer',
  location: 'Lagos, Nigeria (WAT · UTC+1)',
  email: 'otemperate@gmail.com',
  whatsappDisplay: '+234 803 549 8494',
  whatsappUrl: 'https://wa.me/2348035498494',
  linkedinUrl: 'https://www.linkedin.com/in/temperate-okhiria-bb332926b/',
  githubUrl: 'https://github.com/TemTechnology',
  siteUrl: 'https://tokhiria.vercel.app',
  portraitImage: '/images/Temperate-img.png',
  generatedAssets: {
    heroCharacter: '/src/assets/images/hero_dev_character_1796388090987.jpg',
    aboutStudio: '/src/assets/images/about_studio_workspace_1796388092239.jpg',
    automationHub: '/src/assets/images/tech_automation_hub_3d_1796389563734.jpg',
    serviceArchitecture: '/src/assets/images/tech_web_architecture_3d_1796389563903.jpg',
    serviceCommerceLms: '/src/assets/images/service_commerce_lms_1796388093194.jpg',
    craftProcess: '/src/assets/images/craft_process_3d_1796388094567.jpg',
    saasBlueprintMesh: '/src/assets/images/saas_blueprint_mesh_1796395272696.jpg',
    saasTopologyGrid: '/src/assets/images/saas_topology_grid_1796395274274.jpg',
    saasLightArchitectural: '/src/assets/images/saas_light_architectural_1796395274385.jpg'
  }
};

export const SERVICES = [
  {
    slug: 'business-websites',
    index: '01',
    title: 'WordPress Business Website Development',
    shortTitle: 'Business Websites',
    selectValue: 'WordPress Business Website Development',
    tagline: 'Complete corporate and service websites built to establish credibility and turn visitors into direct inquiries.',
    heroVisual: SITE_META.generatedAssets.serviceArchitecture,
    heroAlt: '3D studio illustration of modular WordPress business website layout blocks',
    introduction:
      'Your business website is often the first formal checkpoint for prospective clients, partners, and hiring stakeholders. I plan, structure, and build complete WordPress business websites engineered for clarity, fast mobile loading, and straightforward content updates by your team.',
    problemsSolved: [
      'Unstructured websites where visitors struggle to understand what the business actually offers.',
      'Slow, bloated WordPress templates that perform poorly on Nigerian and international mobile networks.',
      'Missing lead capture pathways, broken contact forms, or disconnected domain and business email setups.'
    ],
    offerings: [
      'Information architecture and page-by-page layout planning before development starts',
      'Custom responsive WordPress builds for desktop, tablet, and mobile screens',
      'Lead capture forms, validation, and direct WhatsApp inquiry integration',
      'XAMPP local development to live server migration, DNS configuration, SSL, and business email setup',
      'On-page SEO hygiene, semantic HTML structure, and post-launch team walkthrough'
    ],
    technologies: ['WordPress', 'Elementor Pro', 'HTML5', 'CSS3', 'JavaScript', 'XAMPP / cPanel', 'SSL & DNS'],
    relatedProjectSlugs: ['idea-vector-hq', 'green-garden-services', 'ghsei']
  },
  {
    slug: 'custom-themes',
    index: '02',
    title: 'Custom WordPress Theme Development',
    shortTitle: 'Custom Themes & PHP',
    selectValue: 'Custom WordPress Theme Development',
    tagline: 'Bespoke PHP templates, Custom Post Types, and ACF workflows for organizations outgrowing generic themes.',
    heroVisual: SITE_META.generatedAssets.aboutStudio,
    heroAlt: '3D studio workstation illustrating custom WordPress theme engineering and layered templates',
    introduction:
      'When off-the-shelf themes and heavy page builders start getting in the way of structured content or custom logic, a custom WordPress theme keeps your codebase lean, predictable, and easy to maintain.',
    problemsSolved: [
      'Generic multipurpose themes loaded with unused scripts, conflicting plugins, and fragile updates.',
      'Rigid post layouts that make publishing structured programs, courses, or directories awkward for staff.',
      'Custom business rules—such as verification lookups or specialized directories—that standard plugins cannot handle cleanly.'
    ],
    offerings: [
      'Bespoke WordPress theme templates written cleanly in PHP, HTML5, CSS3, and ES6+ JavaScript',
      'Custom Post Types (CPT) and taxonomies tailored to your organization’s real content structure',
      'Advanced Custom Fields (ACF) editorial interfaces so staff update content without breaking layouts',
      'Custom PHP functionality such as verification tools and structured query endpoints',
      'Clean separation between theme presentation and editorial data'
    ],
    technologies: ['WordPress', 'PHP', 'Custom Post Types', 'Advanced Custom Fields (ACF)', 'HTML5', 'CSS3', 'JavaScript'],
    relatedProjectSlugs: ['ghsei', 'idea-vector-academy', 'idea-vector-hq']
  },
  {
    slug: 'elementor-pro',
    index: '03',
    title: 'Elementor Pro Website Design',
    shortTitle: 'Elementor Pro Design',
    selectValue: 'Elementor Pro Website Design',
    tagline: 'Pixel-accurate, reusable Elementor Pro design systems built with disciplined typography and clean mobile breakpoints.',
    heroVisual: SITE_META.generatedAssets.serviceArchitecture,
    heroAlt: '3D editorial illustration of responsive desktop and mobile design modules',
    introduction:
      'Elementor Pro can deliver strong visual polish when engineered with discipline. Instead of messy one-off sections, I build structured global design systems, reusable templates, and tuned mobile layouts your team can safely edit.',
    problemsSolved: [
      'Inconsistent spacing, mismatched fonts, and broken tablet/mobile views from ad-hoc page building.',
      'Teams afraid to edit their own website because every page uses different inline styles.',
      'Oversized imagery and nested containers slowing down first paint on mobile devices.'
    ],
    offerings: [
      'Global typography, color tokens, and reusable header, footer, and section templates',
      'Custom landing pages, service showcases, and conversion-focused inquiry funnels',
      'Careful desktop, laptop, tablet, and mobile breakpoint tuning',
      'Image optimization and lean container structure for snappy page loads',
      'Practical handover session showing your team how to publish safely'
    ],
    technologies: ['WordPress', 'Elementor Pro', 'Custom CSS', 'Responsive Breakpoints', 'On-Page SEO'],
    relatedProjectSlugs: ['idea-vector-hq', 'kids-edutab', 'green-garden-services']
  },
  {
    slug: 'ecommerce',
    index: '04',
    title: 'E-Commerce Development',
    shortTitle: 'E-Commerce & WooCommerce',
    selectValue: 'E-Commerce Development',
    tagline: 'WooCommerce storefronts engineered for clear product discovery, mobile checkout, and local or global payments.',
    heroVisual: SITE_META.generatedAssets.serviceCommerceLms,
    heroAlt: '3D studio illustration of digital storefront, payment card, and package fulfillment',
    introduction:
      'Selling online requires trust at every step—from browsing categories on a phone to completing payment without confusion. I build WooCommerce storefronts and marketplace catalogs structured for real shoppers in Nigeria and internationally.',
    problemsSolved: [
      'Confusing product catalogs where customers cannot compare options or find key specifications.',
      'Checkout friction or untested payment gateway configurations leading to abandoned orders.',
      'Unorganized product listings and inconsistent visual presentation across store pages.'
    ],
    offerings: [
      'WooCommerce storefront architecture, category hierarchy, and clean product page layouts',
      'Nigerian (Paystack, Flutterwave) and international payment gateway configuration and testing',
      'Shipping zone rules, cart flow refinement, and customer order notification emails',
      'Product catalog structuring, variable product setup, and clean product graphics preparation',
      'Optional WhatsApp order assistance alongside standard checkout'
    ],
    technologies: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Paystack / Flutterwave', 'CorelDraw'],
    relatedProjectSlugs: ['kids-edutab', 'abeytrust-marketplace', 'vn-marketplace']
  },
  {
    slug: 'website-redesign',
    index: '05',
    title: 'Website Redesign & Customization',
    shortTitle: 'Redesign & Customization',
    selectValue: 'Website Redesign and Customization',
    tagline: 'Upgrading dated or underperforming sites with stronger visual hierarchy, mobile usability, and safe staging.',
    heroVisual: SITE_META.generatedAssets.craftProcess,
    heroAlt: '3D illustration of wireframe blueprint evolving into a modern responsive browser layout',
    introduction:
      'Many organizations already have a live website that no longer reflects their credibility or struggles on mobile. I audit what exists, preserve valuable content and SEO paths, and rebuild the interface cleanly in staging before switchover.',
    problemsSolved: [
      'Dated layouts that make an established organization look unprofessional to new clients or partners.',
      'Cluttered navigation and weak visual hierarchy burying the organization’s primary calls to action.',
      'Risk of breaking a live website while trying to overhaul design and plugins in production.'
    ],
    offerings: [
      'Audit of existing page structure, navigation bottlenecks, and mobile responsiveness issues',
      'Visual hierarchy and layout modernization aligned with your brand identity',
      'On-page SEO hygiene, semantic headings, and asset speed optimization',
      'Safe local (XAMPP) or staging build workflow prior to live deployment',
      'Clean SSL, redirects, and post-switchover verification'
    ],
    technologies: ['WordPress', 'Elementor Pro', 'Custom CSS', 'HTML5', 'XAMPP Staging', 'On-Page SEO'],
    relatedProjectSlugs: ['green-garden-services', 'idea-vector-hq', 'ghsei']
  },
  {
    slug: 'lms-academy',
    index: '06',
    title: 'LMS & Online Academy Development',
    shortTitle: 'LMS & Online Academies',
    selectValue: 'LMS and Online Academy Development',
    tagline: 'Structured WordPress learning platforms enabling training providers to publish courses and enroll learners cleanly.',
    heroVisual: SITE_META.generatedAssets.serviceCommerceLms,
    heroAlt: '3D illustration representing structured online courses and digital learning modules',
    introduction:
      'Training organizations and academies need more than a generic blog—they need structured course catalogs, clear module and lesson progression, and distraction-free student views tailored to their brand.',
    problemsSolved: [
      'Generic LMS templates that feel clunky or disconnected from the academy’s brand identity.',
      'Confusing course navigation that makes enrolling or moving between modules frustrating for learners.',
      'Rigid plugin styling that requires custom PHP and CSS work to deliver a cohesive student experience.'
    ],
    offerings: [
      'Course catalog, curriculum module, and lesson page layout architecture',
      'Custom WordPress theme integration in PHP, HTML, CSS, and JavaScript',
      'Student registration, access control, and enrollment workflow setup',
      'Payment integration for paid courses or cohort programs',
      'Responsive reading and video lesson interfaces optimized for mobile and desktop learners'
    ],
    technologies: ['WordPress', 'WordPress LMS', 'Custom Theme', 'PHP', 'HTML5 / CSS3', 'JavaScript'],
    relatedProjectSlugs: ['idea-vector-academy', 'ghsei', 'shoziq-connect']
  }
];

export const PROJECTS = [
  {
    slug: 'ghsei',
    title: 'Global Help Initiative (GHSEI)',
    category: 'client',
    categoryLabel: 'Completed Client Project',
    typeLabel: 'Nonprofit Website',
    year: '2026',
    role: 'Designer & Developer',
    stackKeys: ['wordpress', 'custom-php'],
    technologies: ['WordPress', 'ACF', 'Custom Post Types', 'Custom PHP', 'SSL'],
    keywords: ['nonprofit', 'ngo', 'training', 'csr', 'certificate verification', 'acf', 'cpt', 'php'],
    liveUrl: 'https://globalhelpinitiative.org',
    liveLabel: 'Visit globalhelpinitiative.org',
    featuredOnHome: true,
    coverImage: '/images/home hero.png',
    coverAlt: 'Global Help Initiative (GHSEI) nonprofit website homepage screenshot',
    summary:
      'Full website for a Nigerian nonprofit organization featuring training programs, CSR initiatives, structured community content, and a custom PHP certificate verification system built from scratch.',
    overview:
      'Global Help Initiative (GHSEI) required an authoritative, trustworthy digital home to communicate its training programs, corporate social responsibility (CSR) initiatives, and community empowerment work while enabling employers and institutions to verify participant certificates directly online.',
    background:
      'GHSEI operates training and empowerment programs in Nigeria and needed a web platform that serves both prospective partners and program graduates. Their previous workflow lacked a unified web presence and had no self-service mechanism for third parties to verify issued certificates.',
    problem:
      'Off-the-shelf nonprofit themes were too rigid for GHSEI’s mix of training programs, CSR stories, and structured verification records. The organization also needed an editorial backend their team could update easily without accidentally breaking page layouts, plus a custom certificate verification tool built without bloated third-party plugins.',
    process: [
      'Mapped the information architecture across programs, CSR partnerships, organizational overview, and verification workflows.',
      'Structured WordPress content cleanly using Custom Post Types (CPT) and Advanced Custom Fields (ACF) so staff publish updates in dedicated fields.',
      'Engineered a custom PHP certificate verification system from scratch integrated cleanly into the WordPress theme.',
      'Refined responsive layouts across mobile and desktop screens, configured SSL, and deployed the live production site.'
    ],
    screenshots: [
      {
        src: '/images/home hero.png',
        caption: 'GHSEI live homepage hero presenting nonprofit mission, training programs, and direct action pathways.'
      }
    ],
    outcome:
      'Delivered a live, SSL-secured WordPress platform at globalhelpinitiative.org with structured ACF/CPT editorial management and a working custom PHP certificate verification system in production.'
  },
  {
    slug: 'shoziq-connect',
    title: 'Shoziq Connect',
    category: 'product',
    categoryLabel: 'Personal Product · Phase 1 Live',
    typeLabel: 'Entertainment Marketplace',
    year: '2026',
    role: 'Founder & Developer',
    stackKeys: ['react'],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Capacitor'],
    keywords: ['marketplace', 'entertainment', 'dj', 'musicians', 'producers', 'booking', 'whatsapp'],
    liveUrl: 'https://shoziq.vercel.app',
    liveLabel: 'Open shoziq.vercel.app',
    featuredOnHome: true,
    coverImage: '/images/shoziq-home.jpeg',
    coverAlt: 'Shoziq Connect entertainment marketplace live homepage screenshot',
    summary:
      'Platform connecting DJs, musicians, producers, MCs, and venues with clients booking event talent—featuring talent profiles, city-based search, admin approval, and direct WhatsApp booking.',
    overview:
      'Shoziq Connect is a self-initiated marketplace product built to bridge the gap between event organizers and creative talent—including DJs, musicians, producers, MCs, and event venues—through structured discovery and frictionless direct booking.',
    background:
      'Event planners and clients often rely on scattered social media threads to find available talent in a specific city, with no standardized way to review profiles or contact verified performers directly.',
    problem:
      'Needed a fast, mobile-friendly web application (and Capacitor-ready architecture) that supports public talent discovery by category and city, an admin moderation queue for onboarding profiles, and direct booking handoff via WhatsApp without unnecessary checkout complexity in Phase 1.',
    process: [
      'Designed the core product flows around three user roles: event clients searching by city/category, talent onboarding profiles, and admin approval.',
      'Built the front-end application with React, Vite, and Tailwind CSS for fast loading and responsive mobile usability.',
      'Integrated Supabase for structured profile storage and admin moderation workflows, alongside Capacitor readiness.',
      'Implemented direct WhatsApp booking links on talent profiles and deployed Phase 1 live on Vercel.'
    ],
    screenshots: [
      {
        src: '/images/shoziq-home.jpeg',
        caption: 'Shoziq Connect live homepage showcasing talent categories, search, and event marketplace positioning.'
      }
    ],
    outcome:
      'Phase 1 is live at shoziq.vercel.app with city-based talent discovery, structured profiles, admin approval workflows, and direct WhatsApp booking active.'
  },
  {
    slug: 'idea-vector-academy',
    title: 'Idea Vector Academy',
    category: 'development',
    categoryLabel: 'In Development · Live Staging',
    typeLabel: 'WordPress LMS & Custom Theme',
    year: 'Active Build',
    role: 'Custom Theme & LMS Developer',
    stackKeys: ['wordpress', 'custom-php', 'lms'],
    technologies: ['WordPress', 'Custom Theme', 'PHP', 'HTML5 / CSS3', 'JavaScript', 'LMS Integration'],
    keywords: ['lms', 'online academy', 'courses', 'custom theme', 'php', 'enrollment', 'corporate training'],
    liveUrl: 'https://dev.ideavectorhq.com/',
    liveLabel: 'Visit dev.ideavectorhq.com',
    featuredOnHome: true,
    coverImage: '/public/assets/aistudio/academy.ideavector_hq_ceb6a272.jpeg',
    coverAlt: 'Idea Vector Academy online learning platform staging site featuring course search, popular topics, and corporate training pathways',
    summary:
      'Online academy platform currently in active staging—combining a bespoke WordPress theme built in PHP with course search, structured topic discovery, corporate training pathways, and clean LMS navigation.',
    overview:
      'Idea Vector Academy (a division of Idea Vector HQ) is an active WordPress engineering build creating an online learning platform backed by a custom-coded PHP theme and structured LMS course delivery.',
    background:
      'Built as the dedicated learning arm alongside Idea Vector HQ, the academy requires a cohesive brand experience across course discovery, corporate training pathways, instructor pages, and student lesson views rather than relying on generic LMS styling.',
    problem:
      'Standard LMS plugins often impose fragmented, heavily styled templates that clash with the primary brand and slow down page rendering. The platform needed bespoke WordPress theme templates that keep course search, hierarchies, and student workflows intuitive and lightweight.',
    process: [
      'Defined the course catalog structure, popular topic filters, corporate training flows, and student onboarding journeys.',
      'Developing custom WordPress theme templates in PHP, HTML5, CSS3, and vanilla JavaScript tailored specifically to the LMS data model.',
      'Styling course search bars, enrollment pages, progress indicators, and lesson interfaces for clarity across desktop and mobile learners.'
    ],
    screenshots: [
      {
        src: '/public/assets/aistudio/academy.ideavector_hq_ceb6a272.jpeg',
        caption: 'Idea Vector Academy live staging homepage at dev.ideavectorhq.com featuring course search, topic tags, and corporate training navigation.'
      }
    ],
    outcome:
      'Live staging environment active at dev.ideavectorhq.com with custom PHP theme templates, course search experience, and LMS curriculum integration underway ahead of full launch.'
  },
  {
    slug: 'green-garden-services',
    title: 'Green Garden Services',
    category: 'client',
    categoryLabel: 'Completed Client Project',
    typeLabel: 'Business Website',
    year: '2024',
    role: 'Designer & Developer',
    stackKeys: ['wordpress'],
    technologies: ['WordPress', 'Elementor', 'XAMPP Local Build', 'SSL', 'Business Email'],
    keywords: ['gardening', 'landscaping', 'business website', 'elementor', 'xampp', 'ssl'],
    liveUrl: null,
    liveLabel: null,
    featuredOnHome: false,
    coverImage: '/images/HOME.jpeg',
    coverAlt: 'Green Garden Services landscaping business website homepage screenshot',
    summary:
      'Full business website for a gardening and landscaping company—developed locally on XAMPP and deployed live with SSL and business email setup.',
    overview:
      'Green Garden Services needed a complete, approachable multi-page business website to showcase its landscaping and garden maintenance services, company story, past project gallery, and direct customer inquiry channels.',
    background:
      'As a service-oriented landscaping business, the client needed prospective residential and commercial customers to quickly understand available services, view completed garden transformations, and reach out with confidence.',
    problem:
      'The client had no structured web presence or professional business email, making it difficult to present services credibly online or capture organized quote requests.',
    process: [
      'Set up the full WordPress environment locally on XAMPP to design and test every page safely before deployment.',
      'Built dedicated pages for Home, About Us, Why Us, Services, Projects Gallery, and Contact Us using WordPress and Elementor.',
      'Structured clear service breakdowns and project photography layouts tailored for mobile and desktop browsing.',
      'Migrated the build from local XAMPP to live hosting, configured SSL security, and set up professional business email.'
    ],
    screenshots: [
      { src: '/images/HOME.jpeg', caption: 'Green Garden Services homepage hero and primary service introduction.' },
      { src: '/images/our services.jpeg', caption: 'Structured Services page detailing landscaping and maintenance offerings.' },
      { src: '/images/about-us.jpeg', caption: 'About Us page presenting company mission and service values.' },
      { src: '/images/why-us.jpeg', caption: 'Why Choose Us section highlighting service reliability and care.' },
      { src: '/images/our-project.jpeg', caption: 'Projects gallery showcasing landscaping work.' },
      { src: '/images/contact-us.jpeg', caption: 'Contact page with inquiry form and direct contact information.' }
    ],
    outcome:
      'Successfully delivered a complete multi-page WordPress business website migrated cleanly from XAMPP to live hosting with SSL and business email configured.'
  },
  {
    slug: 'kids-edutab',
    title: 'Kids Edutab',
    category: 'client',
    categoryLabel: 'Completed Client Project',
    typeLabel: 'E-Commerce Website',
    year: '2026',
    role: 'WordPress Developer',
    stackKeys: ['wordpress', 'ecommerce'],
    technologies: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Responsive Checkout'],
    keywords: ['kids edutab', 'educational tablets', 'woocommerce', 'ecommerce', 'elementor pro', 'flash deals'],
    liveUrl: 'https://kidsedutab.com/',
    liveLabel: 'Visit kidsedutab.com',
    featuredOnHome: true,
    coverImage: '/public/assets/aistudio/kidsedu_c5fc6b74.jpeg',
    coverAlt: 'Kids Edutab live WooCommerce e-commerce storefront featuring category sidebar, educational tablet banner, and flash deals',
    summary:
      'Live WooCommerce storefront for educational tablets and smart learning devices—engineered with organized product categories, promotional flash-deal timers, and smooth mobile checkout.',
    overview:
      'Kids Edutab is a focused WooCommerce e-commerce storefront designed around parents, educators, and schools shopping for children’s educational tablets, laptops, smartphones, and learning accessories.',
    background:
      'Buying learning hardware for children involves evaluating device categories, age suitability, promotional offers, and clear specifications quickly before committing to an online purchase.',
    problem:
      'The storefront needed intuitive category navigation across multiple device lines, attention-grabbing promotional sections without store clutter, reliable mobile responsiveness, and seamless cart and checkout flows.',
    process: [
      'Structured WooCommerce product categories including Tablets, Smartphones, Laptops & Computers, iPhones, Samsung, and Accessories.',
      'Designed responsive storefront banners, category sidebar navigation, and Flash Deals blocks using Elementor Pro and WooCommerce.',
      'Configured cart, account, search, and checkout flows tested cleanly across desktop and mobile viewports.'
    ],
    screenshots: [
      {
        src: '/public/assets/aistudio/kidsedu_c5fc6b74.jpeg',
        caption: 'Kids Edutab live homepage at kidsedutab.com displaying device categories sidebar, promotional banner, and flash deals.'
      }
    ],
    outcome:
      'Launched live at kidsedutab.com with structured WooCommerce product discovery, flash-deal sections, and clean mobile checkout.'
  },
  {
    slug: 'idea-vector-hq',
    title: 'Idea Vector HQ',
    category: 'client',
    categoryLabel: 'Completed Client Project',
    typeLabel: 'Corporate Website',
    year: '2026',
    role: 'WordPress Developer',
    stackKeys: ['wordpress'],
    technologies: ['WordPress', 'Elementor Pro', 'Custom Layout', 'On-Page SEO'],
    keywords: ['corporate', 'business website', 'idea vector', 'elementor pro', 'seo', 'ecosystem'],
    liveUrl: 'https://ideavectorhq.com/',
    liveLabel: 'Visit ideavectorhq.com',
    featuredOnHome: true,
    coverImage: '/public/assets/aistudio/ideavectorhq_a9c2e078.jpeg',
    coverAlt: 'Idea Vector HQ live corporate website homepage featuring team hero and Transforming Ideas Into Reality positioning',
    summary:
      'Live corporate website for Idea Vector Limited structured around Business, Technology, Learning, and Execution—organizing services, ecosystem divisions, and direct client inquiries.',
    overview:
      'Idea Vector HQ (Idea Vector Limited) required a crisp corporate web presence that communicates its multidisciplinary positioning across Business, Technology, Learning, and Execution while routing inquiries clearly.',
    background:
      'As the parent organization overseeing advisory services and Idea Vector Academy, the corporate homepage needed authority, visual warmth, structured navigation across Our Services and Our Ecosystem, and fast access to direct phone and consultation triggers.',
    problem:
      'Multi-service technology and business consultancies often struggle with disorganized navigation that hides their broader ecosystem or makes initiating contact unnecessarily complicated.',
    process: [
      'Defined clear information architecture separating About, Our Services, Our Ecosystem, Insights, and Contact pathways.',
      'Built custom responsive layouts with Elementor Pro, branded diagonal visual framing, utility contact header, and disciplined typography.',
      'Applied on-page SEO fundamentals including semantic headings, structured metadata, and SSL production deployment.'
    ],
    screenshots: [
      {
        src: '/public/assets/aistudio/ideavectorhq_a9c2e078.jpeg',
        caption: 'Idea Vector HQ live website at ideavectorhq.com presenting corporate positioning, ecosystem navigation, and direct consultation triggers.'
      }
    ],
    outcome:
      'Launched live at ideavectorhq.com with clear corporate positioning, ecosystem navigation, and responsive inquiry pathways.'
  },
  {
    slug: 'temzi',
    title: 'TEMZI',
    category: 'product',
    categoryLabel: 'Personal Product · Live',
    typeLabel: 'Social Technology Platform',
    year: '2026',
    role: 'Creator & Developer',
    stackKeys: ['react'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vercel'],
    keywords: ['temzi', 'social tech', 'react', 'front-end', 'community platform', 'chat rooms', 'games', 'commerce'],
    liveUrl: 'https://temzi.vercel.app/',
    liveLabel: 'Open temzi.vercel.app',
    featuredOnHome: true,
    coverImage: '/public/assets/aistudio/Temzi-app_8b658820.png',
    coverAlt: 'TEMZI social technology platform showcase featuring mobile feed, chat rooms, games, commerce, and user profiles',
    summary:
      'African-born social technology platform deployed live on Vercel—bringing together a social feed, chat rooms, interactive games, commerce, and personalized user profiles in a mobile-first web experience.',
    overview:
      'TEMZI is a self-initiated social technology platform ("Social, Reimagined — Connect · Share · Play · Grow") engineered to combine community feeds, real-time chat rooms, casual games, and commerce inside a cohesive mobile-first interface.',
    background:
      'Alongside client WordPress engineering, TEMZI explores how multiple interactive modules—social posts, discovery, chat rooms, games, and commerce—can share one unified navigation model without feeling cluttered.',
    problem:
      'Multi-feature social apps often feel fragmented when feeds, messaging, profiles, and commerce are bolted together inconsistently; TEMZI focuses on seamless navigation across Home, Discover, Play, Chats, and Profile views.',
    process: [
      'Designed the TEMZI brand identity and mobile-first five-tab navigation system (Home, Discover, Play, Chats, Profile).',
      'Engineered interactive front-end views for user profiles, social feed posts, composer states, chat rooms, games, and commerce modules.',
      'Iterated on dark/light visual clarity and responsive mobile layouts before deploying live on Vercel.'
    ],
    screenshots: [
      {
        src: '/public/assets/aistudio/Temzi-app_8b658820.png',
        caption: 'TEMZI live product showcase highlighting user profiles, social feed, chat rooms, games, and commerce modules at temzi.vercel.app.'
      }
    ],
    outcome:
      'Deployed live at temzi.vercel.app showcasing responsive mobile-first community architecture, interactive feed and profile interfaces, and multi-module navigation.'
  },
  {
    slug: 'vn-marketplace',
    title: 'VN MarketPlace',
    category: 'product',
    categoryLabel: 'Personal Project',
    typeLabel: 'Services Marketplace',
    year: '2026',
    role: 'Designer & Developer',
    stackKeys: ['wordpress'],
    technologies: ['WordPress', 'HivePress', 'Elementor', 'SSL'],
    keywords: ['vn marketplace', 'virtual assistant', 'admin services', 'hivepress', 'directory'],
    liveUrl: 'https://vnmarketplace.kesug.com',
    liveLabel: 'Visit vnmarketplace.kesug.com',
    featuredOnHome: false,
    coverImage: '/images/Vn marketplace.jpeg',
    coverAlt: 'VN MarketPlace virtual assistant and admin services directory screenshot',
    summary:
      'Virtual Assistant and Admin Services marketplace featuring service listings, provider registration, client messaging, search filtering, and live SSL deployment.',
    overview:
      'VN MarketPlace is a WordPress-powered services directory built to connect businesses seeking virtual assistant and administrative support with independent service providers.',
    background:
      'Remote administrative talent and virtual assistants need an accessible directory where they can register profiles, list specific service packages, and communicate directly with prospective clients.',
    problem:
      'Configuring a multi-vendor services marketplace on WordPress requires balancing structured search filtering, provider onboarding, and direct messaging without sacrificing ease of use.',
    process: [
      'Configured WordPress with HivePress as the marketplace engine paired with custom Elementor layouts.',
      'Built provider registration flows, categorized service listings, keyword/category filtering, and client-to-provider messaging.',
      'Deployed live with SSL security enabled at vnmarketplace.kesug.com.'
    ],
    screenshots: [
      {
        src: '/images/Vn marketplace.jpeg',
        caption: 'VN MarketPlace live interface showing service discovery, search bar, and marketplace categories.'
      }
    ],
    outcome:
      'Deployed live at vnmarketplace.kesug.com with working provider registration, service listings, search filtering, and client messaging.'
  },
  {
    slug: 'abeytrust-marketplace',
    title: 'AbeyTrust Marketplace',
    category: 'client',
    categoryLabel: 'Client Contributor',
    typeLabel: 'E-Commerce Marketplace',
    year: '2024',
    role: 'Content & Graphics Contributor',
    stackKeys: ['wordpress', 'ecommerce'],
    technologies: ['WordPress', 'WooCommerce', 'CorelDraw'],
    keywords: ['abeytrust', 'tech ecommerce', 'woocommerce', 'coreldraw', 'product listings'],
    liveUrl: 'https://abeytrust.com',
    liveLabel: 'Visit abeytrust.com',
    featuredOnHome: false,
    coverImage: '/images/Abeytrust-marketplace.jpeg',
    coverAlt: 'AbeyTrust Marketplace tech e-commerce storefront screenshot',
    summary:
      'Contributed to a live tech e-commerce marketplace—structuring product listings, managing catalog uploads, and designing clean product graphics in CorelDraw.',
    overview:
      'AbeyTrust Marketplace is a live technology e-commerce platform where I contributed directly to catalog structure, WooCommerce product uploads, and consistent visual product presentation.',
    background:
      'Technology marketplaces carry a wide variety of hardware and electronics items; inconsistent product photos and incomplete specifications directly reduce shopper trust.',
    problem:
      'The growing catalog needed organized WooCommerce product entries and uniform, crisp product graphics prepared for web storefronts.',
    process: [
      'Designed and formatted clean product graphics and promotional visuals using CorelDraw.',
      'Structured product titles, descriptions, categories, and pricing attributes inside WooCommerce.',
      'Uploaded and verified catalog entries on the live marketplace for consistent storefront presentation.'
    ],
    screenshots: [
      {
        src: '/images/Abeytrust-marketplace.jpeg',
        caption: 'AbeyTrust Marketplace live storefront showing structured tech product categories and listings.'
      }
    ],
    outcome:
      'Contributed structured WooCommerce catalog listings and custom CorelDraw product graphics to the live storefront at abeytrust.com.'
  }
];

export const CAPABILITIES = [
  {
    id: 'wordpress',
    title: 'WordPress & CMS',
    summary: 'Custom themes, structured editorial workflows, and clean Elementor Pro design systems.',
    items: [
      'Custom WordPress Theme Development',
      'Elementor Pro Design Systems',
      'Advanced Custom Fields (ACF)',
      'Custom Post Types (CPT)',
      'Content Migration & Redesigns'
    ],
    relatedSlugs: ['ghsei', 'idea-vector-hq', 'idea-vector-academy']
  },
  {
    id: 'commerce',
    title: 'Commerce & Learning',
    summary: 'WooCommerce stores, payment gateways, service directories, and WordPress LMS academies.',
    items: [
      'WooCommerce Storefronts',
      'Paystack, Flutterwave & Global Gateways',
      'WordPress LMS Platforms',
      'Course & Enrollment Workflows',
      'HivePress Marketplace Directories'
    ],
    relatedSlugs: ['kids-edutab', 'abeytrust-marketplace', 'vn-marketplace', 'idea-vector-academy']
  },
  {
    id: 'frontend',
    title: 'Front-End & Code',
    summary: 'Hand-written HTML5, CSS3, ES6+ JavaScript, React applications, and custom PHP logic.',
    items: [
      'Semantic HTML5 & Modern CSS3',
      'Vanilla JavaScript (ES6+)',
      'React & Vite Applications',
      'PHP for Custom WordPress Logic',
      'Responsive & Accessible UI'
    ],
    relatedSlugs: ['shoziq-connect', 'temzi', 'ghsei']
  },
  {
    id: 'deployment',
    title: 'Deployment & Care',
    summary: 'End-to-end production delivery from local XAMPP development to SSL, DNS, and business email.',
    items: [
      'Local XAMPP to Live Migration',
      'Domain, DNS & Hosting Setup',
      'SSL & Security Hardening',
      'Business Email Configuration',
      'On-Page SEO & Speed Tuning'
    ],
    relatedSlugs: ['green-garden-services', 'ghsei', 'vn-marketplace']
  }
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Discovery & Scope',
    summary:
      'We review your business goals, target audience, required features, and timeline to establish a clear, fixed scope before development starts.',
    deliverable: 'Written project scope & milestone timeline'
  },
  {
    index: '02',
    title: 'Structure & Design',
    summary:
      'Information hierarchy, user flows, and responsive layouts are mapped early so key services, products, and actions stay clear across screen sizes.',
    deliverable: 'Page architecture & responsive layout system'
  },
  {
    index: '03',
    title: 'Build & Integration',
    summary:
      'Your site is engineered cleanly—whether via custom PHP WordPress templates, Elementor Pro, WooCommerce, LMS modules, or React front-end code.',
    deliverable: 'Staging / XAMPP working build for review'
  },
  {
    index: '04',
    title: 'QA & Live Launch',
    summary:
      'Cross-device testing, speed and on-page SEO checks, SSL, domain routing, business email setup, and a practical handover session.',
    deliverable: 'Live production launch + handover walkthrough'
  }
];

export const FAQS = [
  {
    num: '01',
    question: 'How is pricing structured for WordPress development projects?',
    answer:
      'Every project is quoted based on its actual scope—such as page count, whether you need an Elementor Pro build or a custom WordPress PHP theme, WooCommerce or LMS functionality, and third-party integrations. After our discovery call, you receive a clear fixed-price proposal with milestone payments (in NGN or USD for international clients) before any work starts.'
  },
  {
    num: '02',
    question: 'What are typical timelines from discovery to launch?',
    answer:
      'Focused corporate or service websites built with WordPress and Elementor Pro typically take 2 to 3 weeks once your copy and brand assets are ready. Custom WordPress themes, WooCommerce storefronts, or online LMS academies generally take 3 to 6 weeks depending on catalog size, custom post types, and payment or enrollment workflows.'
  },
  {
    num: '03',
    question: 'What post-launch support and handover do you provide?',
    answer:
      'Every launch includes cross-device testing, SSL configuration, business email setup, and a practical walkthrough so your team can update pages, posts, or products confidently. You also receive a post-launch support window for bug fixes and fine-tuning, with optional ongoing maintenance whenever you need it.'
  },
  {
    num: '04',
    question: 'Do I need hosting, a domain, and content ready before starting?',
    answer:
      'If you already have a domain and hosting, I can work directly with your setup; if not, I will guide you through selecting and configuring reliable hosting and DNS. Initial layout and local/staging development can begin right away while you finalize copy and imagery.'
  },
  {
    num: '05',
    question: 'Can you integrate Nigerian and international payment gateways or custom features?',
    answer:
      'Yes. For WooCommerce stores and LMS platforms, I configure both Nigerian gateways (such as Paystack and Flutterwave) and international payment processors, along with shipping rules and order emails. When off-the-shelf plugins aren’t enough, I build custom WordPress logic in PHP, Custom Post Types (CPT), and Advanced Custom Fields (ACF).'
  }
];

export const AI_ECOSYSTEM = {
  heading: 'AI-Assisted Development & Intelligent Automation',
  supportingStatement:
    'I combine modern AI technologies, development tools and creative problem-solving to build digital solutions, accelerate development workflows and address complex business challenges.',
  closingStatement:
    'Technology is only as powerful as the problems it helps solve. I bring together development expertise, AI-assisted workflows and creative thinking to build solutions that make businesses work better.',
  groups: [
    {
      id: 'development',
      index: '01',
      title: 'AI-Assisted Development',
      subtitle: 'Engineering speed backed by real code comprehension',
      capabilities: [
        'Code research and debugging',
        'Frontend development',
        'Backend development assistance',
        'WordPress customisation',
        'Custom functionality and integrations',
        'Technical problem-solving'
      ]
    },
    {
      id: 'design',
      index: '02',
      title: 'AI-Assisted Design',
      subtitle: 'Rapid layout exploration refined with human restraint',
      capabilities: [
        'Interface exploration',
        'Website prototyping',
        'Design iteration',
        'Visual development',
        'UI improvement'
      ]
    },
    {
      id: 'automation',
      index: '03',
      title: 'Automation & Business Solutions',
      subtitle: 'Connecting forms, tools, and operational steps cleanly',
      capabilities: [
        'Workflow automation',
        'Repetitive task reduction',
        'Business process improvement',
        'Intelligent integrations',
        'Productivity solutions'
      ]
    }
  ],
  tools: [
    {
      id: 'claude',
      name: 'Claude',
      vendor: 'Anthropic',
      group: 'development',
      groupLabel: 'AI Development & Coding',
      accent: '#D97757',
      usedFor: 'Architectural reasoning, structured PHP/JavaScript refactoring, and complex debugging.',
      workflowFit:
        'Used alongside my editor to trace edge cases in custom WordPress hooks, ACF data structures, and front-end state logic before final review.',
      problemSolved:
        'Eliminates hours of trial-and-error on unfamiliar APIs and tightens code reliability without introducing unnecessary dependencies.'
    },
    {
      id: 'chatgpt',
      name: 'ChatGPT',
      vendor: 'OpenAI',
      group: 'development',
      groupLabel: 'AI Development & Coding',
      accent: '#10A37F',
      usedFor: 'Technical research, regular-expression drafting, data structure planning, and documentation.',
      workflowFit:
        'Acts as a quick sounding board during discovery and build phases when structuring content schemas, WooCommerce logic, or client handover notes.',
      problemSolved:
        'Speeds up research across technical specifications so more time stays focused on testing real layouts and user flows.'
    },
    {
      id: 'gemini',
      name: 'Gemini',
      vendor: 'Google',
      group: 'development',
      groupLabel: 'AI Development & Coding',
      accent: '#3186FF',
      usedFor: 'Cross-file code synthesis, technical planning, and multi-step implementation research.',
      workflowFit:
        'Supports planning full-page architecture, checking semantic HTML/CSS edge cases, and validating front-end accessibility details.',
      problemSolved:
        'Helps turn broad client objectives into structured technical milestones faster while keeping engineering decisions transparent.'
    },
    {
      id: 'github-copilot',
      name: 'GitHub Copilot',
      vendor: 'GitHub',
      group: 'development',
      groupLabel: 'AI Development & Coding',
      accent: '#60A5FA',
      usedFor: 'In-editor code completion, boilerplate reduction, and quick test-case scaffolding.',
      workflowFit:
        'Assists directly inside my IDE while writing HTML5, CSS3, ES6+ JavaScript, React components, and WordPress template loops.',
      problemSolved:
        'Cuts repetitive typing during component implementation so I can concentrate on responsive behavior, semantics, and performance.'
    },
    {
      id: 'lovable',
      name: 'Lovable',
      vendor: 'Lovable',
      group: 'design',
      groupLabel: 'AI-Powered Design & Prototyping',
      accent: '#FE529A',
      usedFor: 'Interactive front-end prototyping and rapid layout proof-of-concepts.',
      workflowFit:
        'Used early when exploring interface directions for web apps or testing component hierarchy before custom production refinement.',
      problemSolved:
        'Lets stakeholders evaluate working interactive direction early instead of guessing from static wireframes alone.'
    },
    {
      id: 'google-ai-studio',
      name: 'Google AI Studio',
      vendor: 'Google',
      group: 'design',
      groupLabel: 'AI-Powered Design & Prototyping',
      accent: '#4285F4',
      usedFor: 'Interactive web prototyping, prompt-to-UI iteration, and testing Gemini-assisted workflows.',
      workflowFit:
        'Bridges concept exploration and runnable browser code when shaping interactive UI components or testing responsive layouts.',
      problemSolved:
        'Accelerates transition from rough design concepts into testable browser previews ready for manual polish.'
    },
    {
      id: 'figma-ai',
      name: 'Figma AI',
      vendor: 'Figma',
      group: 'design',
      groupLabel: 'AI-Powered Design & Prototyping',
      accent: '#0ACF83',
      usedFor: 'UI design exploration, layout copy variation testing, and visual asset organization.',
      workflowFit:
        'Supports rapid component exploration inside Figma prior to translating approved visual systems into Elementor Pro, CSS3, or React.',
      problemSolved:
        'Keeps interface exploration flexible and speeds up visual refinement across desktop and mobile screen widths.'
    },
    {
      id: 'n8n',
      name: 'n8n',
      vendor: 'n8n.io',
      group: 'automation',
      groupLabel: 'Automation & Workflow Intelligence',
      accent: '#EA4B71',
      usedFor: 'Node-based workflow automation connecting webhooks, forms, APIs, and business tools.',
      workflowFit:
        'Designed when clients need custom multi-step automation—such as routing inquiry payloads, webhook triggers, or database updates.',
      problemSolved:
        'Replaces manual copy-pasting between websites and internal business spreadsheets or messaging channels.'
    },
    {
      id: 'make',
      name: 'Make',
      vendor: 'Make',
      group: 'automation',
      groupLabel: 'Automation & Workflow Intelligence',
      accent: '#9D4EDD',
      usedFor: 'Visual scenario orchestration across web forms, CRM entries, and email notifications.',
      workflowFit:
        'Pairs naturally with WordPress and WooCommerce webhooks to connect store orders or lead forms with external operational tools.',
      problemSolved:
        'Reduces repetitive admin follow-up for small business teams without writing heavy custom middleware.'
    },
    {
      id: 'zapier',
      name: 'Zapier',
      vendor: 'Zapier',
      group: 'automation',
      groupLabel: 'Automation & Workflow Intelligence',
      accent: '#FF4F00',
      usedFor: 'Lightweight app-to-app triggers linking website inquiries, calendars, and team alerts.',
      workflowFit:
        'Recommended for clients already using mainstream SaaS tools who need straightforward, maintainable automated handoffs.',
      problemSolved:
        'Ensures new client inquiries and orders trigger immediate follow-up actions without manual inbox monitoring.'
    }
  ]
};

export const ENGAGEMENT_JOURNEY = [
  {
    index: '01',
    title: 'Explore my projects',
    shortTitle: 'Explore Projects',
    description:
      'Review real WordPress, WooCommerce, LMS, and React case studies to see how I structure layouts, solve technical problems, and ship production sites.',
    previewHeading: 'Selected Case Studies',
    previewUrl: 'tokhiria.vercel.app/projects',
    previewItems: [
      'Global Help Initiative (GHSEI) — Custom PHP & ACF',
      'Shoziq Connect — React, Vite & Supabase',
      'Green Garden Services — WordPress & XAMPP Migration'
    ],
    ctaLabel: 'Browse All Projects',
    ctaHref: '/projects.html'
  },
  {
    index: '02',
    title: 'Discover the service you need',
    shortTitle: 'Discover Service',
    description:
      'Compare business websites, custom WordPress themes, Elementor Pro design systems, WooCommerce stores, redesigns, and LMS platforms.',
    previewHeading: 'Focused Service Tiers',
    previewUrl: 'tokhiria.vercel.app/services',
    previewItems: [
      '01 · WordPress Business Website Development',
      '02 · Custom WordPress Theme Development (PHP/CPT/ACF)',
      '04 · WooCommerce & Online Academy Platforms'
    ],
    ctaLabel: 'Explore Services',
    ctaHref: '/services.html'
  },
  {
    index: '03',
    title: 'Select or describe your project requirements',
    shortTitle: 'Define Scope',
    description:
      'Clarify whether you need a corporate website, an e-commerce checkout, a full redesign, an agency partner, or developer hiring support.',
    previewHeading: 'Scope & Technical Checklist',
    previewUrl: 'tokhiria.vercel.app/services#compare-heading',
    previewItems: [
      'Target pages, content types & custom workflows',
      'Payment gateways (Paystack, Flutterwave, global) or LMS',
      'Timeline, hosting, SSL security & business email'
    ],
    ctaLabel: 'Compare Service Scope',
    ctaHref: '/services.html#compare-heading'
  },
  {
    index: '04',
    title: 'Reach out through the contact page',
    shortTitle: 'Reach Out',
    description:
      'Submit your project brief via the structured contact form or message me directly on WhatsApp or email with your timeline and goals.',
    previewHeading: 'Direct Inquiry Channels',
    previewUrl: 'tokhiria.vercel.app/contact',
    previewItems: [
      'Structured brief form with service & timeline selection',
      'Direct WhatsApp reply via +234 803 549 8494',
      'Direct email at otemperate@gmail.com'
    ],
    ctaLabel: 'Go to Contact Page',
    ctaHref: '/contact.html'
  },
  {
    index: '05',
    title: 'Begin a project discussion',
    shortTitle: 'Start Discussion',
    description:
      'We align on scope, deliverables, milestones, and timelines—then move cleanly from local XAMPP or staging preview to a verified live launch.',
    previewHeading: 'Discovery & Build Kickoff',
    previewUrl: 'tokhiria.vercel.app/about#process-heading',
    previewItems: [
      'Written project scope & clear milestone timeline',
      'Dedicated staging preview for review before launch',
      'SSL launch, business email setup & team handover'
    ],
    ctaLabel: 'Start a Project Discussion',
    ctaHref: '/contact.html'
  }
];

