import {
  CmsBlock,
  CmsPage,
  CmsSection,
  LanguageItem,
  MediaItem,
  PageResponse,
} from '../models/cms.models';

export const PREVIEW_LANGUAGES: LanguageItem[] = [
  { code: 'pt', name: 'Português de Angola', nativeName: 'Português', order: 1 },
  { code: 'es', name: 'Español', nativeName: 'Español', order: 2 },
  { code: 'en', name: 'English', nativeName: 'English', order: 3 },
  { code: 'umb', name: 'Umbundu', nativeName: 'Umbundu', order: 4 },
];

interface PreviewCopy {
  eyebrow: string;
  hero: string;
  heroBody: string;
  primaryAction: string;
  secondaryAction: string;
  aboutTitle: string;
  aboutBody: string;
  servicesTitle: string;
  constructionTitle: string;
  constructionBody: string;
  technologyTitle: string;
  technologyBody: string;
  productTitle: string;
  productBody: string;
  methodTitle: string;
  methodBody: string;
  contactTitle: string;
  contactBody: string;
  navAbout: string;
  navServices: string;
  navProduct: string;
  navContact: string;
}

const COPIES: Record<'pt' | 'es' | 'en', PreviewCopy> = {
  pt: {
    eyebrow: 'Construção civil + tecnologia',
    hero: 'Construímos soluções. Transformamos o futuro.',
    heroBody: 'Uma nova experiência digital para apresentar engenharia, construção e soluções TIC com clareza e rigor.',
    primaryAction: 'Falar com a equipa',
    secondaryAction: 'Conhecer serviços',
    aboutTitle: 'Duas competências, uma visão integrada',
    aboutBody: 'A LJConstruTic reúne construção civil e tecnologia numa presença corporativa preparada para crescer com o conteúdo aprovado no CMS.',
    servicesTitle: 'Áreas de atuação',
    constructionTitle: 'Construção civil',
    constructionBody: 'Apresentação de serviços, metodologia e projetos através de conteúdo editorial gerido pela API.',
    technologyTitle: 'Soluções TIC',
    technologyBody: 'Desenvolvimento, infraestrutura, suporte e digitalização apresentados a partir do catálogo oficial.',
    productTitle: 'oCuBo6D',
    productBody: 'Espaço preparado para demonstrar o produto com informação, imagens e modalidades comerciais aprovadas.',
    methodTitle: 'Do desafio à entrega',
    methodBody: 'Diagnóstico, planeamento, execução e acompanhamento organizados numa narrativa clara e verificável.',
    contactTitle: 'Vamos construir o próximo passo',
    contactBody: 'Envie o seu pedido. O formulário utiliza o endpoint real e nunca simula um envio bem-sucedido.',
    navAbout: 'Empresa',
    navServices: 'Serviços',
    navProduct: 'oCuBo6D',
    navContact: 'Contactos',
  },
  es: {
    eyebrow: 'Construcción civil + tecnología',
    hero: 'Construimos soluciones. Transformamos el futuro.',
    heroBody: 'Una nueva experiencia digital para presentar ingeniería, construcción y soluciones TIC con claridad y rigor.',
    primaryAction: 'Hablar con el equipo',
    secondaryAction: 'Conocer servicios',
    aboutTitle: 'Dos competencias, una visión integrada',
    aboutBody: 'LJConstruTic reúne construcción civil y tecnología en una presencia corporativa preparada para crecer con el contenido aprobado en el CMS.',
    servicesTitle: 'Áreas de actividad',
    constructionTitle: 'Construcción civil',
    constructionBody: 'Servicios, metodología y proyectos presentados mediante contenido editorial gestionado por la API.',
    technologyTitle: 'Soluciones TIC',
    technologyBody: 'Desarrollo, infraestructura, soporte y digitalización desde el catálogo oficial.',
    productTitle: 'oCuBo6D',
    productBody: 'Espacio preparado para mostrar el producto con información, imágenes y modalidades comerciales aprobadas.',
    methodTitle: 'Del desafío a la entrega',
    methodBody: 'Diagnóstico, planificación, ejecución y seguimiento organizados en una narrativa clara y verificable.',
    contactTitle: 'Construyamos el próximo paso',
    contactBody: 'Envíe su solicitud. El formulario utiliza el endpoint real y nunca simula un envío correcto.',
    navAbout: 'Empresa',
    navServices: 'Servicios',
    navProduct: 'oCuBo6D',
    navContact: 'Contacto',
  },
  en: {
    eyebrow: 'Civil construction + technology',
    hero: 'We build solutions. We transform the future.',
    heroBody: 'A new digital experience for presenting engineering, construction and ICT solutions with clarity and precision.',
    primaryAction: 'Talk to the team',
    secondaryAction: 'Explore services',
    aboutTitle: 'Two capabilities, one integrated vision',
    aboutBody: 'LJConstruTic brings construction and technology together in a corporate platform ready to grow with CMS-approved content.',
    servicesTitle: 'Areas of expertise',
    constructionTitle: 'Civil construction',
    constructionBody: 'Services, methods and projects presented through API-managed editorial content.',
    technologyTitle: 'ICT solutions',
    technologyBody: 'Development, infrastructure, support and digitalisation from the official catalogue.',
    productTitle: 'oCuBo6D',
    productBody: 'A space ready to demonstrate the product with approved information, visuals and commercial options.',
    methodTitle: 'From challenge to delivery',
    methodBody: 'Discovery, planning, execution and follow-up organised into a clear, verifiable narrative.',
    contactTitle: 'Let’s build the next step',
    contactBody: 'Send your request. The form uses the real endpoint and never simulates a successful submission.',
    navAbout: 'Company',
    navServices: 'Services',
    navProduct: 'oCuBo6D',
    navContact: 'Contact',
  },
};

function media(id: string, url: string, width: number, height: number): MediaItem {
  return { id, type: 'image', url, mimeType: 'image/jpeg', width, height, role: 'cover', order: 1 };
}

function block(
  id: string,
  type: string,
  content: string | null,
  order: number,
  properties: Record<string, unknown> = {},
  children: CmsBlock[] = [],
  mediaItems: MediaItem[] = [],
): CmsBlock {
  return {
    id,
    key: id,
    type,
    htmlTag: null,
    order,
    content,
    altText: null,
    ariaLabel: null,
    properties,
    media: mediaItems,
    children,
  };
}

function section(id: string, blocks: CmsBlock[]): CmsSection {
  return { id, key: id, type: 'content', scope: 'page', order: 1, blocks };
}

function homePage(copy: PreviewCopy, language: string, fallbackLanguage: string | null): CmsPage {
  const serviceCards = [
    block('construction', 'heading', copy.constructionTitle, 1, { productId: 'construction', page: 'page-service-details' }, [
      block('construction-copy', 'text', copy.constructionBody, 1),
    ], [media('construction-media', 'img/carrusel/construcao.jpg', 1672, 941)]),
    block('technology', 'heading', copy.technologyTitle, 2, { productId: 'technology', page: 'page-service-details' }, [
      block('technology-copy', 'text', copy.technologyBody, 1),
    ], [media('technology-media', 'img/carrusel/informatica.jpg', 1672, 941)]),
  ];

  return {
    id: 'preview-home',
    slug: 'page-home',
    route: '/',
    pageType: 'home',
    language,
    fallbackLanguage,
    version: 'development-preview',
    title: 'LJConstruTic',
    description: copy.heroBody,
    seo: { title: `LJConstruTic — ${copy.hero}`, description: copy.heroBody },
    sections: [
      section('home-sections', [
        block('hero', 'hero', copy.hero, 1, { section: 'carousel', eyebrow: copy.eyebrow }, [
          block('hero-body', 'text', copy.heroBody, 1),
          block('hero-primary', 'link', copy.primaryAction, 2, { url: '#contact' }),
          block('hero-secondary', 'link', copy.secondaryAction, 3, { url: '#services' }),
        ], [media('hero-media', 'img/carrusel/construcao.jpg', 1672, 941)]),
        block('about', 'rich-text', copy.aboutTitle, 2, { section: 'presentation' }, [
          block('about-body', 'text', copy.aboutBody, 1),
        ], [media('about-media', 'img/carrusel/reabilitacao.jpg', 1672, 941)]),
        block('services', 'service-grid', copy.servicesTitle, 3, { section: 'our-services' }, serviceCards),
        block('product', 'product-showcase', copy.productTitle, 4, { section: 'our-products' }, [
          block('product-body', 'text', copy.productBody, 1),
          block('product-link', 'link', copy.secondaryAction, 2, { url: '/product-detail/ocubo6d' }),
        ]),
        block('method', 'timeline', copy.methodTitle, 5, { section: 'goals' }, [
          block('method-body', 'text', copy.methodBody, 1),
        ]),
        block('contact', 'contact', copy.contactTitle, 6, { section: 'contact' }, [
          block('contact-body', 'text', copy.contactBody, 1),
        ]),
      ]),
    ],
  };
}

function menuPage(copy: PreviewCopy, language: string, fallbackLanguage: string | null): CmsPage {
  return simplePage('page-menu', language, fallbackLanguage, 'Menu', [
    block('menu-about', 'link', copy.navAbout, 1, { url: '/about/about-detail' }),
    block('menu-services', 'link', copy.navServices, 2, { url: '#services' }),
    block('menu-product', 'link', copy.navProduct, 3, { url: '/product-detail/ocubo6d' }),
    block('menu-contact', 'link', copy.navContact, 4, { url: '#contact' }),
  ]);
}

function simplePage(
  slug: string,
  language: string,
  fallbackLanguage: string | null,
  title: string,
  blocks: CmsBlock[],
): CmsPage {
  return {
    id: `preview-${slug}`,
    slug,
    route: `/${slug}`,
    pageType: 'content',
    language,
    fallbackLanguage,
    version: 'development-preview',
    title,
    description: null,
    seo: { title: `${title} — LJConstruTic`, description: null },
    sections: [section(`${slug}-section`, blocks)],
  };
}

export function getPreviewPage(slug: string, requestedLanguage: string): PageResponse {
  const effectiveLanguage = requestedLanguage === 'es' || requestedLanguage === 'en' ? requestedLanguage : 'pt';
  const fallbackLanguage = effectiveLanguage === requestedLanguage ? null : 'pt';
  const copy = COPIES[effectiveLanguage];
  let page: CmsPage;

  if (slug === 'page-home') {
    page = homePage(copy, effectiveLanguage, fallbackLanguage);
  } else if (slug === 'page-menu') {
    page = menuPage(copy, effectiveLanguage, fallbackLanguage);
  } else if (slug === 'page-footer') {
    page = simplePage(slug, effectiveLanguage, fallbackLanguage, 'LJConstruTic', [
      block('footer-summary', 'text', copy.aboutBody, 1),
      block('footer-contact', 'link', copy.navContact, 2, { url: '#contact' }),
    ]);
  } else if (slug === 'page-contact') {
    page = simplePage(slug, effectiveLanguage, fallbackLanguage, copy.contactTitle, [
      block('contact-title', 'text', copy.contactTitle, 1, { sourceKey: 'contMoreInfo' }),
      block('contact-subtitle', 'text', copy.contactBody, 2, { sourceKey: 'contWeHelp' }),
    ]);
  } else {
    const title = slug === 'page-product' ? copy.productTitle : copy.aboutTitle;
    const body = slug === 'page-product' ? copy.productBody : copy.aboutBody;
    page = simplePage(slug, effectiveLanguage, fallbackLanguage, title, [
      block(`${slug}-content`, 'rich-text', title, 1, {}, [block(`${slug}-body`, 'text', body, 1)]),
    ]);
  }

  return {
    page,
    meta: { generatedAt: new Date().toISOString(), etag: 'development-preview' },
  };
}
