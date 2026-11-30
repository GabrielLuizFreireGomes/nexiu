export type Language = 'pt-BR' | 'en';

export interface LanguageLinks {
  'pt-BR': string;
  en: string;
}

export const homeLinks: LanguageLinks = { 'pt-BR': '/', en: '/en/' };

export const englishServiceSlugs = {
  'criacao-de-sites': 'business-websites',
  'landing-pages': 'landing-pages',
  automacoes: 'workflow-automation',
  'sistemas-e-integracoes': 'systems-and-integrations',
} as const;
