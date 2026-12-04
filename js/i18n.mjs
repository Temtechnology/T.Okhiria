/**
 * Bilingual Translation Dictionary (EN / FR) & Theme/Locale Helpers
 * Shared across generated HTML pages, js/main.js, and unit tests.
 */

export const SUPPORTED_LANGS = ['en', 'fr'];
export const SUPPORTED_THEMES = ['dark', 'light'];
export const DEFAULT_THEME = 'dark';
export const DEFAULT_LANG = 'en';

export function normalizeTheme(value) {
  return value === 'light' ? 'light' : 'dark';
}

export function normalizeLang(value) {
  return value === 'fr' ? 'fr' : 'en';
}

export const TRANSLATIONS = {
  en: {
    'skip.link': 'Skip to main content',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'nav.cta': 'Start a Project',
    'nav.dropdown.servicesHeading': 'Specialized Engineering Services',
    'nav.dropdown.servicesAll': 'Compare all 6 services & tiers',
    'nav.dropdown.projectsHeading': 'Selected Live Builds & Case Studies',
    'nav.dropdown.projectsAll': 'Explore all 9 case studies',
    'nav.menuToggle': 'Toggle navigation menu',
    'theme.toLight': 'Switch to light mode',
    'theme.toDark': 'Switch to dark mode',
    'theme.labelDark': 'Dark',
    'theme.labelLight': 'Light',
    'lang.switchLabel': 'Switch language',

    'hero.eyebrow': 'WordPress & Front-End Developer · Lagos, Nigeria',
    'hero.title': 'Websites engineered for clarity, speed, and real business utility.',
    'hero.desc':
      "I'm Temperate Okhiria. I design and engineer custom WordPress themes, Elementor Pro systems, WooCommerce storefronts, LMS platforms, and React web applications—combining hand-written code with modern AI-assisted development and automation workflows.",
    'hero.ctaPrimary': 'Start a Project',
    'hero.ctaSecondary': 'Explore Case Studies',
    'hero.audience':
      'Built for business owners launching credible web platforms, recruiters evaluating practical front-end & WordPress code, and creative agencies seeking a dependable build partner.',
    'hero.token1.code': '01 · WordPress',
    'hero.token1.label': 'Custom Themes',
    'hero.token2.code': '02 · AI & Automation',
    'hero.token2.label': 'Smart Workflows',
    'hero.token3.code': '03 · Front-End',
    'hero.token3.label': 'React & UI',
    'hero.tokenExplore': 'Explore',
    'hero.fact1.label': 'Core Engineering',
    'hero.fact2.label': 'Front-End & Product',
    'hero.fact3.label': 'Location & Timezone',
    'hero.fact4.label': 'Availability',
    'hero.fact4.value': 'Available for Hire & Projects',

    'work.eyebrow': 'Selected Case Studies',
    'work.title': 'Digital products and client platforms built for real use.',
    'work.viewAll': 'View all 9 case studies',
    'work.readCase': 'Read Case Study',
    'work.visitLive': 'Visit live site',

    'ai.eyebrow': 'Modern Development Stack',
    'ai.heading': 'AI-Assisted Development & Intelligent Automation',
    'ai.supporting':
      'I combine modern AI technologies, development tools and creative problem-solving to build digital solutions, accelerate development workflows and address complex business challenges.',
    'ai.hubTitle': 'Human-led engineering, amplified by modern AI workflows',
    'ai.hubDesc':
      'Select or hover any platform below to inspect how it fits into my research, architecture, prototyping, and automation workflow.',
    'ai.group.development': 'AI Development & Coding',
    'ai.group.design': 'AI-Powered Design & Prototyping',
    'ai.group.automation': 'Automation & Workflow Intelligence',
    'ai.inspector.usedFor': 'What it is used for',
    'ai.inspector.workflowFit': 'How it fits into my workflow',
    'ai.inspector.problemSolved': 'Problem it helps solve',
    'ai.inspector.hint':
      'Hover, focus, or tap any logo on the left to inspect its specific role in production work.',
    'ai.cap1.title': 'AI-Assisted Development',
    'ai.cap1.sub': 'Engineering speed backed by real code comprehension',
    'ai.cap2.title': 'AI-Assisted Design',
    'ai.cap2.sub': 'Rapid layout exploration refined with human restraint',
    'ai.cap3.title': 'Automation & Business Solutions',
    'ai.cap3.sub': 'Connecting forms, tools, and operational steps cleanly',
    'ai.closing':
      '“Technology is only as powerful as the problems it helps solve. I bring together development expertise, AI-assisted workflows and creative thinking to build solutions that make businesses work better.”',

    'services.eyebrow': 'Services',
    'services.title': 'Six focused ways I build for businesses and teams.',
    'services.lead':
      'Every service opens a dedicated specification page covering the problems solved, deliverables, technology stack, and relevant real-world builds.',
    'services.compareCta': 'Compare All Services & Tiers',

    'journey.eyebrow': 'How to Work With Me',
    'journey.title': 'Five clear steps from exploring work to starting your build.',
    'journey.prev': 'Previous',
    'journey.next': 'Next Step',
    'journey.stepWord': 'Step',
    'journey.ofWord': 'of',

    'collab.eyebrow': 'Collaboration',
    'collab.title': 'Built for business owners, hiring teams, and agency partners.',
    'collab.moreLink': 'More about my background',
    'collab.col1.eyebrow': '01 · Business Owners',
    'collab.col1.title': 'End-to-end delivery without guesswork',
    'collab.col1.desc':
      'From structuring your pages to local XAMPP staging, WooCommerce payments, SSL setup, business email configuration, and team handover.',
    'collab.col2.eyebrow': '02 · Recruiters & Employers',
    'collab.col2.title': 'Production habits proven in live code',
    'collab.col2.desc':
      'Practical experience spanning custom WordPress PHP themes, ACF, CPT, semantic HTML5, modern CSS3, JavaScript, React, and AI-assisted workflows.',
    'collab.col3.eyebrow': '03 · Creative & Tech Agencies',
    'collab.col3.title': 'Dependable execution on schedule',
    'collab.col3.desc':
      'Clean translation of Figma designs into responsive Elementor Pro design systems, bespoke PHP templates, or modular front-end builds.',

    'cta.eyebrow': 'Start a Conversation',
    'cta.title': 'Ready to build or upgrade your website?',
    'cta.lead':
      'Whether you need a custom WordPress build, an e-commerce storefront, front-end engineering, or workflow automation support, let’s discuss your requirements.',
    'cta.primary': 'Start a Project',
    'cta.whatsapp': 'Message on WhatsApp',

    'footer.bio':
      'WordPress Designer & Front-End Developer in Lagos engineering custom themes, WooCommerce storefronts, LMS academies, and AI-assisted web solutions.',
    'footer.availability': 'Available for Projects & Roles · WAT (UTC+1)',
    'footer.colNav': 'Navigation',
    'footer.colServices': 'Core Services',
    'footer.colConnect': 'Direct Connect & Preferences',
    'footer.themeHeading': 'Theme',
    'footer.langHeading': 'Language',
    'footer.backToTop': 'Back to top',
    'footer.copyright': '© 2026 Temperate E. Okhiria · Built in Lagos, Nigeria',

    'about.eyebrow': 'About Temperate',
    'about.heroTitle': 'Practical web engineering grounded in real production delivery.',
    'servicesPage.eyebrow': 'Services',
    'servicesPage.heroTitle': 'WordPress & front-end engineering tailored to your scope.',
    'projectsPage.eyebrow': 'Portfolio Archive',
    'projectsPage.heroTitle': 'Client builds, personal products, and active engineering work.',
    'projectsPage.filterAll': 'All Work',
    'projectsPage.filterClient': 'Client Work',
    'projectsPage.filterProduct': 'Personal Products',
    'projectsPage.filterDev': 'In Development',
    'projectsPage.allStacks': 'All Stacks',
    'projectsPage.searchPlaceholder': 'Search projects or stack...',
    'projectsPage.reset': 'Reset filters',
    'contactPage.eyebrow': 'Start a Conversation',
    'contactPage.heroTitle': 'Discuss a website build, agency partnership, or role.',
    'contactPage.directEyebrow': 'Direct Channels',
    'contactPage.directTitle': 'Reach me directly',
    'contactPage.formTitle': 'Send a Project Inquiry',
    'contactPage.submit': 'Send Inquiry',
    'srv.business-websites': 'Business Websites',
    'srv.custom-themes': 'Custom Themes & PHP',
    'srv.elementor-pro': 'Elementor Pro Design',
    'srv.ecommerce': 'E-Commerce & WooCommerce',
    'srv.website-redesign': 'Redesign & Customization',
    'srv.lms-academy': 'LMS & Online Academies'
  },
  fr: {
    'skip.link': 'Aller au contenu principal',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    'nav.cta': 'Démarrer un projet',
    'nav.dropdown.servicesHeading': 'Services d’ingénierie spécialisés',
    'nav.dropdown.servicesAll': 'Comparer les 6 services et offres',
    'nav.dropdown.projectsHeading': 'Réalisations en ligne et études de cas',
    'nav.dropdown.projectsAll': 'Voir les 9 études de cas',
    'nav.menuToggle': 'Ouvrir ou fermer le menu',
    'theme.toLight': 'Passer en mode clair',
    'theme.toDark': 'Passer en mode sombre',
    'theme.labelDark': 'Sombre',
    'theme.labelLight': 'Clair',
    'lang.switchLabel': 'Changer de langue',

    'hero.eyebrow': 'Développeur WordPress & Front-End · Lagos, Nigeria',
    'hero.title': 'Des sites web conçus pour la clarté, la rapidité et l’efficacité.',
    'hero.desc':
      'Je suis Temperate Okhiria. Je conçois et développe des thèmes WordPress sur mesure, des systèmes Elementor Pro, des boutiques WooCommerce, des plateformes LMS et des applications React—en combinant code artisanal, développement assisté par IA et automatisation.',
    'hero.ctaPrimary': 'Démarrer un projet',
    'hero.ctaSecondary': 'Explorer les projets',
    'hero.audience':
      'Pensé pour les dirigeants lançant un site crédible, les recruteurs évaluant du code front-end et WordPress concret, et les agences recherchant un partenaire technique fiable.',
    'hero.token1.code': '01 · WordPress',
    'hero.token1.label': 'Thèmes sur mesure',
    'hero.token2.code': '02 · IA & Automatisation',
    'hero.token2.label': 'Flux intelligents',
    'hero.token3.code': '03 · Front-End',
    'hero.token3.label': 'React & Interface',
    'hero.tokenExplore': 'Découvrir',
    'hero.fact1.label': 'Ingénierie principale',
    'hero.fact2.label': 'Front-End & Produit',
    'hero.fact3.label': 'Localisation & Fuseau',
    'hero.fact4.label': 'Disponibilité',
    'hero.fact4.value': 'Disponible pour missions & postes',

    'work.eyebrow': 'Études de cas sélectionnées',
    'work.title': 'Produits numériques et plateformes clients conçus pour durer.',
    'work.viewAll': 'Voir les 9 études de cas',
    'work.readCase': 'Lire l’étude de cas',
    'work.visitLive': 'Voir le site en ligne',

    'ai.eyebrow': 'Environnement technique moderne',
    'ai.heading': 'Développement assisté par IA et automatisation intelligente',
    'ai.supporting':
      'J’associe les technologies d’IA modernes, les outils de développement et la résolution créative de problèmes pour concevoir des solutions numériques, accélérer les workflows et répondre à des enjeux métier complexes.',
    'ai.hubTitle': 'Une ingénierie dirigée par l’humain, amplifiée par l’IA',
    'ai.hubDesc':
      'Sélectionnez ou survolez une plateforme ci-dessous pour découvrir son rôle dans mes phases de recherche, d’architecture, de prototypage et d’automatisation.',
    'ai.group.development': 'Développement & Code assisté par IA',
    'ai.group.design': 'Design & Prototypage assistés par IA',
    'ai.group.automation': 'Automatisation & Intelligence des flux',
    'ai.inspector.usedFor': 'À quoi cela sert',
    'ai.inspector.workflowFit': 'Intégration dans mon workflow',
    'ai.inspector.problemSolved': 'Problème résolu',
    'ai.inspector.hint':
      'Survolez, sélectionnez au clavier ou touchez un logo à gauche pour inspecter son rôle exact.',
    'ai.cap1.title': 'Développement assisté par IA',
    'ai.cap1.sub': 'Vitesse d’exécution appuyée par la maîtrise du code',
    'ai.cap2.title': 'Design assisté par IA',
    'ai.cap2.sub': 'Exploration rapide affinée avec rigueur visuelle',
    'ai.cap3.title': 'Automatisation & Solutions métier',
    'ai.cap3.sub': 'Connexion fluide des formulaires, outils et opérations',
    'ai.closing':
      '« La technologie n’est puissante que par les problèmes qu’elle permet de résoudre. Je réunis expertise technique, workflows assistés par IA et sens pratique pour livrer des solutions utiles aux entreprises. »',

    'services.eyebrow': 'Services',
    'services.title': 'Six façons ciblées d’accompagner entreprises et équipes.',
    'services.lead':
      'Chaque service ouvre une fiche détaillée couvrant les problèmes résolus, les livrables inclus, la pile technique et des réalisations concrètes.',
    'services.compareCta': 'Comparer tous les services',

    'journey.eyebrow': 'Collaborer ensemble',
    'journey.title': 'Cinq étapes claires pour passer de l’exploration au lancement.',
    'journey.prev': 'Précédent',
    'journey.next': 'Étape suivante',
    'journey.stepWord': 'Étape',
    'journey.ofWord': 'sur',

    'collab.eyebrow': 'Collaboration',
    'collab.title': 'Conçu pour les entreprises, recruteurs et agences partenaires.',
    'collab.moreLink': 'En savoir plus sur mon parcours',
    'collab.col1.eyebrow': '01 · Entreprises',
    'collab.col1.title': 'Livraison complète sans zone d’ombre',
    'collab.col1.desc':
      'De la structuration des pages à la préproduction XAMPP, paiements WooCommerce, certificat SSL, messagerie pro et prise en main.',
    'collab.col2.eyebrow': '02 · Recruteurs & Équipes',
    'collab.col2.title': 'Des pratiques de production prouvées',
    'collab.col2.desc':
      'Expérience concrète en thèmes PHP WordPress, ACF, CPT, HTML5 sémantique, CSS3 moderne, JavaScript, React et automatisation.',
    'collab.col3.eyebrow': '03 · Agences créatives & tech',
    'collab.col3.title': 'Exécution fiable et ponctuelle',
    'collab.col3.desc':
      'Traduction fidèle de maquettes Figma en systèmes Elementor Pro, gabarits PHP sur mesure ou interfaces front-end modulaires.',

    'cta.eyebrow': 'Démarrer un échange',
    'cta.title': 'Prêt à créer ou moderniser votre site web ?',
    'cta.lead':
      'Que vous ayez besoin d’un site WordPress sur mesure, d’une boutique WooCommerce, d’ingénierie front-end ou d’automatisation, parlons de vos objectifs.',
    'cta.primary': 'Démarrer un projet',
    'cta.whatsapp': 'Écrire sur WhatsApp',

    'footer.bio':
      'Développeur WordPress & Front-End à Lagos : thèmes sur mesure, boutiques WooCommerce, plateformes LMS et solutions web assistées par IA.',
    'footer.availability': 'Disponible pour projets & postes · WAT (UTC+1)',
    'footer.colNav': 'Navigation',
    'footer.colServices': 'Services clés',
    'footer.colConnect': 'Contact direct & Préférences',
    'footer.themeHeading': 'Thème',
    'footer.langHeading': 'Langue',
    'footer.backToTop': 'Haut de page',
    'footer.copyright': '© 2026 Temperate E. Okhiria · Conçu à Lagos, Nigeria',

    'about.eyebrow': 'À propos de Temperate',
    'about.heroTitle': 'Une ingénierie web concrète orientée mise en production.',
    'servicesPage.eyebrow': 'Services',
    'servicesPage.heroTitle': 'Ingénierie WordPress et front-end adaptée à votre besoin.',
    'projectsPage.eyebrow': 'Archive Portfolio',
    'projectsPage.heroTitle': 'Projets clients, produits personnels et développements actifs.',
    'projectsPage.filterAll': 'Tous',
    'projectsPage.filterClient': 'Projets clients',
    'projectsPage.filterProduct': 'Produits propres',
    'projectsPage.filterDev': 'En cours',
    'projectsPage.allStacks': 'Toutes technologies',
    'projectsPage.searchPlaceholder': 'Rechercher un projet ou une techno...',
    'projectsPage.reset': 'Réinitialiser',
    'contactPage.eyebrow': 'Démarrer un échange',
    'contactPage.heroTitle': 'Discutons d’un site web, d’un partenariat ou d’un poste.',
    'contactPage.directEyebrow': 'Canaux directs',
    'contactPage.directTitle': 'Me contacter directement',
    'contactPage.formTitle': 'Envoyer une demande de projet',
    'contactPage.submit': 'Envoyer la demande',
    'srv.business-websites': 'Sites Web d’Entreprise',
    'srv.custom-themes': 'Thèmes sur mesure & PHP',
    'srv.elementor-pro': 'Design Elementor Pro',
    'srv.ecommerce': 'E-Commerce & WooCommerce',
    'srv.website-redesign': 'Refonte & Personnalisation',
    'srv.lms-academy': 'LMS & Académies en ligne'
  }
};

export function translateKey(lang, key, fallback = '') {
  const safeLang = normalizeLang(lang);
  return (TRANSLATIONS[safeLang] && TRANSLATIONS[safeLang][key]) || TRANSLATIONS.en[key] || fallback;
}
