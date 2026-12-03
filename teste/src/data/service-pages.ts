import { englishServiceSlugs } from './language';

export interface ServicePage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  sectionTitle: string;
  paragraphs: readonly string[];
  points: readonly string[];
}

export const servicePages = [
  {
    slug: 'criacao-de-sites',
    title: 'Criação de site institucional com orçamento pelo WhatsApp | NexIU',
    description: 'A NexIU desenvolve sites institucionais sob medida para empresas: design próprio, navegação responsiva, conteúdo claro e uma base técnica preparada para SEO.',
    eyebrow: 'Sites institucionais',
    heading: 'Um site institucional para apresentar seus serviços.',
    lead: 'Um site institucional claro ajuda quem chega a entender seu negócio, confiar no que você faz e encontrar o caminho para conversar.',
    sectionTitle: 'O que seu cliente precisa saber antes de chamar?',
    paragraphs: [
      'Começamos pela sua empresa: serviços, público, dúvidas frequentes e objetivo principal do site. A partir disso, organizamos a informação para que cada página tenha um papel claro e seja simples de navegar no celular e no desktop.',
      'O visual é desenhado para a sua marca. No desenvolvimento, cuidamos da estrutura semântica, da legibilidade, da velocidade e dos metadados que ajudam buscadores a entender o conteúdo.',
      'O orçamento depende de quantos serviços precisam de página própria, de quais fotos e textos já existem e de como chega o pedido de contato. Você pode começar a conversa com o endereço do seu site atual ou com uma lista do que mais perguntam no WhatsApp.',
    ],
    points: ['Identidade visual aplicada ao site', 'Navegação responsiva e acessível', 'Estrutura técnica para indexação e SEO'],
  },
  {
    slug: 'landing-pages',
    title: 'Criação de landing pages sob medida | NexIU',
    description: 'Landing pages sob medida para apresentar serviços, campanhas e ofertas com clareza. Design próprio, carregamento rápido e caminho direto para o contato.',
    eyebrow: 'Landing pages',
    heading: 'Landing pages diretas para uma ação clara.',
    lead: 'Uma landing page concentra a atenção em uma oferta e facilita a decisão de quem veio de uma campanha, anúncio ou link.',
    sectionTitle: 'Uma mensagem, um objetivo, um próximo passo.',
    paragraphs: [
      'Antes do layout, definimos a ação que o visitante deve realizar. A página então apresenta a oferta, responde às dúvidas essenciais e conduz ao contato sem distrações desnecessárias.',
      'Criamos uma composição própria para a marca, com leitura confortável em telefone e desktop. Formulários, WhatsApp, agenda ou outros destinos entram no projeto conforme o fluxo real de atendimento da empresa.',
      'Também cuidamos dos fundamentos técnicos: HTML legível, metadados, desempenho e acessibilidade. Uma landing page deve ser curta quando a decisão é simples e detalhada quando a oferta pede mais contexto.',
    ],
    points: ['Campanhas e serviços específicos', 'Mensagem e chamada para ação bem definidas', 'Experiência rápida e responsiva'],
  },
  {
    slug: 'automacoes',
    title: 'Automações de processos para empresas | NexIU',
    description: 'Automações sob medida para reduzir tarefas repetitivas e conectar mensagens, planilhas, dados e ferramentas da sua empresa. Atendimento direto com quem desenvolve.',
    eyebrow: 'Automações',
    heading: 'Automações que tiram o repetitivo do caminho.',
    lead: 'Planejamos fluxos sob medida para diminuir tarefas manuais e fazer a informação chegar ao lugar certo.',
    sectionTitle: 'Primeiro o processo. Depois a tecnologia.',
    paragraphs: [
      'Entendemos como o trabalho acontece hoje: onde os dados entram, quem precisa deles e quais etapas se repetem. Assim podemos escolher a automação que resolve o problema sem criar uma operação mais difícil de manter.',
      'Conforme o caso, conectamos formulários, planilhas, mensagens, e-mails, agendamentos e relatórios. O escopo considera as ferramentas já usadas pela empresa, as permissões disponíveis e os cuidados necessários com os dados.',
      'Cada fluxo é definido em uma proposta clara e validado com quem vai usá-lo. Também pensamos em como a equipe acompanha o processo e percebe quando algo precisa de atenção.',
    ],
    points: ['Fluxos entre ferramentas', 'Organização e envio de informações', 'Redução de tarefas manuais recorrentes'],
  },
  {
    slug: 'sistemas-e-integracoes',
    title: 'Sistemas sob medida e integrações para empresas | NexIU',
    description: 'Desenvolvimento de sistemas, painéis e integrações sob medida para organizar processos e conectar as ferramentas da sua empresa.',
    eyebrow: 'Sistemas e integrações',
    heading: 'Sistemas que acompanham o jeito da sua operação.',
    lead: 'Criamos painéis e soluções próprias quando as ferramentas prontas não se encaixam bem no seu processo.',
    sectionTitle: 'Informação conectada, trabalho mais claro.',
    paragraphs: [
      'Planilhas isoladas e dados espalhados entre ferramentas dificultam o acompanhamento do trabalho. Um painel ou sistema próprio pode reunir o que a equipe precisa ver e fazer em um fluxo coerente.',
      'Quando faz sentido, integramos serviços que sua empresa já utiliza por meio das interfaces disponíveis. Avaliamos o processo atual, os dados envolvidos e as restrições técnicas antes de definir o caminho de implementação.',
      'O projeto é planejado em etapas para que você entenda o escopo e valide as partes importantes ao longo do desenvolvimento. Podemos acompanhar ajustes e evolução depois da entrega.',
    ],
    points: ['Painéis e ferramentas internas', 'Integrações entre sistemas', 'Desenvolvimento para processos específicos'],
  },
] as const;

export const englishServicePages = [
  {
    slug: englishServiceSlugs['criacao-de-sites'],
    title: 'Custom websites for service businesses | NexIU',
    description: 'Custom business websites that explain your services, work on phones and desktops, and make it easy for customers to request a quote.',
    eyebrow: 'Business websites',
    heading: 'Give customers a clear picture of your business.',
    lead: 'A business website gives people a place to see what you do, learn what to expect, and get in touch.',
    sectionTitle: 'A site built around the way customers find you.',
    paragraphs: [
      'We start with your services, the questions customers ask, and what you want people to do when they land on your site. Then we organize the content so it’s easy to find on a phone or desktop.',
      'We design around your brand and build with clear page structure, fast loading, and metadata that helps search engines understand the content.',
      'We’ll give you a site you can update as your services change. Search visibility also depends on your content, your competition, and the reputation of your domain.',
    ],
    points: ['Design that fits your brand', 'Readable, accessible pages', 'Technical foundations for search'],
  },
  {
    slug: englishServiceSlugs['landing-pages'],
    title: 'Custom landing pages for services and campaigns | NexIU',
    description: 'A focused, mobile-friendly landing page for a service, campaign, or offer. Help visitors request a quote, book, or get in touch.',
    eyebrow: 'Landing pages',
    heading: 'One page for your offer.',
    lead: 'Give people who find you through an ad, a referral, or a shared link a clear next step.',
    sectionTitle: 'Make it easy to ask for a quote.',
    paragraphs: [
      'We agree on the action you want visitors to take. The page introduces your offer, answers the questions people ask before deciding, and makes that next step easy to find.',
      'We can direct customers to a form, booking tool, or messaging channel, depending on how you already handle inquiries.',
      'The page is designed for your brand and built to load quickly on phones and desktops. We keep the copy short when the decision is simple and add detail where people need it.',
    ],
    points: ['A page for one service or campaign', 'A clear next step for visitors', 'Fast, mobile-friendly development'],
  },
  {
    slug: englishServiceSlugs.automacoes,
    title: 'Workflow automation for small businesses | NexIU',
    description: 'Connect forms, spreadsheets, email, and the tools your business uses to cut down on repetitive work.',
    eyebrow: 'Workflow automation',
    heading: 'Spend less time copying information between tools.',
    lead: 'We build workflows that move information where it needs to go and let the right person know what happened.',
    sectionTitle: 'Start with the task your team repeats.',
    paragraphs: [
      'Show us where the information comes from, who needs it, and which steps your team does by hand. We’ll use that to identify a workflow that’s worth automating.',
      'Depending on the task, we can connect forms, spreadsheets, email, scheduling, and reports. The scope depends on the tools you use, the access available, and how the data needs to be handled.',
      'We document the scope, test with the people who use the workflow, and agree on how they’ll spot a run that needs attention.',
    ],
    points: ['Connect the tools your team uses', 'Route information and notifications', 'Reduce recurring manual tasks'],
  },
  {
    slug: englishServiceSlugs['sistemas-e-integracoes'],
    title: 'Custom systems and integrations | NexIU',
    description: 'Custom dashboards, internal tools, and integrations built around the way your business works.',
    eyebrow: 'Systems and integrations',
    heading: 'Tools that fit the way you work.',
    lead: 'We build dashboards and internal tools when your team needs a better way to see and act on its information.',
    sectionTitle: 'Bring the work into one place.',
    paragraphs: [
      'An internal tool can pull together information spread across spreadsheets and apps, so the team can see what needs attention and act without switching between tools.',
      'When your existing tools support integration, we can connect them directly. We review the workflow, available data, and access before proposing a solution.',
      'We plan the work in stages so you can review the important parts along the way. Ongoing updates can be scoped after the initial delivery.',
    ],
    points: ['Dashboards and internal tools', 'Connections between existing apps', 'Development around your workflow'],
  },
] as const satisfies readonly ServicePage[];
