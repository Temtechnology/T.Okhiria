/* ============================================================
   main.js — Temperate Okhiria Portfolio
   Handles: Nav state, mobile drawer, EN/FR language toggle,
            project filters, case study tabs, FAQ accordion,
            testimonial carousel, service pre-selection, form validation
   ============================================================ */

document.documentElement.classList.add('js-ready');

/* ── LANGUAGE STATE & TRANSLATIONS (EN / FR) ── */
const ORIGINAL_PAGE_TITLE = document.title;
const FR_PAGE_TITLES = {
  'index.html': 'T. Okhiria — Développeur WordPress & Web Designer',
  'projects.html': 'Projets & Études de Cas — T. Okhiria',
  'contact.html': 'Contacter T. Okhiria — Développeur WordPress',
  '404.html': '404 — Page introuvable | T. Okhiria'
};

const FR_TRANSLATIONS = {
  // Navigation & Shared Chrome
  skip_link: 'Aller au contenu principal',
  nav_home: 'Accueil',
  nav_projects: 'Projets',
  nav_services: 'Services',
  nav_contact: 'Contact',
  nav_cta: 'Démarrer un projet',
  footer_copy: '© 2026 Temperate Okhiria · Développeur WordPress · Lagos, Nigéria',

  // Hero & Fact Strip
  hero_eyebrow: 'Développeur WordPress · Lagos, Nigéria',
  hero_title: 'Des sites WordPress conçus pour la clarté et la fiabilité métier.',
  hero_desc:
    'Je suis Temperate Okhiria, développeur WordPress accompagnant les entreprises nigérianes et internationales dans la création de thèmes WordPress sur mesure, sites Elementor Pro, boutiques WooCommerce et plateformes e-learning.',
  hero_btn_work: 'Voir mes réalisations',
  portrait_role: 'Développeur WordPress & Front-End',
  fact_1_label: 'Spécialité principale',
  fact_1_val: 'WordPress & Thèmes sur mesure',
  fact_2_label: 'Localisation & Fuseau',
  fact_2_val: 'Lagos, Nigéria (WAT · UTC+1)',
  fact_3_label: 'Portée client',
  fact_3_val: 'Nigéria & International',
  fact_4_label: 'Disponibilité',
  fact_4_val: 'Disponible pour nouveaux projets',

  // Portfolio Filters & Empty State
  work_kicker: 'Projets sélectionnés',
  work_title: 'Réalisations clients, produits personnels et projets en cours.',
  filter_all_projects: 'Tous les projets',
  filter_all_work: 'Tout voir',
  filter_client: 'Projets clients',
  filter_product: 'Produits personnels',
  filter_dev: 'En développement',
  filter_focus_label: 'Domaine :',
  stack_all: 'Toutes les technologies',
  filter_search_ph: 'Rechercher un projet, une techno...',
  filter_reset: 'Réinitialiser les filtres',
  empty_title: 'Aucun projet correspondant trouvé',
  empty_desc_home:
    'Essayez d’effacer votre recherche ou de revenir à toutes les catégories et technologies pour voir tous les projets.',
  empty_desc:
    'Essayez d’effacer votre recherche ou de revenir à toutes les catégories et technologies pour parcourir toute l’archive.',
  empty_reset_btn: 'Réinitialiser tous les filtres',
  work_footer_lead:
    'Vous souhaitez découvrir d’autres réalisations WordPress et marketplaces comme VN MarketPlace, AbeyTrust Marketplace et Green Garden Services ?',
  work_footer_btn: 'Explorer l’archive complète',

  // Project Badges, Types, Roles & Actions
  status_client_done: 'Projet client livré',
  status_personal_live: 'Produit personnel · Phase 1 en ligne',
  status_personal: 'Produit personnel',
  status_in_dev: 'En développement',
  status_personal_proj: 'Projet personnel',
  status_client_contrib: 'Contribution client',
  status_active_build: 'Statut : Développement actif',
  type_nonprofit: 'Site associatif (ONG)',
  type_ecom: 'Site E-Commerce',
  type_corporate: 'Site Corporate',
  type_ent_market: 'Marketplace événementielle',
  type_social_tech: 'Plateforme Social Tech',
  type_lms: 'WordPress LMS & Thème sur mesure',
  type_srv_market: 'Marketplace de services',
  type_ecom_market: 'Marketplace E-Commerce',
  type_biz: 'Site vitrine professionnel',
  btn_visit_live: 'Visiter le site',
  btn_view_live_site: 'Voir le site en ligne',
  btn_see_case: 'Voir l’étude de cas',
  note_walkthrough: 'Démo sur demande',
  note_arch: 'Architecture sur demande',
  btn_discuss_similar: 'Discuter d’un projet similaire',
  btn_view_live_app: 'Voir l’application',
  note_prod_brief: 'Présentation sur demande',
  btn_github_profile: 'Profil GitHub',
  btn_view_github: 'Voir sur GitHub',
  note_in_dev: 'Actuellement en développement',
  btn_view_scope: 'Voir le périmètre',
  btn_req_walkthrough: 'Demander une démo',
  btn_inquire_lms: 'Discuter d’un LMS',
  btn_view_market: 'Voir la marketplace',
  btn_req_case: 'Demander l’étude de cas',
  role_des_dev: 'Rôle : Designer & Développeur',
  role_wp_dev: 'Rôle : Développeur WordPress',
  role_founder_dev: 'Rôle : Fondateur & Développeur',
  role_creator_dev: 'Rôle : Créateur & Développeur',
  role_content_gfx: 'Rôle : Contenu & Graphisme',

  // Homepage Project Cards
  home_p1_desc:
    'Site complet pour une ONG nigériane présentant les programmes de formation, initiatives RSE, contenus communautaires structurés et un système de vérification de certificats en PHP sur mesure.',
  home_p2_desc:
    'Boutique e-commerce conçue pour les parents et écoles achetant des tablettes éducatives, axée sur la comparaison claire des produits, le paiement mobile et le suivi des commandes.',
  home_p3_desc:
    'Site corporate structuré pour affirmer le positionnement de l’entreprise, présenter les offres de services et orienter les demandes commerciales sur ordinateur comme sur mobile.',
  home_p4_desc:
    'Plateforme mettant en relation DJs, musiciens, producteurs, animateurs et lieux avec les clients réservant des talents : profils, recherche par ville, validation admin et réservation WhatsApp directe.',
  home_p5_desc:
    'Plateforme de technologie sociale explorant une architecture front-end moderne, des parcours utilisateurs fluides et une interface épurée dédiée aux expériences communautaires numériques.',
  home_p6_desc:
    'Plateforme de formation en ligne actuellement en développement actif — associant un thème WordPress sur mesure en PHP à une hiérarchie de cours LMS, des parcours d’inscription et une navigation claire.',

  // Archive Page Header & Cards (projects.html)
  proj_page_kicker: 'Archive du portfolio',
  proj_page_title: 'Projets clients livrés, produits personnels et développements en cours.',
  proj_page_lead:
    'Chaque projet ci-dessous est classé en toute transparence selon qu’il s’agit d’une mission client livrée, d’un produit personnel ou d’un développement actif.',
  p1_desc_arch:
    'Site complet pour une ONG nigériane couvrant les programmes de formation, initiatives RSE, contenus d’impact communautaire et un système de vérification de certificats en PHP développé de zéro.',
  p2_desc_arch:
    'Site e-commerce dédié aux tablettes éducatives pour enfants, pensé pour une navigation fluide, des fiches techniques claires pour les parents et un tunnel de commande WooCommerce optimisé.',
  p3_desc_arch:
    'Site corporate structuré pour présenter le positionnement de l’entreprise, organiser les pages de services et capter les demandes clients sur ordinateur et mobile.',
  p4_desc:
    'Plateforme reliant DJs, musiciens, producteurs, animateurs et lieux aux clients organisant des événements — avec profils, recherche par ville, modération admin et réservation WhatsApp.',
  p5_desc_arch:
    'Produit social tech personnel conçu autour d’interactions communautaires fluides et d’une architecture d’interface front-end épurée.',
  p6_desc_arch:
    'Développement d’un LMS WordPress et d’un thème sur mesure en cours — création de templates PHP dédiés, catalogues de cours et interfaces d’apprentissage claires.',
  p7_desc:
    'Marketplace d’assistants virtuels et de services administratifs incluant fiches prestataires, inscription, messagerie client, filtres de recherche et déploiement SSL en production.',
  p8_desc:
    'Contribution à une marketplace e-commerce technologique en ligne — structuration des fiches produits, gestion du catalogue et création de visuels sous CorelDraw.',
  p9_desc:
    'Site vitrine complet pour une entreprise d’aménagement paysager — développé en local sous XAMPP et déployé en ligne avec SSL et messagerie professionnelle.',

  // Services & Comparison Table
  srv_kicker: 'Services',
  srv_title: 'Ingénierie WordPress ciblée pour les entreprises en croissance.',
  srv_lead:
    'Accompagnement complet de la conception et du développement sur mesure jusqu’à l’hébergement, le SSL et la mise en ligne.',
  btn_discuss: 'Discuter de votre projet',
  srv_1_title: 'Création de site vitrine WordPress',
  srv_1_desc:
    'Sites corporate et de services complets conçus pour renforcer votre crédibilité, présenter votre offre clairement et transformer vos visiteurs en contacts qualifiés.',
  srv_1_d1: 'Architecture de pages sur mesure et design responsive',
  srv_1_d2: 'Formulaires de contact et intégration WhatsApp',
  srv_1_d3: 'Déploiement en production avec SSL et e-mails pro',
  srv_2_title: 'Développement de thème WordPress sur mesure',
  srv_2_desc:
    'Templates PHP sur mesure, Custom Post Types et Advanced Custom Fields adaptés aux organisations dont les contenus dépassent les thèmes génériques.',
  srv_2_d1: 'Base de code de thème propre et maintenable',
  srv_2_d2: 'Flux éditoriaux structurés avec ACF & CPT',
  srv_2_d3: 'Fonctionnalités PHP dédiées sans surcharge de plugins',
  srv_3_title: 'Design de site Elementor Pro',
  srv_3_desc:
    'Intégrations Elementor Pro précises et flexibles, avec typographie globale cohérente, modèles réutilisables et édition autonome pour vos équipes.',
  srv_3_d1: 'Modèles réutilisables d’en-tête, pied de page et sections',
  srv_3_d2: 'Optimisation fine sur mobile et tablette',
  srv_3_d3: 'Optimisation des médias pour un chargement rapide',
  srv_4_title: 'Développement E-Commerce',
  srv_4_desc:
    'Boutiques WooCommerce pensées pour une découverte produit fluide, un tunnel de commande fiable et l’intégration de passerelles de paiement locales ou internationales.',
  srv_4_d1: 'Structure du catalogue, catégories et fiches produits',
  srv_4_d2: 'Configuration des paiements et règles de livraison',
  srv_4_d3: 'Gestion des commandes et e-mails transactionnels',
  srv_5_title: 'Refonte & personnalisation de site web',
  srv_5_desc:
    'Modernisation de sites WordPress vieillissants ou peu performants avec une hiérarchie visuelle plus nette, une meilleure ergonomie mobile et une navigation simplifiée.',
  srv_5_d1: 'Restructuration des mises en page et de la navigation',
  srv_5_d2: 'Hygiène SEO on-page et gains de vitesse',
  srv_5_d3: 'Environnement de préproduction sécurisé avant mise en ligne',
  srv_6_title: 'Développement LMS & académie en ligne',
  srv_6_desc:
    'Plateformes d’apprentissage WordPress structurées permettant aux organismes de formation et formateurs de publier leurs cours, inscrire des apprenants et gérer leurs programmes.',
  srv_6_d1: 'Catalogue de cours, modules et modèles de leçons',
  srv_6_d2: 'Inscription des apprenants et contrôle d’accès',
  srv_6_d3: 'Habillage du thème aligné sur votre identité visuelle',

  // Comparison Table
  cmp_kicker: 'Comparatif des offres',
  cmp_title: 'Comparez les livrables selon nos formules WordPress.',
  cmp_note:
    'Chaque projet fait l’objet d’un cadrage transparent avant le démarrage — choisissez la formule adaptée à vos besoins techniques.',
  cmp_scroll_hint: 'Faites défiler horizontalement pour comparer toutes les formules →',
  cmp_th_feature: 'Fonctionnalité / Livrable inclus',
  cmp_t1_name: 'Business & Elementor Pro',
  cmp_t1_sub: 'Sites corporate & services',
  cmp_t2_name: 'Thème sur mesure & PHP',
  cmp_t2_sub: 'Architecture dédiée',
  cmp_t3_name: 'E-Commerce & LMS',
  cmp_t3_sub: 'WooCommerce & Académies',
  cmp_r1_label: 'Idéal pour',
  cmp_r1_c1: 'PME, agences, startups et ONG',
  cmp_r1_c2: 'Organisations dépassant les thèmes standards',
  cmp_r1_c3: 'Boutiques en ligne, marques & centres de formation',
  cmp_r2_label: 'Délai habituel',
  cmp_r2_c1: '2 – 3 semaines',
  cmp_r2_c2: '3 – 5 semaines',
  cmp_r2_c3: '3 – 6 semaines',
  cmp_r3_label: 'UI responsive & points de rupture mobile',
  cmp_included: 'Inclus',
  cmp_r4_label: 'Modèles réutilisables Elementor Pro',
  cmp_full_build: 'Intégration complète',
  cmp_opt_hybrid: 'Hybride en option',
  cmp_r5_label: 'Logique PHP, CPT & workflows ACF',
  cmp_r5_c1: 'Types de contenus standards',
  cmp_r5_c2: 'Code de thème sur mesure',
  cmp_r5_c3: 'Extensions dédiées',
  cmp_r6_label: 'Catalogue, panier ou inscription aux cours',
  cmp_r6_c2: 'Annuaires structurés',
  cmp_r6_c3: 'Produits / Modules LMS',
  cmp_r7_label: 'Passerelles de paiement (Paystack / International)',
  cmp_r7_c1: 'Formulaires de contact & WhatsApp',
  cmp_r7_c2: 'Formulaires / recherches sur mesure',
  cmp_r7_c3: 'Paiement testé en conditions réelles',
  cmp_r8_label: 'SEO on-page & optimisation de vitesse',
  cmp_lean_code: 'Code léger et rapide',
  cmp_r9_label: 'Hébergement, SSL & messagerie pro',
  cmp_r10_label: 'Prise en main & support post-lancement',
  cmp_r10_c1: 'Passation + support lancement',
  cmp_r10_c2: 'Documentation + support',
  cmp_r10_c3: 'Formation admin + support',
  cmp_next_step: 'Étape suivante',
  cmp_req_scope: 'Demander un devis',

  // Case Studies
  case_kicker: 'Études de cas',
  case_title: 'Comment de vrais projets sont structurés et développés.',
  case_lead:
    'Un aperçu détaillé des choix techniques sur un projet client associatif, un produit marketplace et un thème LMS en cours.',
  case_tab_1: '01. Global Help Initiative',
  case_tab_2: '02. Shoziq Connect',
  case_tab_3: '03. Idea Vector Academy',
  case_tech_label: 'Approche technique',
  case_deliv_label: 'Livrables clés',
  case_arch_label: 'Axe d’architecture',
  case_scope_label: 'Périmètre actuel',
  case_1_type: 'Organisation à but non lucratif',
  case_1_desc:
    'GHSEI avait besoin d’un site institutionnel fiable pour présenter ses formations, ses partenariats RSE et permettre aux employeurs et institutions de vérifier les certificats des participants en ligne.',
  case_1_tech:
    'Contenus structurés sous WordPress avec Custom Post Types (CPT) et Advanced Custom Fields (ACF) pour faciliter la publication par l’équipe, couplés à un système de vérification PHP sur mesure.',
  case_1_deliv:
    'Pages programmes et RSE, outil de vérification de certificats en PHP, champs d’administration structurés, déploiement SSL et mise en page responsive.',
  case_1_cta: 'Visiter globalhelpinitiative.org',
  case_1_status_tag: 'Site client en ligne',
  case_2_desc:
    'Les organisateurs d’événements peinent souvent à comparer des DJs, musiciens, producteurs, animateurs et lieux par ville pour les contacter directement. Shoziq Connect répond à ce besoin par un annuaire ciblé.',
  case_2_tech:
    'Développé avec React, Vite et Tailwind CSS sur une base Supabase pour les profils et la modération admin, prêt pour Capacitor, avec recherche par ville menant directement à la réservation WhatsApp.',
  case_2_deliv:
    'Recherche par catégorie et par ville, fiches profil structurées, workflow d’approbation admin des inscriptions et redirection directe vers WhatsApp.',
  case_2_cta: 'Ouvrir shoziq.vercel.app',
  case_2_status_tag: 'Phase 1 en ligne',
  case_3_status_pill: 'Actuellement en développement',
  case_3_desc:
    'Idea Vector Academy est conçu comme un environnement d’apprentissage dédié sous WordPress, associant un thème développé sur mesure et une structure LMS pensée pour une navigation fluide.',
  case_3_tech:
    'Développement d’un thème WordPress sur mesure en PHP, HTML, CSS et JavaScript afin que les catalogues de cours, modules et vues étudiants restent légers et fidèles à la marque Idea Vector.',
  case_3_deliv:
    'Templates de thème sur mesure, intégration de la hiérarchie de cours LMS, parcours d’inscription étudiant et vues de lecture responsive — actuellement en développement actif.',
  case_3_cta: 'Discuter d’un projet LMS',

  // About & Capabilities
  about_kicker: 'À propos',
  about_title: 'Un développement WordPress pragmatique ancré dans la mise en production réelle.',
  about_p1:
    'Je suis Temperate Okhiria, développeur WordPress basé à Lagos, au Nigéria, collaborant avec des entreprises, ONG et fondateurs au niveau local et international.',
  about_p2:
    'Mon accompagnement couvre tout le cycle d’un site en production : développement local sous XAMPP, templates PHP sur mesure, systèmes Elementor Pro, boutiques WooCommerce, plateformes LMS, hébergement, SSL et e-mails professionnels.',
  about_p3:
    'En parallèle de WordPress, je maîtrise HTML, CSS, JavaScript, React et PHP pour concevoir des fonctionnalités sur mesure ou des interfaces front-end lorsque les extensions standards ne suffisent plus.',
  about_connect: 'Réseaux',
  cap_kicker: 'Technologies & Compétences',
  cap_1_title: 'WordPress & CMS',
  cap_1_i1: 'Développement de thèmes WordPress sur mesure',
  cap_1_i2: 'Systèmes de design Elementor Pro',
  cap_1_i3: 'Advanced Custom Fields (ACF)',
  cap_1_i4: 'Custom Post Types (CPT)',
  cap_1_i5: 'Migration de contenu & refontes',
  cap_2_title: 'E-Commerce & Formation',
  cap_2_i1: 'Boutiques WooCommerce',
  cap_2_i2: 'Intégration de passerelles de paiement',
  cap_2_i3: 'Plateformes WordPress LMS',
  cap_2_i4: 'Parcours de cours & d’inscription',
  cap_2_i5: 'Annuaires & marketplaces',
  cap_3_title: 'Front-End & Code',
  cap_3_i1: 'HTML5 sémantique & CSS3 moderne',
  cap_3_i2: 'JavaScript Vanilla (ES6+)',
  cap_3_i3: 'Applications React & Vite',
  cap_3_i4: 'PHP pour logique WordPress sur mesure',
  cap_3_i5: 'Interfaces responsives et accessibles',
  cap_4_title: 'Déploiement & Maintenance',
  cap_4_i1: 'Migration locale XAMPP vers production',
  cap_4_i2: 'Nom de domaine, DNS & hébergement',
  cap_4_i3: 'SSL & sécurisation WordPress',
  cap_4_i4: 'Configuration d’e-mails professionnels',
  cap_4_i5: 'SEO on-page & optimisation de vitesse',

  // Process
  proc_kicker: 'Méthodologie',
  proc_title: 'Un processus clair, du cahier des charges au lancement.',
  proc_lead:
    'Des étapes définies et une communication directe pour que mes clients au Nigéria et à l’international suivent toujours l’avancement réel de leur projet.',
  proc_1_title: 'Découverte & Cadrage',
  proc_1_desc:
    'Nous analysons vos objectifs, votre public cible, les fonctionnalités attendues et vos délais pour établir un périmètre précis avant de coder.',
  proc_2_title: 'Structure & Design',
  proc_2_desc:
    'L’arborescence, la hiérarchie de l’information et les gabarits de pages sont définis en priorité afin de garantir la clarté sur tous les écrans.',
  proc_3_title: 'Développement & Intégration',
  proc_3_desc:
    'Votre site est développé proprement — via des templates de thème WordPress sur mesure, Elementor Pro, WooCommerce ou une architecture LMS.',
  proc_4_title: 'Recette & Mise en ligne',
  proc_4_desc:
    'Tests multi-appareils, optimisation SEO et performance, certificat SSL, routage DNS et configuration des e-mails assurent un lancement serein.',

  // FAQ
  faq_kicker: 'Questions fréquentes',
  faq_title: 'Questions fréquentes',
  faq_lead:
    'Des réponses précises sur le cadrage, les tarifs, les délais et l’accompagnement après la mise en ligne de votre site WordPress.',
  faq_btn: 'Poser une question',
  faq_q1: 'Comment sont structurés les tarifs pour un projet WordPress ?',
  faq_a1:
    'Chaque projet est chiffré selon son périmètre réel : nombre de pages, utilisation d’Elementor Pro ou thème WordPress PHP sur mesure, fonctionnalités WooCommerce ou LMS et intégrations tierces. Après notre échange initial, vous recevez un devis forfaitaire détaillé avec paiement par jalons (en NGN ou en USD/EUR pour les clients internationaux) avant tout démarrage.',
  faq_q2: 'Quels sont les délais habituels entre le lancement et la mise en ligne ?',
  faq_a2:
    'Un site corporate ou vitrine ciblé sous WordPress et Elementor Pro demande généralement 2 à 3 semaines une fois vos textes et visuels prêts. Les thèmes WordPress sur mesure, boutiques WooCommerce ou académies LMS nécessitent en moyenne 3 à 6 semaines selon la taille du catalogue et les workflows de paiement ou d’inscription.',
  faq_q3: 'Quel support et quelle passation fournissez-vous après le lancement ?',
  faq_a3:
    'Chaque mise en ligne inclut des tests multi-écrans, la configuration SSL, la mise en place des e-mails professionnels et une session de formation pratique pour que votre équipe mette à jour pages, articles ou produits en toute autonomie. Vous bénéficiez également d’une période de support post-lancement pour les ajustements et correctifs, avec maintenance continue en option.',
  faq_q4: 'Dois-je déjà disposer d’un hébergement, d’un domaine et de mes textes avant de démarrer ?',
  faq_a4:
    'Si vous possédez déjà votre nom de domaine et votre hébergement, je travaille directement dessus ; sinon, je vous conseille pour choisir et configurer une solution fiable. Le développement sur environnement de test peut commencer immédiatement pendant que vous finalisez vos textes et images.',
  faq_q5: 'Pouvez-vous intégrer des moyens de paiement nigérians et internationaux ou des fonctions sur mesure ?',
  faq_a5:
    'Oui. Pour WooCommerce et les plateformes LMS, je configure aussi bien les passerelles nigérianes (comme Paystack et Flutterwave) que les solutions internationales (Stripe, cartes bancaires), ainsi que les règles de livraison et e-mails de commande. Lorsque les plugins du marché ne suffisent pas, je développe la logique WordPress sur mesure en PHP, CPT et ACF.',

  // Testimonials
  test_kicker: 'Retours clients',
  test_title: 'Ce que disent les clients de notre collaboration.',
  test_lead:
    'Témoignages de dirigeants d’entreprise et responsables de programmes sur la clarté, le suivi et la qualité d’exécution.',
  test_1_role: 'Associé gérant, Crestline Advisory · Lagos',
  test_1_tag: 'Site corporate WordPress',
  test_1_quote:
    '« Temperate a transformé notre site corporate encombré en une plateforme WordPress rapide et claire que notre équipe peut gérer facilement. La communication était structurée dès le premier jour et chaque détail mobile a été soigné avant la mise en ligne. »',
  test_2_role: 'Directrice des programmes, Civic Learning Hub · Abuja',
  test_2_tag: 'Portail WordPress & PHP sur mesure',
  test_2_quote:
    '« Nous avions besoin de pages de programmes structurées et d’un outil de vérification simple sans multiplier les extensions lourdes. Temperate a livré des templates WordPress propres, configuré le SSL et les e-mails, puis formé notre équipe à la publication. »',
  test_3_role: 'Fondateur, LearnBridge Retail · Lagos',
  test_3_tag: 'Boutique WooCommerce',
  test_3_quote:
    '« Travailler avec Temperate a rendu le lancement de notre catalogue WooCommerce serein. Les fiches produits chargent vite sur réseau mobile, les tests de paiement étaient rigoureux et la prise de commande WhatsApp fonctionne parfaitement pour nos clients. »',

  // Contact Section & Contact Page
  contact_page_kicker: 'Démarrer un projet',
  contact_page_title: 'Parlons de votre projet WordPress ou web.',
  contact_page_lead:
    'Disponible pour les entreprises nigérianes et internationales souhaitant un site vitrine, un thème WordPress sur mesure, un site Elementor Pro, une boutique WooCommerce, une refonte ou une académie LMS.',
  contact_channels_kicker: 'Canaux directs',
  contact_channels_title: 'Contactez-moi directement ou envoyez votre cahier des charges.',
  contact_channels_lead:
    'Basé à Lagos, Nigéria (WAT · UTC+1). Réponse habituelle sous 24 heures.',
  contact_home_title: 'Prêt à créer ou moderniser votre site WordPress ?',
  contact_home_lead:
    'Présentez brièvement votre projet ou envoyez un message rapide sur WhatsApp. Je vous réponds sous 24 heures.',
  contact_wa_label: 'WhatsApp (Réponse la plus rapide)',
  contact_email_label: 'E-mail direct',
  contact_email_label_short: 'E-mail',

  // Contact Form
  form_home_title: 'Discuter de votre projet',
  form_home_subtitle: 'Parlez-moi de vos objectifs, de vos délais et du service recherché.',
  form_page_title: 'Envoyer une demande de projet',
  form_page_subtitle: 'Décrivez ce que vous souhaitez réaliser et je vous répondrai avec les prochaines étapes.',
  form_fname_label: 'Prénom *',
  form_lname_label: 'Nom',
  form_optional: '(Optionnel)',
  form_email_label: 'Adresse e-mail *',
  form_email_ph: 'vous@entreprise.com',
  form_phone_label: 'Téléphone / WhatsApp',
  form_service_label: 'Service souhaité *',
  form_service_ph: 'Sélectionnez un service...',
  form_service_other: 'Autre projet Web / Front-End',
  form_timeline_label: 'Délai souhaité',
  form_tl_flex: 'Flexible / En réflexion',
  form_tl_asap: 'Urgent (1–2 semaines)',
  form_tl_month: 'Ce mois-ci (2–4 semaines)',
  form_tl_later: 'Dans 1 à 2 mois',
  form_msg_label: 'Détails du projet *',
  form_msg_ph: 'Présentez votre organisation, vos objectifs et vos délais...',
  form_home_msg_ph: 'Décrivez brièvement votre activité, ce que vous souhaitez créer ou refondre, et votre échéance...',
  form_fb_wa: 'Envoyer via WhatsApp',
  form_fb_email: 'Ouvrir dans l’application e-mail',
  form_submit_btn: 'Envoyer la demande',
  form_success_kicker: 'Demande envoyée',
  form_success_title: 'Merci pour votre message.',
  form_success_desc:
    'Votre demande de projet a bien été reçue. Je vais étudier votre brief et vous répondre sous 24 heures.',
  form_reset_btn: 'Envoyer un autre message',

  // 404 Page
  err_kicker: 'Erreur 404 · Page introuvable',
  err_title: 'Cette page est introuvable.',
  err_lead:
    'Le lien que vous avez suivi est peut-être obsolète ou mal saisi. Vous pouvez revenir à l’accueil, découvrir nos réalisations WordPress ou me contacter directement.',
  err_btn_home: 'Retour à l’accueil',
  err_btn_projects: 'Voir les projets',
  err_link_services: 'Services & Formules WordPress',
  err_link_cases: 'Études de cas projets',
  err_link_faq: 'Questions fréquentes',
  err_link_contact: 'Démarrer une demande de projet'
};

let currentLang = 'en';
try {
  if (localStorage.getItem('lang') === 'fr') {
    currentLang = 'fr';
  }
} catch (e) {
  currentLang = 'en';
}

function tr(enText, frText) {
  return currentLang === 'fr' ? frText : enText;
}

const langToggleContainer = document.getElementById('langToggle');
const langButtons = langToggleContainer
  ? langToggleContainer.querySelectorAll('.lang-btn[data-lang]')
  : [];

const currentPage = window.location.pathname.split('/').pop() || 'index.html';

/* ── NAV SCROLL, PROGRESS BAR & ACTIVE LINK ── */
const siteHeader = document.getElementById('mainNav');
const scrollProgressBar = document.getElementById('scrollProgressBar');
let scrollTicking = false;

function updateScrollUI() {
  scrollTicking = false;
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }
  if (scrollProgressBar) {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
}

function requestScrollUIUpdate() {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }
}

if (siteHeader || scrollProgressBar) {
  window.addEventListener('scroll', requestScrollUIUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUIUpdate, { passive: true });
  updateScrollUI();
}

/* ── DARK MODE THEME TOGGLE ── */
const themeToggleBtn = document.getElementById('themeToggle');

function applyTheme(isDark, persist = false) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    const themeLabel = isDark
      ? tr('Switch to light mode', 'Passer en mode clair')
      : tr('Switch to dark mode', 'Passer en mode sombre');
    themeToggleBtn.setAttribute('aria-label', themeLabel);
    themeToggleBtn.setAttribute(
      'title',
      tr('Toggle color theme', 'Changer le thème de couleur')
    );
  }
  if (persist) {
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }
}

let savedDark = document.body.classList.contains('dark-mode');
try {
  savedDark = localStorage.getItem('theme') === 'dark';
} catch (e) {
  // Keep current body state if storage is unavailable
}
applyTheme(savedDark, false);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark-mode');
    applyTheme(nextDark, true);
  });
}

document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach((link) => {
  const href = link.getAttribute('href') || '';
  if (
    href === currentPage ||
    href === `/${currentPage}` ||
    (currentPage === '' && (href === 'index.html' || href === '/index.html'))
  ) {
    link.classList.add('active');
  }
});

/* ── MOBILE DRAWER ── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

function setMobileNavState(isOpen) {
  if (!hamburger || !mobileNav) return;
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileNav.classList.toggle('open', isOpen);
  if (mobileNavBackdrop) {
    mobileNavBackdrop.classList.toggle('open', isOpen);
  }
  document.body.classList.toggle('nav-open', isOpen);
}

function closeMobileNav() {
  setMobileNavState(false);
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const willOpen = !mobileNav.classList.contains('open');
    setMobileNavState(willOpen);
  });

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
  }

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileNav();
      hamburger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      closeMobileNav();
    }
  });
}

/* ── REVEAL ON SCROLL (Intersection Observer for All Sections & Cards) ── */
const revealSections = document.querySelectorAll('main > section');
const revealEls = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealAllImmediately() {
  revealSections.forEach((sec) => sec.classList.add('in'));
  revealEls.forEach((el) => el.classList.add('in'));
}

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  if (revealSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -36px 0px' }
    );

    revealSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        section.classList.add('in');
      } else {
        sectionObserver.observe(section);
      }
    });
  }

  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('in');
      } else {
        revealObserver.observe(el);
      }
    });
  }
} else {
  revealAllImmediately();
}

/* ── PORTFOLIO FILTERS (Category, Stack, Search & Counts) ── */
const filterTabs = document.querySelectorAll('[data-filter]');
const stackTabs = document.querySelectorAll('[data-stack-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');
const projectSearchInput = document.getElementById('projectSearch');
const clearProjectSearchBtn = document.getElementById('clearProjectSearch');
const filterResultsText = document.getElementById('filterResultsText');
const resetProjectFiltersBtn = document.getElementById('resetProjectFilters');
const emptyResetFiltersBtn = document.getElementById('emptyResetFilters');
const projectsEmptyState = document.getElementById('projectsEmpty');
const filterCountBadges = document.querySelectorAll('[data-filter-count]');

let refreshProjectFilters = null;

if (projectCards.length > 0 && (filterTabs.length > 0 || stackTabs.length > 0 || projectSearchInput)) {
  let activeCategory = 'all';
  let activeStack = 'all';
  let searchQuery = '';

  const pageParams = new URLSearchParams(window.location.search);
  const initialCategory = pageParams.get('category');
  const initialStack = pageParams.get('stack');
  const initialSearch = pageParams.get('q');

  if (initialCategory && Array.from(filterTabs).some((t) => t.getAttribute('data-filter') === initialCategory)) {
    activeCategory = initialCategory;
  }
  if (initialStack && Array.from(stackTabs).some((t) => t.getAttribute('data-stack-filter') === initialStack)) {
    activeStack = initialStack;
  }
  if (initialSearch && projectSearchInput) {
    searchQuery = initialSearch.trim().toLowerCase();
    projectSearchInput.value = initialSearch.trim();
  }

  function cardMatchesStackAndSearch(card) {
    const stackList = (card.getAttribute('data-stack') || '').split(/\s+/).filter(Boolean);
    const matchesStack = activeStack === 'all' || stackList.includes(activeStack);

    if (!searchQuery) return matchesStack;

    const haystack = [
      card.getAttribute('data-keywords') || '',
      card.querySelector('.project-title')?.textContent || '',
      card.querySelector('.project-desc')?.textContent || '',
      card.querySelector('.project-meta-line')?.textContent || ''
    ]
      .join(' ')
      .toLowerCase();

    return matchesStack && haystack.includes(searchQuery);
  }

  function applyProjectFilters() {
    let visibleCount = 0;
    const categoryCounts = { all: 0, client: 0, product: 0, development: 0 };

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category') || '';
      const matchesMeta = cardMatchesStackAndSearch(card);

      if (matchesMeta) {
        categoryCounts.all += 1;
        if (Object.prototype.hasOwnProperty.call(categoryCounts, category)) {
          categoryCounts[category] += 1;
        }
      }

      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const show = matchesCategory && matchesMeta;

      card.classList.toggle('is-hidden', !show);
      if (show) {
        visibleCount += 1;
        card.classList.add('in');
      }
    });

    filterTabs.forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === activeCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    stackTabs.forEach((btn) => {
      const isActive = btn.getAttribute('data-stack-filter') === activeStack;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    filterCountBadges.forEach((badge) => {
      const key = badge.getAttribute('data-filter-count');
      if (key && Object.prototype.hasOwnProperty.call(categoryCounts, key)) {
        badge.textContent = String(categoryCounts[key]);
      }
    });

    const isFiltered = activeCategory !== 'all' || activeStack !== 'all' || searchQuery !== '';

    if (filterResultsText) {
      const total = projectCards.length;
      if (currentLang === 'fr') {
        filterResultsText.textContent =
          visibleCount <= 1
            ? `Affichage de ${visibleCount} sur ${total} projets`
            : `Affichage de ${visibleCount} sur ${total} projets`;
      } else {
        filterResultsText.textContent =
          visibleCount === 1
            ? `Showing 1 of ${total} projects`
            : `Showing ${visibleCount} of ${total} projects`;
      }
    }

    if (resetProjectFiltersBtn) {
      resetProjectFiltersBtn.hidden = !isFiltered;
    }

    if (clearProjectSearchBtn) {
      clearProjectSearchBtn.hidden = searchQuery === '';
    }

    if (projectsEmptyState) {
      projectsEmptyState.hidden = visibleCount > 0;
    }

    requestScrollUIUpdate();
  }

  refreshProjectFilters = applyProjectFilters;

  function resetAllProjectFilters() {
    activeCategory = 'all';
    activeStack = 'all';
    searchQuery = '';
    if (projectSearchInput) {
      projectSearchInput.value = '';
    }
    applyProjectFilters();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.getAttribute('data-filter') || 'all';
      applyProjectFilters();
    });
  });

  stackTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeStack = tab.getAttribute('data-stack-filter') || 'all';
      applyProjectFilters();
    });
  });

  if (projectSearchInput) {
    projectSearchInput.addEventListener('input', () => {
      searchQuery = projectSearchInput.value.trim().toLowerCase();
      applyProjectFilters();
    });
  }

  if (clearProjectSearchBtn && projectSearchInput) {
    clearProjectSearchBtn.addEventListener('click', () => {
      projectSearchInput.value = '';
      searchQuery = '';
      applyProjectFilters();
      projectSearchInput.focus();
    });
  }

  if (resetProjectFiltersBtn) {
    resetProjectFiltersBtn.addEventListener('click', resetAllProjectFilters);
  }

  if (emptyResetFiltersBtn) {
    emptyResetFiltersBtn.addEventListener('click', resetAllProjectFilters);
  }

  applyProjectFilters();
}

/* ── CASE STUDY TABS ── */
const caseTabs = document.querySelectorAll('[data-case-tab]');
const casePanels = document.querySelectorAll('[data-case-panel]');

if (caseTabs.length > 0 && casePanels.length > 0) {
  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-case-tab');

      caseTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      casePanels.forEach((panel) => {
        const isMatch = panel.getAttribute('data-case-panel') === target;
        panel.classList.toggle('active', isMatch);
      });
      requestScrollUIUpdate();
    });
  });
}

/* ── FAQ ACCORDION ── */
const faqAccordion = document.getElementById('faqAccordion');
if (faqAccordion) {
  const faqItems = faqAccordion.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');

      faqItems.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector('.faq-trigger');
        const otherPanel = otherItem.querySelector('.faq-panel');
        const isTarget = otherItem === item && willOpen;

        otherItem.classList.toggle('open', isTarget);
        if (otherTrigger) {
          otherTrigger.setAttribute('aria-expanded', String(isTarget));
        }
        if (otherPanel) {
          otherPanel.setAttribute('aria-hidden', String(!isTarget));
        }
      });

      window.setTimeout(requestScrollUIUpdate, 320);
    });
  });
}

/* ── TESTIMONIAL CAROUSEL ── */
const testimonialCarousel = document.getElementById('testimonialCarousel');
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');
const testimonialCounter = document.getElementById('testimonialCounter');
const testimonialDots = document.querySelectorAll('.carousel-dot[data-slide]');

if (testimonialCarousel && testimonialTrack) {
  const slides = testimonialTrack.querySelectorAll('.testimonial-slide');
  const totalSlides = slides.length;
  let currentSlide = 0;
  let autoTimer = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateCarousel(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    if (testimonialCounter) {
      const currentNum = String(currentSlide + 1).padStart(2, '0');
      const totalNum = String(totalSlides).padStart(2, '0');
      testimonialCounter.textContent = `${currentNum} / ${totalNum}`;
    }

    testimonialDots.forEach((dot, idx) => {
      const isActive = idx === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  function startAutoAdvance() {
    if (prefersReducedMotion || totalSlides <= 1) return;
    stopAutoAdvance();
    autoTimer = window.setInterval(() => {
      updateCarousel(currentSlide + 1);
    }, 6500);
  }

  function stopAutoAdvance() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (testimonialPrev) {
    testimonialPrev.addEventListener('click', () => {
      updateCarousel(currentSlide - 1);
      startAutoAdvance();
    });
  }

  if (testimonialNext) {
    testimonialNext.addEventListener('click', () => {
      updateCarousel(currentSlide + 1);
      startAutoAdvance();
    });
  }

  testimonialDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-slide'));
      if (!Number.isNaN(idx)) {
        updateCarousel(idx);
        startAutoAdvance();
      }
    });
  });

  testimonialCarousel.addEventListener('mouseenter', stopAutoAdvance);
  testimonialCarousel.addEventListener('mouseleave', startAutoAdvance);
  testimonialCarousel.addEventListener('focusin', stopAutoAdvance);
  testimonialCarousel.addEventListener('focusout', startAutoAdvance);

  testimonialCarousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updateCarousel(currentSlide - 1);
      startAutoAdvance();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      updateCarousel(currentSlide + 1);
      startAutoAdvance();
    }
  });

  updateCarousel(0);
  startAutoAdvance();
}

/* ── SERVICE PRE-SELECTION INTO CONTACT FORM ── */
function applyServiceSelection(serviceName) {
  const select = document.getElementById('fservice');
  if (!select || !serviceName) return;
  const options = Array.from(select.options);
  const match = options.find(
    (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
  );
  if (match) {
    select.value = match.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

/* ── CONTACT FORM SUBMISSION (Field-Level Real-Time & Submit Validation) ── */
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const formFallbackActions = document.getElementById('formFallbackActions');
const fallbackWhatsApp = document.getElementById('fallbackWhatsApp');
const fallbackEmail = document.getElementById('fallbackEmail');
const formContent = document.getElementById('formContent');
const formSuccess = document.getElementById('formSuccess');
const formSummary = document.getElementById('formSummary');
const submitBtn = document.getElementById('submitBtn');
const resetFormBtn = document.getElementById('resetFormBtn');

const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const femailInput = document.getElementById('femail');
const fphoneInput = document.getElementById('fphone');
const fserviceSelect = document.getElementById('fservice');
const ftimelineSelect = document.getElementById('ftimeline');
const fmsgInput = document.getElementById('fmsg');
const fmsgCount = document.getElementById('fmsgCount');
const honeypotInput = document.getElementById('fwebsite');

const originalSubmitHTML = submitBtn ? submitBtn.innerHTML : 'Send Inquiry';
const touchedFields = new Set();
let lastSubmittedPayload = null;
let lastFormErrorState = null;

function createAlertIcon() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('cx', '12');
  circle.setAttribute('cy', '12');
  circle.setAttribute('r', '10');
  svg.appendChild(circle);

  const line1 = document.createElementNS(svgNS, 'line');
  line1.setAttribute('x1', '12');
  line1.setAttribute('y1', '8');
  line1.setAttribute('x2', '12');
  line1.setAttribute('y2', '12');
  svg.appendChild(line1);

  const line2 = document.createElementNS(svgNS, 'line');
  line2.setAttribute('x1', '12');
  line2.setAttribute('y1', '16');
  line2.setAttribute('x2', '12.01');
  line2.setAttribute('y2', '16');
  svg.appendChild(line2);

  return svg;
}

function updateMessageCounter() {
  if (!fmsgInput || !fmsgCount) return;
  const len = fmsgInput.value.trim().length;
  const rawLen = fmsgInput.value.length;
  fmsgCount.classList.remove('is-short', 'is-ready');

  if (len === 0) {
    fmsgCount.textContent =
      currentLang === 'fr'
        ? `${rawLen} / 1500 · Min. 20`
        : `${rawLen} / 1500 · Min 20`;
  } else if (len < 20) {
    const remaining = 20 - len;
    fmsgCount.textContent =
      currentLang === 'fr'
        ? `${rawLen} / 1500 · encore ${remaining}`
        : `${rawLen} / 1500 · ${remaining} more needed`;
    fmsgCount.classList.add('is-short');
  } else {
    fmsgCount.textContent =
      currentLang === 'fr'
        ? `${rawLen} / 1500 · Prêt`
        : `${rawLen} / 1500 · Ready`;
    fmsgCount.classList.add('is-ready');
  }
}

const fieldValidators = {
  fname(val) {
    const trimmed = val.trim();
    if (!trimmed) {
      return tr('Please enter your first name.', 'Veuillez saisir votre prénom.');
    }
    if (trimmed.length < 2) {
      return tr(
        'First name must be at least 2 characters.',
        'Le prénom doit contenir au moins 2 caractères.'
      );
    }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,60}$/.test(trimmed)) {
      return tr(
        'Please enter a valid name without numbers or special symbols.',
        'Veuillez saisir un prénom valide sans chiffres ni symboles.'
      );
    }
    return '';
  },
  lname(val) {
    const trimmed = val.trim();
    if (!trimmed) return '';
    if (trimmed.length < 2) {
      return tr(
        'Last name must be at least 2 characters if provided.',
        'Le nom doit contenir au moins 2 caractères s’il est renseigné.'
      );
    }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,60}$/.test(trimmed)) {
      return tr(
        'Please enter a valid last name.',
        'Veuillez saisir un nom de famille valide.'
      );
    }
    return '';
  },
  femail(val) {
    const trimmed = val.trim();
    if (!trimmed) {
      return tr(
        'Please enter your email address.',
        'Veuillez saisir votre adresse e-mail.'
      );
    }
    if (/\s/.test(trimmed) || trimmed.includes('..')) {
      return tr(
        'Email addresses cannot contain spaces or consecutive dots.',
        'L’adresse e-mail ne peut pas contenir d’espaces ni de points consécutifs.'
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(trimmed)) {
      return tr(
        'Please enter a valid email address (e.g., name@company.com).',
        'Veuillez saisir une adresse e-mail valide (ex. nom@entreprise.com).'
      );
    }
    return '';
  },
  fphone(val) {
    const trimmed = val.trim();
    if (!trimmed) return '';
    if (!/^[+\d\s().-]+$/.test(trimmed)) {
      return tr(
        'Phone number may only contain digits, +, spaces, hyphens, or parentheses.',
        'Le numéro ne peut contenir que des chiffres, +, espaces, tirets ou parenthèses.'
      );
    }
    const digitsOnly = trimmed.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      return tr(
        'Please enter a valid phone or WhatsApp number (7–15 digits).',
        'Veuillez saisir un numéro de téléphone ou WhatsApp valide (7 à 15 chiffres).'
      );
    }
    return '';
  },
  fservice(val) {
    if (!val) {
      return tr(
        'Please select the service you need.',
        'Veuillez sélectionner le service souhaité.'
      );
    }
    return '';
  },
  fmsg(val) {
    const trimmed = val.trim();
    if (!trimmed) {
      return tr(
        'Please share a brief overview of your project.',
        'Veuillez décrire brièvement votre projet.'
      );
    }
    if (trimmed.length < 20) {
      const rem = 20 - trimmed.length;
      return currentLang === 'fr'
        ? `Veuillez ajouter au moins 20 caractères (encore ${rem}) afin que je comprenne votre besoin.`
        : `Please add at least 20 characters (${rem} more) so I understand your scope.`;
    }
    if (trimmed.length > 1500) {
      return tr(
        'Project details must be 1500 characters or fewer.',
        'Les détails du projet doivent comporter au maximum 1500 caractères.'
      );
    }
    return '';
  }
};

function setFieldState(inputEl, errorMessage, showSuccess = false) {
  if (!inputEl) return true;
  const group = inputEl.closest('.form-group');
  const errorEl = document.getElementById(`${inputEl.id}-error`);
  const hasError = Boolean(errorMessage);

  if (group) {
    group.classList.toggle('has-error', hasError);
    group.classList.toggle('has-success', !hasError && showSuccess && inputEl.value.trim() !== '');
  }

  inputEl.setAttribute('aria-invalid', hasError ? 'true' : 'false');

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.toggle('visible', hasError);
    if (hasError) {
      errorEl.appendChild(createAlertIcon());
      errorEl.appendChild(document.createTextNode(errorMessage));
    }
  }

  return !hasError;
}

function validateSingleField(inputEl, forceDisplay = false) {
  if (!inputEl || !Object.prototype.hasOwnProperty.call(fieldValidators, inputEl.id)) {
    return true;
  }
  const errorMessage = fieldValidators[inputEl.id](inputEl.value);
  const group = inputEl.closest('.form-group');
  const shouldDisplay =
    forceDisplay ||
    touchedFields.has(inputEl.id) ||
    (group && (group.classList.contains('has-error') || group.classList.contains('has-success')));

  if (!shouldDisplay) {
    return !errorMessage;
  }

  return setFieldState(inputEl, errorMessage, true);
}

function showFormError(message, errorMeta = null) {
  if (!formFeedback) return;
  lastFormErrorState = errorMeta;
  formFeedback.textContent = message;
  formFeedback.className = 'form-feedback error';
}

function clearFormError() {
  lastFormErrorState = null;
  if (formFeedback) {
    formFeedback.textContent = '';
    formFeedback.className = 'form-feedback';
  }
  if (formFallbackActions) {
    formFallbackActions.classList.remove('visible');
    formFallbackActions.hidden = true;
  }
}

function populateFallbackLinks(payload) {
  const lines = [
    tr(
      "Hello Temperate, I'd like to discuss a project.",
      'Bonjour Temperate, je souhaite discuter d’un projet.'
    ),
    `${tr('Name', 'Nom')}: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `${tr('Phone/WhatsApp', 'Téléphone/WhatsApp')}: ${payload.phone}` : '',
    `Service: ${payload.service}`,
    payload.timeline ? `${tr('Timeline', 'Délai')}: ${payload.timeline}` : '',
    `${tr('Project Details', 'Détails du projet')}: ${payload.message}`
  ].filter(Boolean);

  const bodyText = lines.join('\n');

  if (fallbackWhatsApp) {
    fallbackWhatsApp.href = `https://wa.me/2348035498494?text=${encodeURIComponent(bodyText)}`;
  }
  if (fallbackEmail) {
    const subject = `${tr('Project Inquiry', 'Demande de projet')}: ${payload.service} (${payload.name})`;
    fallbackEmail.href = `mailto:otemperate@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }
  if (formFallbackActions) {
    formFallbackActions.hidden = false;
    formFallbackActions.classList.add('visible');
  }
}

function renderSuccessSummary(payload) {
  if (!formSummary) return;
  lastSubmittedPayload = payload;
  formSummary.textContent = '';

  const rows = [
    [tr('Name', 'Nom'), payload.name],
    ['Email', payload.email],
    payload.phone ? [tr('Phone / WhatsApp', 'Téléphone / WhatsApp'), payload.phone] : null,
    ['Service', payload.service],
    payload.timeline ? [tr('Timeline', 'Délai'), payload.timeline] : null
  ].filter(Boolean);

  rows.forEach(([key, val]) => {
    const row = document.createElement('div');
    row.className = 'form-summary-row';

    const keyEl = document.createElement('span');
    keyEl.className = 'form-summary-key';
    keyEl.textContent = key;

    const valEl = document.createElement('span');
    valEl.className = 'form-summary-val';
    valEl.textContent = val;

    row.appendChild(keyEl);
    row.appendChild(valEl);
    formSummary.appendChild(row);
  });
}

function resetAllFieldStates() {
  touchedFields.clear();
  [fnameInput, lnameInput, femailInput, fphoneInput, fserviceSelect, fmsgInput].forEach((el) => {
    if (!el) return;
    const group = el.closest('.form-group');
    const errorEl = document.getElementById(`${el.id}-error`);
    if (group) {
      group.classList.remove('has-error', 'has-success');
    }
    el.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  });
  updateMessageCounter();
}

const validatedInputs = [fnameInput, lnameInput, femailInput, fphoneInput, fserviceSelect, fmsgInput].filter(Boolean);

validatedInputs.forEach((inputEl) => {
  const eventType = inputEl.tagName === 'SELECT' ? 'change' : 'input';

  inputEl.addEventListener('blur', () => {
    touchedFields.add(inputEl.id);
    validateSingleField(inputEl, true);
  });

  inputEl.addEventListener(eventType, () => {
    if (inputEl === fmsgInput) {
      updateMessageCounter();
    }
    if (touchedFields.has(inputEl.id) || inputEl.tagName === 'SELECT') {
      touchedFields.add(inputEl.id);
      validateSingleField(inputEl, true);
    }
    clearFormError();
  });
});

updateMessageCounter();

const urlParams = new URLSearchParams(window.location.search);
const preselectedService = urlParams.get('service');
if (preselectedService) {
  applyServiceSelection(preselectedService);
}

document.querySelectorAll('[data-select-service]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const serviceName = trigger.getAttribute('data-select-service');
    applyServiceSelection(serviceName);
  });
});

function formatValidationSummaryError(count) {
  if (currentLang === 'fr') {
    return count === 1
      ? 'Veuillez vérifier le champ mis en évidence ci-dessus avant d’envoyer votre demande.'
      : `Veuillez corriger les ${count} champs mis en évidence ci-dessus avant d’envoyer votre demande.`;
  }
  return count === 1
    ? 'Please review the highlighted field above before sending your inquiry.'
    : `Please fix the ${count} highlighted fields above before sending your inquiry.`;
}

async function handleFormSubmit(event) {
  if (event) event.preventDefault();
  clearFormError();

  const fname = fnameInput ? fnameInput.value.trim() : '';
  const lname = lnameInput ? lnameInput.value.trim() : '';
  const email = femailInput ? femailInput.value.trim() : '';
  const phone = fphoneInput ? fphoneInput.value.trim() : '';
  const service = fserviceSelect ? fserviceSelect.value : '';
  const timeline = ftimelineSelect ? ftimelineSelect.value : '';
  const msg = fmsgInput ? fmsgInput.value.trim() : '';

  const payload = {
    name: lname ? `${fname} ${lname}` : fname,
    email,
    phone,
    service,
    timeline,
    message: msg
  };

  if (honeypotInput && honeypotInput.value.trim() !== '') {
    if (formContent) formContent.style.display = 'none';
    if (formSuccess) formSuccess.classList.add('visible');
    return;
  }

  let firstInvalidEl = null;
  let errorCount = 0;

  validatedInputs.forEach((el) => {
    touchedFields.add(el.id);
    const isValid = validateSingleField(el, true);
    if (!isValid) {
      errorCount += 1;
      if (!firstInvalidEl) {
        firstInvalidEl = el;
      }
    }
  });

  if (errorCount > 0) {
    showFormError(formatValidationSummaryError(errorCount), {
      type: 'validation',
      count: errorCount
    });
    if (firstInvalidEl) {
      firstInvalidEl.focus();
    }
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '';
    const spinner = document.createElement('span');
    spinner.className = 'btn-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    submitBtn.appendChild(spinner);
    submitBtn.appendChild(
      document.createTextNode(tr('Sending Inquiry...', 'Envoi en cours...'))
    );
  }

  try {
    const res = await fetch('https://formspree.io/f/xjgdalzk', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        phone: payload.phone || 'Not provided',
        service: payload.service,
        timeline: payload.timeline || 'Flexible / Exploring',
        message: payload.message,
        _subject: `Portfolio Inquiry: ${payload.service} — ${payload.name}`
      })
    });

    if (!res.ok) {
      throw new Error('Submission failed');
    }

    renderSuccessSummary(payload);
    if (formContent) formContent.style.display = 'none';
    if (formSuccess) formSuccess.classList.add('visible');
  } catch (err) {
    showFormError(
      tr(
        'Unable to reach the form server right now. Your details are still here—use WhatsApp or your email app below to send directly.',
        'Impossible de joindre le serveur de formulaire pour le moment. Vos informations sont conservées — utilisez WhatsApp ou votre messagerie ci-dessous pour envoyer directement.'
      ),
      { type: 'network' }
    );
    populateFallbackLinks(payload);
    if (submitBtn) {
      submitBtn.innerHTML = originalSubmitHTML;
      submitBtn.disabled = false;
      applyLanguage(currentLang, false);
    }
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);
}

if (resetFormBtn) {
  resetFormBtn.addEventListener('click', () => {
    if (contactForm) contactForm.reset();
    lastSubmittedPayload = null;
    resetAllFieldStates();
    clearFormError();
    if (formSuccess) formSuccess.classList.remove('visible');
    if (formContent) formContent.style.display = 'block';
    if (submitBtn) {
      submitBtn.innerHTML = originalSubmitHTML;
      submitBtn.disabled = false;
      applyLanguage(currentLang, false);
    }
    if (fnameInput) fnameInput.focus();
  });
}

/* ── APPLY LANGUAGE (EN / FR) ── */
function applyLanguage(lang, persist = false) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  document.documentElement.lang = currentLang;

  if (currentLang === 'fr' && Object.prototype.hasOwnProperty.call(FR_PAGE_TITLES, currentPage)) {
    document.title = FR_PAGE_TITLES[currentPage];
  } else {
    document.title = ORIGINAL_PAGE_TITLE;
  }

  langButtons.forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    if (el.dataset.i18nEn === undefined) {
      el.dataset.i18nEn = el.textContent;
    }
    if (currentLang === 'fr' && Object.prototype.hasOwnProperty.call(FR_TRANSLATIONS, key)) {
      el.textContent = FR_TRANSLATIONS[key];
    } else {
      el.textContent = el.dataset.i18nEn;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!key) return;
    if (el.dataset.i18nPhEn === undefined) {
      el.dataset.i18nPhEn = el.getAttribute('placeholder') || '';
    }
    if (currentLang === 'fr' && Object.prototype.hasOwnProperty.call(FR_TRANSLATIONS, key)) {
      el.setAttribute('placeholder', FR_TRANSLATIONS[key]);
    } else {
      el.setAttribute('placeholder', el.dataset.i18nPhEn);
    }
  });

  applyTheme(document.body.classList.contains('dark-mode'), false);

  if (typeof refreshProjectFilters === 'function') {
    refreshProjectFilters();
  }

  updateMessageCounter();

  validatedInputs.forEach((el) => {
    const group = el.closest('.form-group');
    if (group && (group.classList.contains('has-error') || touchedFields.has(el.id))) {
      validateSingleField(el, true);
    }
  });

  if (lastFormErrorState && formFeedback && formFeedback.classList.contains('error')) {
    if (lastFormErrorState.type === 'validation') {
      formFeedback.textContent = formatValidationSummaryError(lastFormErrorState.count);
    } else if (lastFormErrorState.type === 'network') {
      formFeedback.textContent = tr(
        'Unable to reach the form server right now. Your details are still here—use WhatsApp or your email app below to send directly.',
        'Impossible de joindre le serveur de formulaire pour le moment. Vos informations sont conservées — utilisez WhatsApp ou votre messagerie ci-dessous pour envoyer directement.'
      );
    }
  }

  if (lastSubmittedPayload && formSuccess && formSuccess.classList.contains('visible')) {
    renderSuccessSummary(lastSubmittedPayload);
  }

  if (persist) {
    try {
      localStorage.setItem('lang', currentLang);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.getAttribute('data-lang') || 'en';
    if (nextLang !== currentLang) {
      applyLanguage(nextLang, true);
    }
  });
});

applyLanguage(currentLang, false);