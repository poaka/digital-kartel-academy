// Model : Source unique de vérité issue strictement de brief.md et des supports officiels (assets/)

import logoImage from '@assets/logo/logo.jpeg';
import flyerMain from '@assets/flyer/falayer 1.jpeg';
import flyerBlue from '@assets/flyer/flayer bleu.jpeg';
import photoStudio1 from '@assets/photos/girl image1.jpeg';
import photoStudio2 from '@assets/photos/girl image2.jpeg';
import imgMarketingDigital from '@assets/photos/marketing digital.jpeg';
import imgCommunityManagement from '@assets/photos/Community Management.jpeg';
import imgEcommerce from '@assets/photos/E-commerce.jpeg';
import imgCreationContenu from '@assets/photos/creation de contenu.jpeg';
import imgMontageVideo from '@assets/photos/montage video.jpeg';
import imgEntrepreneuriatWeb from '@assets/photos/entreprenariat web.jpeg';
import promoVideo from '@assets/videos/video1.mp4';
import bannerVideo from '@assets/videos/bannier pub.mp4';

export const ACADEMY_IDENTITY = {
  name: 'Digital Kartel Academy',
  shortName: 'DKA',
  subtitle: 'Communauté de Web Entrepreneurs',
  slogans: {
    primary: 'Boostez votre carrière digitale',
    trilogy: 'Se former • Se lancer • Réussir ensemble',
    method: 'Apprendre • Appliquer • Réussir',
    vision: 'Rêvez, Apprenez, Entreprenez',
    opportunity: "La meilleure opportunité pour réussir, c'est celle que vous créez en ligne.",
  },
  description:
    "Digital Kartel Academy vous propose des formations de courte et de longue durée aux métiers du web, directement monétisables en alliant la théorie et la pratique, avec un planning à votre convenance (cours du jour et du soir 100 % personnalisés) et un stage de perfectionnement garanti Web et Digital.",
  media: {
    logo: logoImage,
    flyerMain,
    flyerBlue,
    photoStudio1,
    photoStudio2,
    promoVideo,
    bannerVideo,
  },
};

// Balises SEO uniques (<title> et <meta name="description">) orientées bénéfices client pour chaque page
export const PAGE_SEO_CONFIG = {
  home: {
    title: 'Digital Kartel Academy | Formations de Courte et de Longue Durée aux Métiers du Digital',
    description:
      'Maîtrisez le digital à moindre coût avec Digital Kartel Academy à Yaoundé et Douala : formations de courte et de longue durée, cours du jour et du soir 100 % personnalisés, stage de perfectionnement garanti Web et Digital.',
    canonicalPath: '/',
  },
  services: {
    title: 'Nos 8 Modules de Formation Pratique & Modalités | Digital Kartel Academy',
    description:
      'Maîtrisez le digital à moindre coût : Marketing Digital, Community Management, E-Commerce, Création de Contenus, Montage Vidéo, Graphisme, Entrepreneuriat Web et SEO. Planning à votre convenance, cours du jour et du soir 100 % personnalisés.',
    canonicalPath: '/services',
  },
  about: {
    title: 'À Propos de Digital Kartel Academy | Communauté de Web Entrepreneurs',
    description:
      'Rejoignez la communauté de web entrepreneurs Digital Kartel Academy à Yaoundé, Douala, Ngaoundéré, Maroua et Bafoussam. Notre méthode : Apprendre, Appliquer, Réussir.',
    canonicalPath: '/a-propos',
  },
  contact: {
    title: 'Inscription & Contact Yaoundé et Douala | Digital Kartel Academy',
    description:
      'Inscrivez-vous à la prochaine session de Digital Kartel Academy à Yaoundé (Total Ngousso) ou Douala (Tradex Borne 10). Paiement en 1 à 3 tranches. Tél/WhatsApp : 654 98 90 61.',
    canonicalPath: '/contact',
  },
  legal: {
    title: 'Mentions Légales & Politique de Confidentialité | Digital Kartel Academy',
    description:
      'Consultez les mentions légales, les adresses des centres de Yaoundé et Douala et la politique de confidentialité du formulaire de Digital Kartel Academy.',
    canonicalPath: '/mentions-legales',
  },
};

// Liste stricte des 8 modules figurant dans la section Services de brief.md
export const TRAINING_MODULES = [
  {
    id: 'marketing-digital',
    number: '01',
    title: 'Marketing Digital (et Publicité en ligne)',
    iconName: 'Megaphone',
    image: imgMarketingDigital,
    imageAlt: 'Formation pratique en Marketing Digital et Publicité en ligne — Digital Kartel Academy',
    shortDesc:
      "Maîtrisez les stratégies d'acquisition digitale et le pilotage de campagnes publicitaires ciblées sur internet.",
    clientBenefit:
      'Attirer régulièrement de nouveaux clients qualifiés grâce à une compétence monétisable en alliant la théorie et la pratique.',
  },
  {
    id: 'community-management',
    number: '02',
    title: 'Community Management',
    iconName: 'Users',
    image: imgCommunityManagement,
    imageAlt: 'Formation pratique en Community Management et gestion des réseaux sociaux — Digital Kartel Academy',
    shortDesc:
      'Créez, planifiez et animez professionnellement des pages sur les réseaux sociaux pour les entreprises et les marques.',
    clientBenefit:
      'Bâtir une communauté active et fidèle capable de transformer vos abonnés en clients.',
  },
  {
    id: 'e-commerce',
    number: '03',
    title: 'E-Commerce',
    iconName: 'ShoppingCart',
    image: imgEcommerce,
    imageAlt: 'Formation pratique en E-Commerce et vente en ligne — Digital Kartel Academy',
    shortDesc:
      'Mettez en place et gérez une activité de vente en ligne complète, de la présentation des produits au suivi des commandes.',
    clientBenefit:
      'Vendre vos produits ou services sur internet avec un parcours client clair et rassurant.',
  },
  {
    id: 'creation-contenus',
    number: '04',
    title: 'Création de Contenus',
    iconName: 'PenTool',
    image: imgCreationContenu,
    imageAlt: 'Formation pratique en Création de Contenus digitaux — Digital Kartel Academy',
    shortDesc:
      'Concevez des publications écrites, visuelles et multimédias adaptées aux attentes de votre audience cible.',
    clientBenefit:
      'Capter immédiatement l’attention en ligne et valoriser votre savoir-faire.',
  },
  {
    id: 'montage-video',
    number: '05',
    title: 'Montage Vidéo',
    iconName: 'Film',
    image: imgMontageVideo,
    imageAlt: 'Formation pratique en Montage Vidéo professionnel sur ordinateur — Digital Kartel Academy',
    shortDesc:
      'Réalisez et montez sur ordinateur des vidéos promotionnelles dynamiques destinées aux réseaux sociaux et campagnes web.',
    clientBenefit:
      'Produire en toute autonomie des vidéos professionnelles qui renforcent votre visibilité.',
  },
  {
    id: 'graphisme',
    number: '06',
    title: 'Graphisme',
    iconName: 'Palette',
    image: photoStudio1,
    imageAlt: 'Formation pratique en Graphisme et création de supports visuels — Digital Kartel Academy',
    shortDesc:
      'Réalisez des supports visuels professionnels : affiches promotionnelles, visuels réseaux sociaux et identités graphiques.',
    clientBenefit:
      'Valoriser l’image de votre activité grâce à des supports graphiques soignés prêts pour le web et l’impression.',
  },
  {
    id: 'entrepreneuriat-web',
    number: '07',
    title: 'Entrepreneuriat Web',
    iconName: 'TrendingUp',
    image: imgEntrepreneuriatWeb,
    imageAlt: 'Formation pratique en Entrepreneuriat Web et création de business en ligne — Digital Kartel Academy',
    shortDesc:
      'Structurez votre projet numérique, positionnez votre offre de services et développez des revenus grâce au digital.',
    clientBenefit:
      'Lancer votre activité en ligne avec un accompagnement concret lors de votre stage de perfectionnement garanti Web et Digital.',
  },
  {
    id: 'referencement-naturel-seo',
    number: '08',
    title: 'Référencement Naturel (SEO)',
    iconName: 'Search',
    image: photoStudio2,
    imageAlt: 'Formation pratique en Référencement Naturel (SEO) — Digital Kartel Academy',
    shortDesc:
      'Optimisez la structure et les contenus d’un site web pour améliorer son positionnement sur les moteurs de recherche.',
    clientBenefit:
      'Générer une visibilité durable sur les moteurs de recherche pour attirer des visiteurs qualifiés.',
  },
];

export const TRAINING_MODALITIES = {
  totalDuration: 'Formations de courte et de longue durée',
  breakdown: 'un apprentissage monétisable en alliant la théorie et la pratique, suivi d’un stage de perfectionnement garanti Web et Digital',
  scheduleHeadline: 'DKA, c’est un planning à votre convenance : cours du jour et du soir 100 % personnalisés',
  pace: 'Cours du jour et du soir 100 % personnalisés',
  sessionDuration: 'Planning à votre convenance',
  format: 'Présentiel en salle équipée avec accompagnement pratique',
  tuitionFee: 'Maîtrisez le digital à moindre coût',
  registrationFee: 'Inscription ouverte',
  paymentInstallments: 'Paiement souple en 1, 2 ou 3 tranches',
  paymentNote: 'Possibilité de débuter la formation avant de tout solder.',
};

export const INCLUDED_BONUSES = [
  {
    id: 'attestation',
    title: 'Attestation de fin de formation',
    description:
      'Obtenez une attestation officielle valorisant les compétences acquises durant votre formation à l’Academy.',
    iconName: 'Award',
  },
  {
    id: 'carte-visa',
    title: 'Carte VISA prépayée offerte',
    description:
      'Recevez une carte VISA prépayée prête à l’emploi pour régler vos outils en ligne et financer vos campagnes sponsorisées.',
    iconName: 'CreditCard',
  },
  {
    id: 'tshirt-officiel',
    title: "T-shirt officiel de l'Academy",
    description:
      'Intégrez pleinement la communauté de web entrepreneurs Digital Kartel Academy avec le t-shirt officiel offert.',
    iconName: 'Shirt',
  },
  {
    id: 'stage-garanti',
    title: 'Stage de perfectionnement garanti Web et Digital',
    description:
      'Bénéficiez d’un stage de perfectionnement garanti Web et Digital pour consolider vos acquis sur des projets concrets en alliant la théorie et la pratique.',
    iconName: 'Briefcase',
  },
];

export const CAMPUSES_AND_CONTACTS = {
  recipientEmail: 'beaudelairekmg@gmail.com',
  whatsappUrl: 'https://wa.me/message/BIWE4C4AECH6L1',
  phones: [
    {
      raw: '237654989061',
      display: '654 98 90 61',
      label: 'Téléphone & WhatsApp Principal',
      isPrimaryWhatsApp: true,
    },
    {
      raw: '237693932941',
      display: '693 93 29 41',
      label: 'Téléphone & WhatsApp Secondaire',
      isPrimaryWhatsApp: false,
    },
  ],
  mainCampuses: [
    {
      city: 'Yaoundé',
      address: 'Total Ngousso (En face de la boulangerie MONIKA)',
      type: 'Campus Présentiel Principal',
    },
    {
      city: 'Douala',
      address: 'Tradex Borne 10',
      type: 'Campus Présentiel Principal',
    },
  ],
  otherCities: ['Ngaoundéré', 'Maroua', 'Bafoussam'],
  socialNetworks: {
    name: 'Digital Kartel Academy',
    links: [
      {
        id: 'whatsapp',
        platform: 'WhatsApp',
        handle: 'Digital Kartel Academy (654 98 90 61)',
        url: 'https://wa.me/message/BIWE4C4AECH6L1',
      },
      {
        id: 'facebook',
        platform: 'Facebook',
        handle: 'Digital Kartel Academy',
        url: 'https://www.facebook.com/share/1C5eos8Ukn/',
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        handle: '@digital_kartel_academy',
        url: 'https://www.instagram.com/digital_kartel_academy?mdxt=bGtlaW53bjVmZGRq',
      },
    ],
  },
};

// Données structurées Schema.org LocalBusiness basées strictement sur brief.md
export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Digital Kartel Academy',
  alternateName: 'DKA — Communauté de Web Entrepreneurs',
  description:
    'Formations de courte et de longue durée aux métiers du digital, monétisables en alliant la théorie et la pratique, avec cours du jour et du soir 100 % personnalisés et stage de perfectionnement garanti Web et Digital.',
  telephone: '+237 654 98 90 61',
  email: 'beaudelairekmg@gmail.com',
  sameAs: [
    'https://wa.me/message/BIWE4C4AECH6L1',
    'https://www.facebook.com/share/1C5eos8Ukn/',
    'https://www.instagram.com/digital_kartel_academy?mdxt=bGtlaW53bjVmZGRq',
  ],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Total Ngousso (En face de la boulangerie MONIKA)',
      addressLocality: 'Yaoundé',
      addressCountry: 'CM',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Tradex Borne 10',
      addressLocality: 'Douala',
      addressCountry: 'CM',
    },
  ],
  areaServed: ['Yaoundé', 'Douala', 'Ngaoundéré', 'Maroua', 'Bafoussam'],
};

export const NAVIGATION_LINKS = [
  { path: '/', label: 'Accueil' },
  { path: '/services', label: 'Services & Formations' },
  { path: '/a-propos', label: 'À Propos & Communauté' },
  { path: '/contact', label: 'Contact & Inscription' },
];
