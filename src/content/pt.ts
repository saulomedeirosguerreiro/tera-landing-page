import type { InterestId, FieldErrorCode } from '../../shared/contact-schema'
import type { Lang, ProjectStatus, UnitId } from './types'

/**
 * Conteúdo institucional em português — fonte de verdade da estrutura.
 * `en.ts` precisa satisfazer o mesmo tipo (`Content`).
 * Palavras entre *asteriscos* são destacadas na tipografia.
 */
export const pt = {
  lang: 'pt' as Lang,

  nav: {
    about: 'Sobre',
    units: 'Unidades',
    solutions: 'Soluções',
    projects: 'Projetos',
    contact: 'Contato',
    cta: 'Agendar apresentação',
    menu: 'Menu',
    close: 'Fechar',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    skip: 'Pular para o conteúdo',
    language: 'Idioma',
    home: 'TERA — início',
    primary: 'Navegação principal',
    menuLead: 'Um ecossistema de tecnologia, desenvolvimento e criatividade.',
    menuContact: 'Fale com a TERA',
  },

  intro: { skip: 'Pular abertura' },

  hero: {
    eyebrow: 'Tech Company · Fortaleza, Brasil',
    title: ['Tecnologia que', 'transforma *ideias*', 'em realidade.'],
    description:
      'Conectamos tecnologia, criatividade e desenvolvimento para criar soluções, desenvolver produtos e transformar possibilidades em realidade.',
    cta: 'Agendar uma apresentação',
    secondary: 'Conhecer o ecossistema',
    scroll: 'Role para explorar',
    sceneLabel: 'Escultura abstrata tridimensional em metal e vidro que reage ao movimento do cursor.',
  },

  manifesto: {
    label: 'Manifesto',
    paragraphs: [
      'Acreditamos que toda grande transformação começa com uma *ideia*.',
      'É a *tecnologia* que permite explorá-la. A *criatividade* que abre novos caminhos. E a capacidade de *desenvolver* que transforma possibilidades em realidade.',
      'Na TERA, conectamos conhecimento, inovação e criação para desenvolver soluções, construir produtos e explorar *novas fronteiras*.',
      'Não acompanhamos apenas a evolução. Buscamos participar daquilo que *vem a seguir*.',
    ],
    closing: ['O futuro não acontece por acaso.', 'Ele é *construído*.'],
  },

  ecosystem: {
    label: 'Ecossistema TERA',
    title: 'Três unidades. *Uma* mesma essência.',
    intro:
      'A TERA nasce como um ecossistema: unidades com competências e personalidades próprias, conectadas por uma mesma visão tecnológica e criativa.',
    competencies: 'Competências',
    applications: 'Aplicações possíveis',
    relation: 'No ecossistema',
    unitCta: 'Ver soluções',
    units: [
      {
        id: 'lab' as UnitId,
        index: '01',
        name: 'LAB',
        signature: 'Onde ideias ganham forma.',
        description:
          'A unidade de tecnologia, desenvolvimento e fabricação digital da TERA. Um espaço de engenharia e experimentação onde software, prototipagem e fabricação se encontram para tirar projetos do papel.',
        competencies: [
          'Desenvolvimento de software',
          'Soluções tecnológicas personalizadas',
          'Impressão 3D e fabricação digital',
          'Prototipagem de projetos físicos',
        ],
        applications: [
          'Sistemas e ferramentas sob medida para empresas',
          'Protótipos funcionais e peças de validação',
          'Brindes corporativos e projetos especiais para eventos',
        ],
        relation:
          'A LAB desenvolve as tecnologias e soluções que podem ser aplicadas aos produtos da KIDS e da STUDIO.',
        sceneLabel: 'Estrutura geométrica de blocos metálicos que se expande e se recompõe.',
      },
      {
        id: 'kids' as UnitId,
        index: '02',
        name: 'KIDS',
        signature: 'Tecnologia para imaginar.',
        description:
          'A unidade dedicada a criar produtos tecnológicos e criativos para crianças. Uma frente de desenvolvimento que trata a descoberta, a imaginação e o brincar com o mesmo rigor de um projeto de tecnologia.',
        competencies: [
          'Brinquedos tecnológicos e interativos',
          'Jogos criativos',
          'Produtos educativos',
          'Integração entre o físico e o digital',
        ],
        applications: [
          'Objetos que convidam a montar, testar e inventar',
          'Experiências que unem produto físico e conteúdo digital',
          'Acessórios infantis com propostas inovadoras',
        ],
        relation:
          'A KIDS transforma tecnologia e criatividade em experiências e produtos pensados para crianças.',
        sceneLabel: 'Formas lúdicas e coloridas que flutuam e reagem ao toque.',
      },
      {
        id: 'studio' as UnitId,
        index: '03',
        name: 'STUDIO',
        signature: 'Do conceito ao produto.',
        description:
          'A unidade voltada ao desenvolvimento, à curadoria e à comercialização de produtos. Um olhar de design e estratégia que acompanha o ciclo completo: da pesquisa de oportunidades ao posicionamento e à apresentação.',
        competencies: [
          'Desenvolvimento de produtos próprios',
          'Pesquisa e validação de oportunidades',
          'Curadoria de produtos selecionados',
          'Construção de marca e posicionamento',
        ],
        applications: [
          'Linhas de produtos com identidade própria',
          'Estratégias de apresentação e venda',
          'Presença em canais digitais e marketplaces',
        ],
        relation:
          'A STUDIO conecta desenvolvimento, curadoria, posicionamento e comercialização.',
        sceneLabel: 'Objeto minimalista sobre um pedestal, iluminado como uma peça de design.',
      },
    ],
  },

  solutions: {
    label: 'Soluções',
    title: 'Capacidades para *construir* o que vem a seguir.',
    intro:
      'Cada unidade reúne competências que se complementam. Juntas, permitem levar uma ideia do primeiro esboço à solução, ao objeto ou ao produto.',
    tabs: 'Soluções por unidade',
    capabilities: 'Capacidades',
    applications: 'Exemplos de aplicação',
    note:
      'As frentes apresentadas refletem as competências e a visão do ecossistema TERA. A disponibilidade de cada uma é alinhada caso a caso — converse com a gente sobre o seu projeto.',
    cta: 'Conversar sobre um projeto',
    units: [
      {
        id: 'lab' as UnitId,
        impact: 'Engenharia, software e fabricação em um mesmo fluxo.',
        description:
          'A LAB combina desenvolvimento de software e fabricação digital para criar soluções sob medida — do sistema que organiza uma operação ao objeto que materializa uma marca.',
        capabilities: [
          'Desenvolvimento de software',
          'Soluções tecnológicas personalizadas',
          'Impressão 3D e fabricação digital',
          'Prototipagem',
          'Brindes corporativos',
          'Produtos personalizados',
          'Projetos especiais e eventos',
        ],
        applications: [
          'Uma ferramenta digital criada para um processo específico da sua empresa',
          'Um protótipo físico para testar forma, encaixe e uso antes de produzir',
          'Uma série de brindes exclusivos, desenhados a partir da identidade da marca',
          'Peças e ativações especiais para eventos e ações institucionais',
        ],
      },
      {
        id: 'kids' as UnitId,
        impact: 'Produtos que tratam a curiosidade como matéria-prima.',
        description:
          'A KIDS desenvolve produtos que aproximam crianças da tecnologia pela criatividade: objetos para montar, explorar e imaginar, com cuidado de design e de engenharia.',
        capabilities: [
          'Produtos tecnológicos infantis',
          'Brinquedos e experiências criativas',
          'Produtos educativos e interativos',
          'Desenvolvimento de produtos que conectam tecnologia e criatividade',
        ],
        applications: [
          'Um brinquedo de montar que se conecta a uma experiência digital',
          'Um jogo criativo para explorar formas, cores e lógica',
          'Um objeto educativo desenvolvido em parceria com escolas ou marcas',
        ],
      },
      {
        id: 'studio' as UnitId,
        impact: 'Do desenvolvimento à vitrine, com intenção em cada etapa.',
        description:
          'A STUDIO cuida do ciclo de um produto: identifica oportunidades, desenvolve, seleciona, posiciona e apresenta — com um olhar editorial sobre como cada produto chega ao mundo.',
        capabilities: [
          'Desenvolvimento de produtos próprios',
          'Curadoria de produtos selecionados',
          'Pesquisa e validação de produtos',
          'Estratégia e posicionamento',
          'Comercialização em canais digitais e marketplaces',
        ],
        applications: [
          'Uma linha autoral de objetos com identidade e narrativa próprias',
          'A validação de uma oportunidade de produto antes do investimento',
          'O posicionamento e a apresentação de um produto para canais digitais',
        ],
      },
    ],
  },

  projects: {
    label: 'Projetos',
    title: 'Estudos e *conceitos* em desenvolvimento.',
    intro:
      'Um recorte das explorações do ecossistema TERA. Cada projeto indica com clareza o seu estágio: executado, protótipo ou conceito.',
    disclaimer:
      'Todos os projetos desta seleção são conceitos: estudos e propostas de desenvolvimento, não produtos comerciais disponíveis.',
    filter: 'Filtrar projetos por unidade',
    all: 'Todos',
    open: 'Ver detalhes',
    empty: 'Nenhum projeto nesta unidade por enquanto.',
    status: {
      executed: 'Projeto executado',
      prototype: 'Protótipo',
      concept: 'Conceito',
    } as Record<ProjectStatus, string>,
    statusHelp: {
      executed: 'Desenvolvido ou entregue efetivamente.',
      prototype: 'Experimentação em estágio de teste, ainda não disponível como produto.',
      concept: 'Estudo ou proposta, ainda não apresentado como produto comercial disponível.',
    } as Record<ProjectStatus, string>,
    modal: {
      unit: 'Unidade',
      status: 'Status',
      context: 'Contexto',
      challenge: 'Desafio',
      solution: 'Proposta',
      technical: 'Abordagem técnica em estudo',
      applications: 'Aplicações possíveis',
      close: 'Fechar projeto',
      cta: 'Conversar sobre uma ideia parecida',
    },
    items: [
      {
        id: 'modulo-origem',
        unit: 'lab' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Módulo Origem',
        tagline: 'Um sistema modular para ir do arquivo ao objeto.',
        context:
          'Estudo interno sobre como aproximar o desenvolvimento de software da fabricação digital em um único fluxo de trabalho.',
        challenge:
          'Reduzir a distância entre uma ideia descrita em uma conversa e o primeiro protótipo físico que pode ser avaliado nas mãos.',
        solution:
          'Um conceito de plataforma em módulos: uma camada digital que organiza requisitos e variações, e uma camada física de peças padronizadas que aceleram a prototipagem.',
        technical: [
          'Modelagem paramétrica de componentes',
          'Encaixes padronizados para impressão 3D',
          'Interface web para configurar variações',
        ],
        applications: ['Prototipagem rápida para empresas', 'Kits de validação de produto', 'Projetos especiais sob medida'],
      },
      {
        id: 'serie-limiar',
        unit: 'lab' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Série Limiar',
        tagline: 'Objetos corporativos gerados a partir da identidade de uma marca.',
        context:
          'Exploração sobre brindes corporativos como peças de design exclusivas, em vez de itens de catálogo.',
        challenge:
          'Criar objetos que carreguem a identidade de uma marca na própria forma — e não apenas em uma logomarca aplicada.',
        solution:
          'Um conceito de série em que curvas, proporções e texturas são derivadas de parâmetros da marca, resultando em peças únicas para cada empresa.',
        technical: [
          'Geração de formas por parâmetros',
          'Fabricação digital em pequenas séries',
          'Acabamentos foscos e translúcidos',
        ],
        applications: ['Brindes corporativos exclusivos', 'Peças para eventos e lançamentos', 'Presentes institucionais'],
      },
      {
        id: 'blocos-vivos',
        unit: 'kids' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Blocos Vivos',
        tagline: 'Peças de montar que continuam a história em uma experiência digital.',
        context:
          'Estudo sobre a integração entre o brincar físico e experiências digitais, sem substituir um pelo outro.',
        challenge:
          'Usar a tecnologia para ampliar a imaginação da criança — e não para prender a atenção dela em uma tela.',
        solution:
          'Um conceito de blocos de encaixe cujas construções podem ser reconhecidas por uma experiência digital complementar, que propõe novos desafios para montar.',
        technical: [
          'Sistema de encaixe em blocos quadrados',
          'Identificação das peças por padrão visual',
          'Experiência digital complementar',
        ],
        applications: ['Brinquedos de construção', 'Atividades criativas em grupo', 'Projetos com escolas'],
      },
      {
        id: 'atlas-de-bolso',
        unit: 'kids' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Atlas de Bolso',
        tagline: 'Um objeto de descoberta para explorar o mundo ao redor.',
        context:
          'Proposta de produto educativo que estimula a observação e o registro do que a criança encontra no dia a dia.',
        challenge:
          'Transformar curiosidade em hábito: dar à criança um instrumento simples, bonito e resistente para investigar.',
        solution:
          'Um conceito de kit compacto com peças intercambiáveis — lentes, medidores e cartões de desafio — que se reorganizam a cada expedição.',
        technical: [
          'Componentes intercambiáveis',
          'Materiais seguros e duráveis em estudo',
          'Cartões de atividades em séries temáticas',
        ],
        applications: ['Produtos educativos', 'Experiências em família', 'Ações com instituições de ensino'],
      },
      {
        id: 'linha-zero',
        unit: 'studio' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Linha Zero',
        tagline: 'Uma primeira linha autoral de objetos para a mesa de trabalho.',
        context:
          'Estudo de uma coleção própria que traduza a linguagem da TERA em objetos de uso cotidiano.',
        challenge:
          'Desenhar produtos que funcionem como peças de design e, ao mesmo tempo, façam sentido como oferta em canais digitais.',
        solution:
          'Um conceito de coleção enxuta, com poucas peças, materiais contidos e uma narrativa visual única da embalagem à vitrine.',
        technical: [
          'Design de produto e de embalagem',
          'Pesquisa de materiais e acabamentos',
          'Estudo de viabilidade de pequenas séries',
        ],
        applications: ['Produtos próprios', 'Edições limitadas', 'Colaborações com marcas'],
      },
      {
        id: 'vitrine-editorial',
        unit: 'studio' as UnitId,
        status: 'concept' as ProjectStatus,
        title: 'Vitrine Editorial',
        tagline: 'Um método para apresentar produtos como histórias.',
        context:
          'Exploração sobre como posicionamento e apresentação mudam a percepção de valor de um produto em canais digitais.',
        challenge:
          'Sair da lógica de comparação por preço e construir desejo por meio de imagem, texto e contexto.',
        solution:
          'Um conceito de sistema de apresentação — direção de imagem, estrutura de página e tom de voz — aplicável a diferentes produtos e marketplaces.',
        technical: [
          'Diretrizes de imagem e composição',
          'Estrutura de conteúdo para páginas de produto',
          'Critérios de curadoria e posicionamento',
        ],
        applications: ['Lançamento de produtos', 'Reposicionamento de linhas', 'Presença em marketplaces'],
      },
    ],
  },

  about: {
    label: 'Sobre a TERA',
    title: 'Uma empresa feita para *construir* possibilidades.',
    paragraphs: [
      'A TERA é uma Tech Company que conecta tecnologia, criatividade, desenvolvimento e fabricação para transformar ideias em soluções e produtos.',
      'Nascemos com uma visão de ecossistema: unidades com competências próprias, ligadas por uma mesma essência. O que uma desenvolve, a outra amplia — e é nessa conexão que surgem novas possibilidades.',
      'Não medimos nosso trabalho apenas pelo que entregamos, mas pelo que ele torna possível em seguida.',
    ],
    pillars: [
      {
        title: 'Visão',
        text: 'Participar ativamente do que vem a seguir, em vez de apenas acompanhar a evolução.',
      },
      {
        title: 'Tecnologia + criatividade',
        text: 'Tratar engenharia e imaginação como partes de um mesmo processo de criação.',
      },
      {
        title: 'Ecossistema',
        text: 'Três unidades distintas, uma estrutura compartilhada e uma mesma forma de pensar.',
      },
      {
        title: 'Capacidade de desenvolver',
        text: 'Levar ideias do conceito à forma: software, objetos, produtos e experiências.',
      },
    ],
    closing: 'TERA — Tecnologia que transforma ideias em realidade.',
  },

  contact: {
    label: 'Contato',
    title: 'Toda grande ideia começa com uma *conversa*.',
    text: 'Quer desenvolver uma solução, criar um produto ou explorar novas possibilidades com a TERA? Conte um pouco sobre seu projeto.',
    emailLabel: 'Ou escreva diretamente para',
    whatsappLabel: 'Ou fale pelo WhatsApp',
    sceneLabel: 'Anéis de vidro e metal girando lentamente.',
  },

  form: {
    title: 'Agendar uma apresentação',
    progress: 'Etapa {current} de {total}',
    steps: ['Identificação', 'Interesse', 'Projeto', 'Revisão'],
    stepIntro: [
      'Para começar, quem é você?',
      'Quais áreas interessam à sua empresa? Selecione uma ou mais.',
      'Conte um pouco sobre a sua necessidade.',
      'Revise as informações antes de enviar.',
    ],
    fields: {
      name: 'Nome completo',
      company: 'Empresa',
      email: 'E-mail corporativo',
      phone: 'Telefone / WhatsApp',
      interests: 'Áreas de interesse',
      description: 'Descrição da necessidade',
      extra: 'Informações adicionais relevantes',
    },
    placeholders: {
      name: 'Como podemos chamar você?',
      company: 'Nome da empresa',
      email: 'voce@empresa.com.br',
      phone: '(85) 90000-0000',
      description: 'O que você gostaria de desenvolver, criar ou resolver?',
      extra: 'Prazos, referências, contexto do projeto…',
    },
    optional: 'opcional',
    interests: {
      software: 'Desenvolvimento de software e soluções tecnológicas',
      printing: 'Impressão 3D e fabricação digital',
      gifts: 'Brindes corporativos e produtos personalizados',
      product: 'Desenvolvimento de produtos',
      kids: 'Produtos e projetos TERA Kids',
      partnership: 'Parcerias comerciais e estratégicas',
      other: 'Outros assuntos',
    } as Record<InterestId, string>,
    errors: {
      required: 'Preencha este campo.',
      short: 'Escreva um pouco mais para entendermos melhor.',
      long: 'Este texto ultrapassa o limite permitido.',
      email: 'Informe um e-mail válido, como voce@empresa.com.br.',
      phone: 'Informe um telefone válido, com DDD.',
      select: 'Selecione ao menos uma área de interesse.',
      consent: 'É preciso concordar para enviar a solicitação.',
    } as Record<FieldErrorCode, string>,
    errorSummary: 'Revise os campos destacados para continuar.',
    back: 'Voltar',
    next: 'Continuar',
    submit: 'Enviar solicitação',
    sending: 'Enviando…',
    edit: 'Editar',
    empty: 'Não informado',
    honeypot: 'Não preencha este campo',
    privacyNotice:
      'Usamos seus dados apenas para responder a esta solicitação e organizar a apresentação. Saiba mais na nossa',
    privacyLink: 'Política de Privacidade',
    consent: 'Concordo com o uso dos meus dados para que a TERA entre em contato sobre esta solicitação.',
    success: {
      title: 'Obrigado pelo interesse na TERA!',
      text: 'Recebemos sua solicitação. Nossa equipe entrará em contato em breve para entender melhor sua necessidade e organizar uma apresentação.',
      again: 'Enviar outra solicitação',
    },
    failure: {
      title: 'Não foi possível enviar agora.',
      text: 'Tente novamente em instantes ou escreva diretamente para',
      retry: 'Tentar novamente',
    },
  },

  footer: {
    tagline: 'Tecnologia que transforma ideias em realidade.',
    institutional: 'Institucional',
    units: 'Unidades',
    contact: 'Contato',
    legal: 'Privacidade e informações legais',
    privacy: 'Política de Privacidade',
    cookies: 'Política de Cookies',
    preferences: 'Preferências de cookies',
    rights: 'Todos os direitos reservados.',
    location: 'Fortaleza, Ceará — Brasil',
    socialLabel: 'TERA no {name} (abre em nova aba)',
    backToTop: 'Voltar ao topo',
  },

  cookies: {
    title: 'Sua privacidade',
    text: 'Usamos cookies estritamente necessários para o site funcionar e, com a sua permissão, cookies de análise para entender como ele é utilizado.',
    accept: 'Aceitar todos',
    reject: 'Rejeitar opcionais',
    customize: 'Personalizar',
    save: 'Salvar preferências',
    policy: 'Política de Cookies',
    essential: {
      title: 'Estritamente necessários',
      text: 'Guardam sua escolha de cookies e preferências básicas de navegação. Não podem ser desativados.',
      always: 'Sempre ativos',
    },
    analytics: {
      title: 'Análise',
      text: 'Google Analytics 4: métricas agregadas de visitas, seções visualizadas e uso do formulário.',
    },
  },

  legalPage: {
    back: 'Voltar para o site',
    updated: 'Última atualização',
  },

  notFound: {
    code: 'Erro 404',
    title: 'Esta peça saiu do lugar.',
    text: 'A página que você procura não existe ou foi movida. O restante do ecossistema continua no lugar.',
    cta: 'Voltar para o início',
    links: 'Ou siga para',
    illustration: 'O número 404 montado em blocos, com um bloco verde solto, fora do lugar.',
  },
}

export type Content = typeof pt
