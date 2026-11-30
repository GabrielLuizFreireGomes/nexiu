import { englishServiceSlugs } from './language';
import { nav, services, portfolio, steps, faq, WHATSAPP_MESSAGE } from './site';

const englishProjects = [
  { category: 'In-house project · Technology', description: 'A studio website showcasing development services, live projects, and a direct way to get in touch.' },
  { category: 'Auto detailing', description: 'A one-page site showing detailing services, past work, and how to request a quote.' },
  { category: 'Beauty salon', description: 'A site that organizes salon services, showcases recent work, and makes booking easy.' },
  { category: 'Beauty', description: 'Lash, makeup, and brow services with a clear path to booking.' },
  { category: 'Hair and beauty', description: 'A salon website with photography that puts its work and specialties on display.' },
];

const englishServices = [
  { title: 'Business websites', text: 'Give customers a clear place to see what you do and get in touch. Built to work on phones and desktops.' },
  { title: 'Landing pages', text: 'A focused page for one service or offer, with a clear next step for customers.' },
  { title: 'Workflow automation', text: 'Connect forms, spreadsheets, and notifications so your team can spend less time moving information by hand.' },
  { title: 'Systems and integrations', text: 'Bring orders, customers, and tasks together. We build tools around your workflow and connect the apps you already use.' },
];

export const homeCopy = {
  'pt-BR': {
    nav, services, portfolio, steps, faq,
    marquee: ['Sites', 'Landing pages', 'Automações', 'Sistemas'],
    skip: 'Pular para o conteúdo', home: 'NexIU — início', menu: 'Menu', close: 'Fechar',
    mainNav: 'Menu principal', contact: 'Fale conosco', direct: 'Fale direto com o Gabriel',
    whatsapp: 'Chamar no WhatsApp', message: WHATSAPP_MESSAGE,
    hero: ['Sites e', 'automações', 'feitos', 'à mão.'],
    lead: 'Sites para apresentar sua empresa. Páginas para vender uma oferta. Automações para tirar o trabalho repetitivo da rotina.',
    quote: 'Pedir orçamento', seeServices: 'Ver serviços', servicesTitle: 'O que dá pra criar.',
    serviceMessage: (name: string) => `Olá, Gabriel! Quero conversar sobre ${name.toLowerCase()} para minha empresa.`,
    serviceAria: (name: string) => `Conversar sobre ${name.toLowerCase()} no WhatsApp`,
    portfolioKicker: 'Projetos publicados', portfolioTitle: 'Trabalhos no ar.',
    portfolioIntro: 'De empresas de serviços a projetos próprios de tecnologia: páginas feitas para apresentar cada negócio do seu jeito. Abra os projetos e veja o trabalho completo.',
    projectAria: (name: string) => `Abrir o site de ${name} em uma nova aba`,
    projectAlt: (name: string) => `Captura da página inicial de ${name}`,
    visit: 'Visitar site', processTitle: 'Da sua ideia ao ar.', faqTitle: 'Pode começar assim.',
    ctaKicker: 'Tem um projeto em mente?', cta: ['Vamos', 'conversar'],
    ctaButton: 'Chamar o Gabriel no WhatsApp', ctaHint: 'Quem responde é quem desenvolve.',
    footerClaim: 'Você fala com o Gabriel. Do primeiro papo à entrega.',
    serviceNav: 'Detalhes dos serviços', backTop: 'Voltar ao topo',
    whatsappAria: 'Falar no WhatsApp', whatsappTip: 'Fale com o Gabriel',
  },
  en: {
    nav: nav.map((item, index) => ({ ...item, label: ['Home', 'Services', 'Work', 'Process', 'FAQ', 'Contact'][index] })),
    services: Object.values(englishServiceSlugs).map((slug, index) => ({ ...englishServices[index], href: `/en/${slug}/` })),
    portfolio: portfolio.map((project, index) => ({ ...project, ...englishProjects[index] })),
    steps: [
      { title: 'Tell us what you need.', text: 'Share an example you like or describe the task you want to fix. You’ll talk directly with Gabriel.' },
      { title: 'Review the plan.', text: 'You’ll get a quote and timeline, review the design, and see the work as it comes together.' },
      { title: 'Test and launch.', text: 'We’ll go through the site or workflow with you before it goes live.' },
    ],
    faq: [
      { q: 'What do I need to get started?', a: 'Tell us what you want to improve. A link, a reference, or a quick description is enough for a first conversation.' },
      { q: 'Can I start with just one page?', a: 'Yes. We can build a single page that explains your services and gives customers a way to request a quote.' },
      { q: 'Can you automate a task I do in a spreadsheet?', a: 'Show us how it works today. We can look at automating updates, notifications, or transfers between your tools.' },
      { q: 'Do you work with clients outside Brazil?', a: 'Yes. Projects can be handled remotely in English. Tell us where your business operates when you get in touch.' },
    ],
    marquee: ['Websites', 'Landing pages', 'Automation', 'Custom tools'],
    skip: 'Skip to content', home: 'NexIU home', menu: 'Menu', close: 'Close',
    mainNav: 'Main navigation', contact: 'Get in touch', direct: 'Talk directly with Gabriel',
    whatsapp: 'Message us on WhatsApp', message: 'Hi Gabriel! I found NexIU and would like to discuss a project for my business.',
    hero: ['Websites &', 'automation', 'built for', 'you.'],
    lead: 'Give customers a place to see your services and request a quote. Connect the tools your team already uses when repetitive tasks get in the way.',
    quote: 'Request a quote', seeServices: 'Explore services', servicesTitle: 'What we build.',
    serviceMessage: (name: string) => `Hi Gabriel! I’d like to talk about ${name.toLowerCase()} for my business.`,
    serviceAria: (name: string) => `Ask about ${name.toLowerCase()} on WhatsApp`,
    portfolioKicker: 'Live projects', portfolioTitle: 'Selected work.',
    portfolioIntro: 'Explore websites we’ve built for service businesses and our own development projects.',
    projectAria: (name: string) => `Open the ${name} website in a new tab`,
    projectAlt: (name: string) => `Screenshot of the ${name} homepage`,
    visit: 'Visit site', processTitle: 'From idea to launch.', faqTitle: 'Frequently asked questions.',
    ctaKicker: 'Have a project in mind?', cta: ['Let’s', 'talk'],
    ctaButton: 'Message Gabriel on WhatsApp', ctaHint: 'Talk directly with the developer.',
    footerClaim: 'Work directly with Gabriel, from the first conversation to launch.',
    serviceNav: 'Service details', backTop: 'Back to top',
    whatsappAria: 'Contact NexIU on WhatsApp', whatsappTip: 'Talk with Gabriel',
  },
} as const;
