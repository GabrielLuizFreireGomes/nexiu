# NexIU — direção e implementação

## Briefing confirmado

- Site curto, direto e bonito, com efeitos que demonstrem tecnologia e profissionalismo.
- Preservar a identidade e o movimento da versão original; retirar conteúdo repetitivo ou sem material real.
- Conversão principal: conversa no WhatsApp com o Gabriel.
- Domínio principal: `https://nexiu.dev/`.

## Estrutura

- Home: oferta → quatro serviços com exemplos concretos → portfólio publicado → processo em três etapas → três respostas visíveis → contato.
- Portfólio reúne Bruni Estética Automotiva, Daniela Moraes Espaço de Beleza, Elisabete Freire Beauty e PerVoí. A Daniela substituiu a Design18k por decisão do usuário em 09/10/2026.
- Desde 15/10/2026, os quatro cards apontam para `bruni.nexiu.dev`, `daniela.nexiu.dev`, `elisabete.nexiu.dev` e `pervoi.nexiu.dev`. As prévias em `public/portfolio/` são capturas estáticas convertidas para WebP. A imagem da Daniela foi renovada em `daniela-20261015.webp`. Atualizar a landing no GitHub Pages não renova automaticamente nem a miniatura nem a cópia servida na VPS.
- Quatro páginas específicas para busca: sites, landing pages, automações, sistemas e integrações. Cada uma tem título, descrição, H1 e conteúdo próprios. Seus links ficam no rodapé; a explicação e o contato dos serviços acontecem na própria home.
- Sem fotografias ou cases na pasta. Nenhum depoimento, número, preço ou projeto foi inventado.

## Direção visual e movimento

- Paleta original clara, preta e vermelha; wordmark NexIU e tipografia Archivo Variable.
- Mantidos: abertura curta da marca, títulos cinéticos, letreiro que reage ao scroll, cursor interativo em dispositivos com mouse, hover dos serviços, barra de progresso e menu lateral animado. As máscaras dos títulos são removidas ao terminar a animação, preservando as letras inteiras.
- Processo agora cabe em uma seção, sem prender a rolagem. O ritmo vertical e a altura das seções foram reduzidos.
- Telefone: leitura em coluna, botões acessíveis por toque e efeitos reduzidos conforme `prefers-reduced-motion`.

## SEO e descoberta

- HTML estático com conteúdo legível sem JavaScript, links internos, canonical, metadados sociais, sitemap e robots.txt.
- Dados estruturados `WebSite` e `Organization` na home; páginas específicas declaram `Service` e `BreadcrumbList` com fatos confirmados.
- Favicon quadrado legível em tamanho pequeno e imagem de compartilhamento com a marca completa.
- `llms.txt` oferece um resumo opcional para sistemas que o utilizem. O Google não usa esse arquivo como sinal de classificação; a descoberta depende de HTML acessível, links e rastreamento real.

## Publicação e validação

- Publicado em 15/10/2026 na VPS `194.61.238.81`, em `/var/www/nexiu/current` (release `20261015-portfolio-subdomains`). As releases anteriores foram preservadas para eventual reversão.
- Cada landing está em `/var/www/nexiu/portfolio-sites/<nome>/current`, com release `20261015`; os quatro builds somam cerca de 5 MB. O build de cada repositório usa `SITE_URL=https://<nome>.nexiu.dev` e `SITE_BASE=/`. O domínio público `https://nexiu.dev/#portfolio` mostra a nova miniatura da Daniela e links para os quatro subdomínios. A URL temporária `/projetos/daniela-moraes/` redireciona 301 para `https://daniela.nexiu.dev/`.
- Nginx dos subdomínios: `deploy/portfolio-subdomains.nginx`; HTTPS por certificado Let's Encrypt `portfolio.nexiu.dev` cobrindo os quatro nomes, válido até 13/01/2027. Renovação simulada com sucesso após ativar o proxy da Cloudflare; hook em `deploy/reload-nginx-after-renewal.sh` recarrega Nginx após renovação. Os quatro registros A na Cloudflare estão em **Proxied** para a VPS e o modo SSL/TLS foi confirmado como **Full (strict)**.
- Verificados HTTP 200 via Cloudflare com TLS válido para as quatro homepages e imagens principais; `https://nexiu.dev/` contém os quatro links finais. Daniela foi aberta no navegador em `daniela.nexiu.dev` sem o aviso de URL parecida. O aviso anterior era compatível com a heurística do Chrome para endereços semelhantes (`nexiu-dev.github.io` e `nexiu.dev`), não uma confirmação de invasão.
- Nginx: `/etc/nginx/sites-available/nexiu`, com configuração versionada em `deploy/nexiu.nginx`.
- Certbot: certificado para `nexiu.dev` e `www.nexiu.dev`, válido até 06/01/2027. Renovação automática ativa e `certbot renew --dry-run --cert-name nexiu.dev` aprovado antes e depois de ativar o proxy da Cloudflare.
- Conferidos: HTTPS 200 na home e nas quatro páginas de serviço, redirecionamentos 301 de HTTP e `www` para `https://nexiu.dev/`, sitemap, robots, `llms.txt`, card social e resposta 404 para URL inexistente.
- Cloudflare: registros A `@` e CNAME `www` em **Proxied** (nuvem laranja). Respostas públicas da Cloudflare para home, `www`, sitemap, robots e `llms.txt` conferidas em 08/10/2026.
- Google Search Console: propriedade `nexiu.dev` verificada e `https://nexiu.dev/sitemap.xml` enviado em 08/10/2026. O relatório inicial mostrou "Não foi possível ler o sitemap" e 0 páginas; o arquivo público respondeu 200 pela Cloudflare e passou em validação XML com 5 URLs. Acompanhar o processamento no Search Console e usar "Testar URL publicada" se o erro persistir.
- Desempenho real e indexação dependem de dados após a publicação; não há garantia de posição no Google ou de citação por assistentes de IA.


## Atualização de contato — 18/11/2026

- Gabriel confirmou que é o responsável pelo atendimento e autorizou a troca das referências ao Marcos.
- WhatsApp confirmado: +55 12 99781-6761 (5512997816761). Troca na home, páginas de serviço, mensagem inicial, dados estruturados e llms.txt.
- Ajuste pontual: preservar direção visual, serviços e portfólio. Verificar build e todos os destinos de WhatsApp antes e depois de publicar. Release anterior preservada para reversão.


## Portfólio ZeroOne — 18/11/2026

- Gabriel confirmou que https://zerone.dev.br também é seu e autorizou incluí-lo no portfólio e adicionar crédito de autoria NexIU no site ZeroOne.
- Adicionado card ZeroOne Developers, identificado como projeto próprio de tecnologia, com captura real da primeira tela e link para o domínio publicado. Introdução do portfólio ajustada para incluir tecnologia.
- Rodapé da ZeroOne recebe link visível Desenvolvido pela NexIU para https://nexiu.dev/. Sem promessa de ganho de posição; sem alteração dos contatos da ZeroOne.
- Validar ambos os builds, lint da ZeroOne, imagens, navegação e apresentação móvel/desktop. Publicar em releases separadas, preservando as versões anteriores.

## Versão em inglês — 18/11/2026

- Manter o português nas URLs atuais e adicionar `/en/` com a home e as quatro páginas de serviço. A troca de idioma leva à página equivalente. Portfólio com descrições traduzidas e links para os projetos existentes.
- Usar mensagens em inglês nos botões do WhatsApp da versão internacional, com o mesmo número comercial aprovado. Manter preços de prospecção fora do site.
- Validar as duas versões, o sitemap, os links recíprocos de idioma e a navegação em telas estreitas. Publicar em release própria da NexIU com reversão por troca de symlink.
- Publicado em `/var/www/nexiu/releases/20261118-bilingual`. Release anterior `20261118-zerone-portfolio` preservada. Navegação local verificada em desktop e emulação móvel. As dez páginas públicas, as URLs canônicas, os links recíprocos, o número dos botões, o sitemap e o card em inglês responderam após a publicação.

## Edição de Natal e percurso de orçamento — 30/11/2026

- Prévia para o público que quer apresentar serviços, captar orçamentos ou automatizar uma tarefa. Mostrar a edição natalina da NexIU no primeiro bloco e convidar a escrever durante as festas. O prazo de início é combinado na conversa. Valores, descontos, horários e prazo de resposta dependem de confirmação comercial.
- Direção visual com vermelho e preto da NexIU, tipografia Archivo, fundo creme e gorrinho na marca. Depois do feedback sobre a caixa e o mockup de Daniela na abertura, o título ocupa a largura do hero e a disponibilidade nas festas acompanha as ações. Os projetos ganham espaço próprio logo abaixo. Referências desta composição. [DIA Studio](https://www.dia.studio/) · [Gravity Concepts — NovaStudio](https://www.gravity-concepts.com/portfolio/novastudio-agency-site) · [NN/g — princípios de homepage](https://www.nngroup.com/articles/homepage-design-principles/).
- Mostrar trabalhos logo depois da abertura, com Bruni em destaque como exemplo de serviços e contato. As páginas de detalhe entram na própria lista de serviços e há um convite para pedir orçamento depois do portfólio. A abertura é visível desde o carregamento, e o movimento do atalho de projetos respeita a redução de movimento.
- Português e inglês têm redação e mensagens de WhatsApp próprias. A troca PT/EN identifica o idioma em uso e liga a página equivalente. Preservar as URLs públicas, as anotações recíprocas e o número comercial.
- Para retirar a edição sazonal e manter o novo percurso, gerar o build com `NEXIU_HOLIDAY_CAMPAIGN=off`.
- Referências de decisão. [NN/g — confiança B2B](https://www.nngroup.com/articles/b2b-trust-from-b2c/) · [Work & Co — projetos com contexto](https://work.co/clients/) · [Google Search Central — sites em mais de um idioma](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) · [web.dev — desempenho da primeira tela](https://web.dev/articles/optimize-lcp)
- Verificação em prévia local. Duas compilações estáticas com dez páginas cada, URLs canônicas, alternates recíprocos, sitemap e mensagens localizadas. Layout verificado em 320, 390, 768 e 1440 CSS px. No celular de 390 px emulado, a seção de projetos começa a 569 CSS px da abertura em português, ante 1.780 CSS px na versão publicada. Clique no atalho de projetos e troca de idioma exercitados no navegador. Menu, retorno de foco, movimento reduzido e troca do detalhe equivalente exercitados por teclado. O destino do WhatsApp foi conferido pela URL. A métrica de layout mede a posição da seção e serve para verificar acesso à evidência. Conversão requer acompanhamento após publicação.
- Ajuste após revisão da primeira tela. Abertura natalina com o logo e gorrinho, 18 flocos geométricos em três profundidades e revelação após cerca de dois segundos. A divisória abaixo do título vira um fio de luzes com uma sequência de acendimento. Em movimento reduzido, a abertura fica estática e as luzes aparecem prontas. Os dois efeitos acompanham o modo sazonal nas homes em português e inglês.
- Extensão do tema solicitada após a primeira publicação. Menu lateral com neve que se move enquanto aberto, gorrinho no logo e luzes acima do WhatsApp. A seção Processo recebe luzes abaixo do título e o bloco de contato recebe neve nas bordas e o aviso de atendimento nas festas. O conteúdo e os controles ficam na camada acima dos efeitos, e os flocos ficam estáticos em movimento reduzido.

## Busca local e portfólio interativo · 03/12/2026

- A home apresenta Gabriel, a região e o público de serviços. A página institucional explica o que altera o escopo de um orçamento. A história da Bruni mostra a escolha do serviço, as fotografias e as mensagens de WhatsApp do site publicado.
- A vitrine usa seletores nativos e as capturas existentes dos cinco sites. O estudo Oficina Azul tem navegação própria, nas duas línguas, crédito à NexIU e identificação de ateliê fictício. As pranchas de Anna Atkins vêm do acervo Open Access do Met. [Gelidium](https://www.metmuseum.org/art/collection/search/291526) · [Chorda](https://www.metmuseum.org/art/collection/search/291518) · [Sphacelaria](https://www.metmuseum.org/art/collection/search/291522).
- Manter as imagens e fontes locais. Usar os módulos de movimento nos dispositivos em que são necessários. Exibir a abertura de Natal na primeira visita da aba com movimento habilitado. O modo sem campanha continua disponível no build.
- Verificar o sitemap, as canonicals e os pares de idioma das quatorze rotas, os contatos da NexIU, troca de projetos, controles da mesa, navegação por teclado, movimento reduzido e composição em telas de 320 a 1440 CSS px.
