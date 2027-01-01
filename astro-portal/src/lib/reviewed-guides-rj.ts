// Guias editoriais curados, independentes da fila automática de vagas.
// Fontes oficiais consultadas; exemplos ilustrativos não são vagas ou itinerários reais.
export const reviewedGuideDate = '2026-12-31';
export type ReviewedGuide = { slug: string; title: string; description: string; sections: {title: string; paragraphs?: string[]; items?: string[]}[]; sources: [string, string][] };
export const reviewedGuides: ReviewedGuide[] = [
  {
    "slug": "buscar-emprego-nos-canais-oficiais-rj",
    "title": "Onde começar a procurar emprego no Rio de Janeiro",
    "description": "Como escolher entre SINE, Portal Emprega Brasil e os serviços da Prefeitura do Rio, preparar o perfil e verificar um encaminhamento.",
    "sections": [
      {
        "title": "Escolha o canal pela sua necessidade",
        "paragraphs": [
          "Uma busca eficaz começa pelo lugar de trabalho, não pelo nome do portal. Quem mora em São Gonçalo e aceita trabalhar em Niterói precisa registrar as duas possibilidades, se houver disponibilidade real de deslocamento. Quem só pode atuar no município onde mora deve manter essa restrição para não perder tempo com vagas inviáveis.",
          "O Sistema Nacional de Emprego (SINE) reúne serviços de intermediação de mão de obra. O Ministério do Trabalho informa que a consulta pode ser feita pelo Portal Emprega Brasil, pela Carteira de Trabalho Digital e presencialmente na rede SINE. Entre pelos endereços oficiais; não é necessário pagar a um intermediário para consultar esses serviços."
        ]
      },
      {
        "title": "Quando procurar o serviço da capital",
        "paragraphs": [
          "A Prefeitura do Rio de Janeiro oferece consulta e encaminhamento para vagas por meio da sua rede de atendimento ao trabalhador. O serviço municipal é especialmente útil para quem precisa de orientação presencial na capital. O programa Trabalha Rio também realiza ações em diferentes bairros, conforme a programação divulgada oficialmente.",
          "Se você mora em Duque de Caxias, Nova Iguaçu ou outra cidade fora da capital, confirme a unidade responsável pelo seu município na rede SINE. Não presuma que uma unidade da capital é a única opção. Horários, endereços e datas de ações podem mudar; consulte a página do serviço antes de sair."
        ]
      },
      {
        "title": "Três ajustes que melhoram a busca",
        "items": [
          "Separe os cargos que realmente aceita: por exemplo, auxiliar de estoque, repositor ou conferente, se forem compatíveis com sua experiência.",
          "Atualize telefone, e-mail, formação, experiências e região de trabalho. Um cadastro desatualizado pode dificultar o contato.",
          "Verifique o endereço do anúncio, a escala e a exigência de experiência antes de aceitar encaminhamento. Peça confirmação se a informação estiver incompleta."
        ]
      },
      {
        "title": "Exemplo de decisão realista",
        "paragraphs": [
          "Imagine uma pessoa que mora em Campo Grande, tem experiência em estoque e consegue trabalhar durante o dia. Em vez de selecionar qualquer cargo em todo o RJ, ela registra estoque, separação e reposição, filtra locais com retorno viável e acompanha tanto o canal federal como a programação municipal. Se receber uma carta de encaminhamento, guarda a data e verifica o local e o horário da entrevista. Um encaminhamento não representa contratação garantida.",
          "Não encontrou oportunidade adequada? Registre quando consultou, confira se seu perfil está atualizado e volte em outro dia. Não envie CPF ou documentos a números que prometam vagas não verificadas. O cadastro e a contratação pertencem aos serviços ou empregadores oficiais; este portal não intermedeia a contratação."
        ]
      }
    ],
    "sources": [
      [
        "Ministério do Trabalho e Emprego — busca de emprego no SINE",
        "https://www.gov.br/pt-br/servicos/buscar-emprego-no-sistema-nacional-de-emprego-sine"
      ],
      [
        "Portal Emprega Brasil — trabalhador",
        "https://www.gov.br/pt-br/servicos/acessar-portal-emprega-brasil-2013-trabalhador"
      ],
      [
        "Prefeitura do Rio — consulta e encaminhamento",
        "https://pref.rio/servicos/categoria/cidadania/consulta-e-encaminhamento-para-vagas-de-emprego-a8a12ae6"
      ],
      [
        "Prefeitura do Rio — programa Trabalha Rio",
        "https://pref.rio/servicos/categoria/trabalho/programa-trabalha-rio-64b432e9"
      ]
    ]
  },
  {
    "slug": "curriculo-primeiro-emprego-grande-rio",
    "title": "Currículo para primeiro emprego na Grande Rio: exemplos práticos",
    "description": "Um modelo de currículo sem experiência formal, exemplos de experiências reais e como informar sua disponibilidade de trabalho.",
    "sections": [
      {
        "title": "O que colocar quando ainda não teve carteira assinada",
        "paragraphs": [
          "O currículo não precisa começar pelo histórico de carteira assinada. Ele deve mostrar a formação, o que você sabe fazer e a função que procura. Inclua seu nome, município ou bairro, contato atualizado, objetivo, formação e cursos relevantes. Evite inserir CPF, RG, dados bancários e endereço residencial completo em um arquivo que circulará entre empresas.",
          "Se você estudou, ajudou um comércio familiar, organizou materiais de uma ação comunitária ou realizou um projeto escolar, uma atividade real pode indicar sua preparação para o trabalho. Descreva exatamente a participação que teve sem transformar uma ajuda informal em emprego registrado."
        ]
      },
      {
        "title": "Compare duas descrições",
        "paragraphs": [
          "Descrição pouco informativa: «Sou responsável, pontual e sei trabalhar em equipe». O recrutador não consegue identificar nenhuma tarefa que a pessoa já tenha realizado.",
          "Exemplo de quem ajudou numa pequena loja: «Apoiei a organização de mercadorias por categoria, conferi etiquetas e auxiliei no atendimento a clientes em horários de maior movimento». Exemplo de projeto escolar: «Organizei a planilha de tarefas do grupo e acompanhei as entregas até a apresentação». São exemplos ilustrativos; use somente as atividades que você de fato realizou."
        ]
      },
      {
        "title": "Adapte ao cargo e ao deslocamento",
        "paragraphs": [
          "Se a vaga é de auxiliar administrativo, priorize conhecimentos reais de planilhas, organização de documentos ou atendimento. Para estoque, a experiência de separar e conferir produtos é mais relevante que uma lista extensa de adjetivos. Ajuste o objetivo para uma família de cargos sem inventar qualificações.",
          "Na Grande Rio, informar o município e a disponibilidade de turnos ajuda a esclarecer expectativas. Alguém de Belford Roxo que estuda à noite deve confirmar o horário de retorno antes de declarar disponibilidade integral. Não prometa mudança de cidade, escala noturna ou trabalho em fins de semana se ainda não decidiu."
        ]
      },
      {
        "title": "Revise antes de enviar",
        "items": [
          "Use uma página se a trajetória ainda couber nela, com texto legível e sem elementos decorativos que atrapalhem a leitura.",
          "Salve como PDF quando o canal aceitar e confira o arquivo em outro aparelho. Nomeie como Nome_Sobrenome_Curriculo.pdf.",
          "Teste seu telefone e e-mail; remova cursos sem comprovação e datas contraditórias.",
          "Mantenha uma versão básica no seu aparelho e ajuste somente o objetivo e os conhecimentos mais úteis por vaga.",
          "Atualize também o perfil no Portal Emprega Brasil, pois o arquivo não substitui o cadastro oficial."
        ]
      }
    ],
    "sources": [
      [
        "SINE — serviço federal de busca e atualização de perfil",
        "https://www.gov.br/pt-br/servicos/buscar-emprego-no-sistema-nacional-de-emprego-sine"
      ],
      [
        "Ministério do Trabalho — Carteira de Trabalho Digital",
        "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/carteira-de-trabalho"
      ]
    ]
  },
  {
    "slug": "comparar-trajeto-escala-trabalho-rio",
    "title": "Como comparar trajeto e escala antes de aceitar emprego no RJ",
    "description": "Calcule o tempo de ida e volta, compare propostas hipotéticas e verifique a rota pelos canais oficiais de transporte.",
    "sections": [
      {
        "title": "O nome do município não resolve o deslocamento",
        "paragraphs": [
          "Uma oferta que diz apenas Rio de Janeiro pode corresponder a áreas muito diferentes da capital. O mesmo vale para vagas em Nova Iguaçu ou Niterói. Primeiro peça o bairro e a unidade de trabalho. Depois analise a entrada e a saída no horário efetivo da escala, incluindo o tempo até o ponto ou estação.",
          "Faça duas pesquisas: uma de ida no horário de entrada, outra de retorno no horário de saída. Se o trecho incluir metrô, use o mapa e planejador de percurso do MetrôRio para identificar estações, conexões e tempo estimado entre os pontos escolhidos. Essa estimativa começa no embarque e não inclui a caminhada, espera ou outros meios de transporte. Para trem, ônibus ou barcas, confira os horários e avisos do operador correspondente; o caminho de volta pode ser diferente do de ida."
        ]
      },
      {
        "title": "Exemplo de cálculo para duas propostas",
        "paragraphs": [
          "Considere uma simulação, não um trajeto divulgado por uma transportadora. A proposta A exige 55 minutos em transporte, 10 de caminhada e 15 de espera em cada sentido: 80 minutos por trecho. Com ida e volta em 22 dias, são 3.520 minutos, ou 58 horas e 40 minutos por mês.",
          "A proposta B exige 35 minutos em transporte, 7 de caminhada e 10 de espera em cada sentido: 52 minutos por trecho. Nos mesmos 22 dias, são 2.288 minutos, ou 38 horas e 8 minutos. A diferença é de 20 horas e 32 minutos mensais. Uma remuneração maior na proposta A pode justificar isso, mas só você sabe quanto vale essa diferença em sua rotina."
        ]
      },
      {
        "title": "Não compare apenas o salário",
        "items": [
          "Some o tempo de trabalho, o almoço e o deslocamento para estimar quando sairá e voltará para casa.",
          "Solicite a escala real, se há domingos ou feriados e em qual unidade vai trabalhar.",
          "Confira o benefício de transporte com a empresa e calcule eventual custo não coberto, sem assumir tarifas antigas.",
          "Para saída tarde, confirme quais conexões ainda funcionam no horário. Não use como referência apenas uma viagem de manhã.",
          "Se houver troca de unidade, simule os demais locais antes de aceitar."
        ]
      },
      {
        "title": "Decisão e entrevista",
        "paragraphs": [
          "Se ainda estiver em processo seletivo, leve uma pergunta objetiva: «Qual é o endereço da unidade e o horário normal de término do turno? A escala pode mudar?». Isso evita assumir uma condição que não consta no anúncio. Ao aceitar uma proposta, registre as informações confirmadas e revise novamente o trajeto antes do primeiro dia.",
          "Quando a diferença de tempo é pequena, também considere experiências, estabilidade de horário e oportunidades de aprendizado. Não faça a conta só pelo salário bruto nem decida por um local de trabalho que não foi informado."
        ]
      }
    ],
    "sources": [
      [
        "MetrôRio — mapa interativo e planejador de percurso",
        "https://www.metrorio.com.br/VadeMetro/MapaInterativo"
      ]
    ]
  },
  {
    "slug": "identificar-golpe-falsa-vaga-rj",
    "title": "Golpe da falsa vaga: confira antes de enviar dinheiro ou documentos",
    "description": "Aprenda a validar anúncios e contatos de recrutamento, identificar pedidos de pagamento indevidos e reunir evidências de uma fraude.",
    "sections": [
      {
        "title": "O anúncio pode usar o nome de uma empresa real",
        "paragraphs": [
          "Golpistas podem copiar logotipos e páginas de empresas conhecidas para dar aparência legítima a uma oportunidade. A Advocacia-Geral da União noticiou um caso em que atuou contra um site falso que prometia emprego nos Correios e solicitava pagamento. Esse caso mostra por que o nome da empresa e a aparência do anúncio não confirmam quem está por trás do contato.",
          "Se uma vaga de emprego no RJ chegou por um grupo, mensagem ou perfil que você não conhece, abra o site oficial da empresa por conta própria. Procure o setor de carreiras e compare o cargo e o local do processo. Não confie apenas em um link enviado pela mesma pessoa que está pedindo documentos ou um pagamento."
        ]
      },
      {
        "title": "Quando interromper a conversa",
        "items": [
          "Pedem Pix para liberar entrevista, exame, treinamento obrigatório ou contratação sem uma explicação verificável no canal oficial.",
          "Enviam um formulário que solicita a senha da sua conta gov.br, código de SMS, dados bancários ou foto de documentos antes de estabelecer a identidade do contratante.",
          "Tentam pressionar você com um prazo de minutos, promessa de contratação imediata ou ameaça de perder a vaga.",
          "O endereço para a entrevista não confere com a unidade informada oficialmente, ou o contato recusa fornecer o canal institucional de confirmação."
        ]
      },
      {
        "title": "Um roteiro de verificação em vez de uma resposta impulsiva",
        "paragraphs": [
          "Imagine que alguém oferece um emprego em uma loja em Madureira, envia um link e cobra R$ 40 por um suposto crachá antes da entrevista. Não envie o dinheiro. Procure a empresa diretamente; peça o nome do cargo e a identificação do processo seletivo. Confirme pelo canal oficial se existe mesmo esse recrutamento e se o contato está autorizado.",
          "O fato de a loja existir no bairro não comprova que aquela mensagem veio dela. Se não conseguir confirmar, interrompa o contato e não apresente dados adicionais. Se preferir, consulte o SINE como alternativa de busca gratuita."
        ]
      },
      {
        "title": "Se você já enviou dinheiro ou informações",
        "paragraphs": [
          "Guarde capturas da conversa, número do contato, URL, data, eventual comprovante e demais evidências. Não divulgue documentos ou dados pessoais em grupos para pedir ajuda. Procure seu banco pelos canais oficiais se houve pagamento e siga a orientação da instituição. Para registrar a ocorrência, consulte a página do gov.br que descreve o serviço estadual de registro online de crimes no Rio de Janeiro. Use os canais oficiais indicados ali; se o serviço online estiver indisponível ou não atender ao seu caso, procure uma delegacia.",
          "Se compartilhou credenciais, procure o serviço correspondente pelos canais legítimos, proteja o acesso e mantenha as informações sobre o incidente. Não aceite ajuda de outro perfil desconhecido que prometa recuperar o valor mediante novo pagamento."
        ]
      }
    ],
    "sources": [
      [
        "AGU — atuação contra site de falsa vaga dos Correios",
        "https://www.gov.br/agu/pt-br/comunicacao/noticias/agu-derruba-site-fraudulento-que-prometia-emprego-nos-correios"
      ],
      [
        "Gov.br — serviço estadual de registro de crime no RJ",
        "https://www.gov.br/pt-br/servicos-estaduais/servico_estadual?id=17319"
      ],
      [
        "SINE — busca de emprego gratuita",
        "https://www.gov.br/pt-br/servicos/buscar-emprego-no-sistema-nacional-de-emprego-sine"
      ]
    ]
  },
  {
    "slug": "entrevista-estoque-atendimento-rj",
    "title": "Treine para entrevista de estoque e atendimento no RJ",
    "description": "Exercícios para explicar experiências reais, responder a situações operacionais e perguntar sobre a unidade, turno e rotina.",
    "sections": [
      {
        "title": "Prepare evidências concretas",
        "paragraphs": [
          "Auxiliar de estoque e atendente de loja podem ser funções próximas, mas as entrevistas costumam investigar comportamentos diferentes. Em estoque, conte como você organiza, confere e lida com divergências. Em atendimento, explique como escuta, esclarece e encaminha o problema de um cliente.",
          "Escolha uma experiência verdadeira e prepare uma versão curta: qual era a situação, o que cabia a você, o que fez e qual foi o resultado observado. Se não teve emprego formal, use atividade escolar, familiar ou voluntária que tenha acontecido. O importante é separar o que você fez do que outras pessoas fizeram."
        ]
      },
      {
        "title": "Dois exercícios de resposta",
        "paragraphs": [
          "Estoque: imagine que você recebeu itens e percebeu que a quantidade não correspondia à lista. Uma resposta madura explicaria que faria nova contagem, manteria o material separado e avisaria o responsável antes de alterar o registro. Não diga que já realizou inventários se nunca participou de um. Nesse caso, diga que é como agiria e que pediria orientação sobre o procedimento.",
          "Atendimento: imagine um cliente que recebeu uma informação diferente da que está no sistema. Em vez de prometer uma solução sem autoridade, você pode explicar que conferiria a informação, encaminharia ao responsável e manteria o cliente informado sobre o próximo passo. Se tem experiência, acrescente um episódio real em que agiu assim."
        ]
      },
      {
        "title": "Perguntas para levar no dia",
        "items": [
          "Qual será a unidade de trabalho e o turno habitual? Em qual endereço devo comparecer nesta etapa?",
          "Quais tarefas ocupam mais tempo no início do contrato? Há treinamento ou acompanhamento de alguém experiente?",
          "Que equipamento ou sistema é utilizado? Existe alguma exigência de experiência que não aparecia no anúncio?",
          "Qual é a próxima etapa e o canal previsto para a resposta do processo?"
        ]
      },
      {
        "title": "Treine sem complicar",
        "paragraphs": [
          "Grave apenas para você uma resposta de até um minuto sobre sua rotina de estudo ou trabalho. Ouça e veja se ficou claro o que você realmente sabe fazer. Elimine palavras genéricas e detalhes pessoais que não ajudam a explicar sua experiência.",
          "Se a entrevista for na Barra da Tijuca e você mora em São João de Meriti, por exemplo, confirme o local da seleção e a futura unidade antes de declarar que consegue cumprir qualquer escala. Planeje a chegada com antecedência. Em encaminhamentos públicos, utilize as instruções fornecidas pelo serviço oficial e registre o horário confirmado."
        ]
      }
    ],
    "sources": [
      [
        "Prefeitura do Rio — consulta e encaminhamento para vagas",
        "https://pref.rio/servicos/categoria/cidadania/consulta-e-encaminhamento-para-vagas-de-emprego-a8a12ae6"
      ],
      [
        "Ministério do Trabalho — busca de emprego pelo SINE",
        "https://www.gov.br/pt-br/servicos/buscar-emprego-no-sistema-nacional-de-emprego-sine"
      ]
    ]
  },
  {
    "slug": "controle-candidaturas-retorno-rj",
    "title": "Organize suas candidaturas e acompanhe respostas de recrutamento",
    "description": "Um controle simples para evitar candidaturas duplicadas, confirmar entrevistas e proteger seus dados durante a busca.",
    "sections": [
      {
        "title": "Monte o controle antes de abrir outra vaga",
        "paragraphs": [
          "Quando a busca acontece em diferentes plataformas, um mesmo anúncio pode ser compartilhado por vários perfis. Acompanhar somente as mensagens do celular não mostra qual empresa recebeu seu currículo, o que ficou pendente e qual prazo foi confirmado. Uma folha simples ou planilha pessoal resolve a maior parte disso.",
          "Use uma linha por processo seletivo; anote a empresa, a função, o município e a unidade (quando informada), o endereço oficial de candidatura, o dia do envio, o status e o próximo passo. Não registre CPF, senhas ou fotos de documentos nessa tabela."
        ]
      },
      {
        "title": "Teste o modelo com duas linhas hipotéticas",
        "paragraphs": [
          "Linha A — Auxiliar de estoque, unidade em Nova Iguaçu, canal oficial verificado, currículo enviado na segunda-feira; status: aguardando retorno; próximo passo: verificar caixa de entrada. Linha B — Atendente, unidade no Rio de Janeiro, endereço ainda não informado; status: anúncio em conferência; próximo passo: procurar a publicação no site oficial. Não são ofertas disponíveis, somente exemplos de preenchimento.",
          "Se a mesma função aparecer em dois canais, verifique a unidade e o identificador da vaga. Se forem o mesmo processo, mantenha apenas uma linha e o contato de origem legítima. Se forem unidades diferentes, mantenha linhas distintas para não confundir entrevistas."
        ]
      },
      {
        "title": "Defina estados que dizem o que você pode fazer",
        "items": [
          "Em conferência: ainda falta confirmar o anúncio, a localização ou o canal oficial; não envie documentos sensíveis.",
          "Enviado: já fez a candidatura; anote a data e guarde a confirmação.",
          "Entrevista marcada: registre data, horário, local e a pessoa ou equipe que confirmou. Simule o deslocamento antes de sair.",
          "Encerrado: a empresa informou que o processo acabou, você decidiu não seguir ou o anúncio venceu. Não continue disparando o currículo para o mesmo processo."
        ]
      },
      {
        "title": "Como acompanhar sem incomodar",
        "paragraphs": [
          "Use o prazo informado pelo recrutador como referência. Se não foi dado prazo e o canal aceita contato, envie uma mensagem educada perguntando sobre a etapa, sem insistir diariamente. Por exemplo: «Olá! Fiz a candidatura para auxiliar de estoque em [data]. Gostaria de saber se existe previsão de retorno. Obrigado(a).» Não acrescente CPF ou documentos à mensagem.",
          "Caso receba um encaminhamento pelo programa municipal da capital, guarde as orientações oficiais da entrevista e confirme a unidade. Para os processos consultados pelo SINE, mantenha o cadastro atualizado. Acompanhe seu progresso por ações verificadas, não por promessas de contratação."
        ]
      }
    ],
    "sources": [
      [
        "Prefeitura do Rio — consulta e encaminhamento",
        "https://pref.rio/servicos/categoria/cidadania/consulta-e-encaminhamento-para-vagas-de-emprego-a8a12ae6"
      ],
      [
        "Ministério do Trabalho — Portal Emprega Brasil",
        "https://www.gov.br/pt-br/servicos/acessar-portal-emprega-brasil-2013-trabalhador"
      ]
    ]
  }
];
