// Guias editoriais curados, independentes da fila automática de vagas.
// Fontes oficiais consultadas; exemplos ilustrativos não são vagas ou itinerários reais.
export const reviewedGuideDate = '2026-12-31';
export const guideTopics = [
  { id: 'busca', label: 'Busca e deslocamento' },
  { id: 'formacao', label: 'Formação e seleção' },
  { id: 'documentos', label: 'Documentos, direitos e acessibilidade' },
  { id: 'seguranca', label: 'Segurança na candidatura' },
] as const;
export type GuideTopic = typeof guideTopics[number]['id'];
export type ReviewedGuide = { slug: string; title: string; description: string; topic: GuideTopic; publishedOn: string; sections: {title: string; paragraphs?: string[]; items?: string[]}[]; sources: [string, string][] };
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
    ],
    "topic": "busca",
    "publishedOn": "2026-12-31"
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
    ],
    "topic": "formacao",
    "publishedOn": "2026-12-31"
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
    ],
    "topic": "busca",
    "publishedOn": "2026-12-31"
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
    ],
    "topic": "seguranca",
    "publishedOn": "2026-12-31"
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
    ],
    "topic": "formacao",
    "publishedOn": "2026-12-31"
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
    ],
    "topic": "busca",
    "publishedOn": "2026-12-31"
  },
  {
    "slug": "cursos-gratuitos-faetec-rj",
    "title": "Cursos gratuitos da FAETEC: como escolher e acompanhar o edital",
    "description": "Saiba onde consultar formação profissional presencial e a distância no RJ, verificar pré-requisitos e escolher um curso que faça diferença no currículo.",
    "topic": "formacao",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "Conheça a Formação Inicial e Continuada (FIC)",
        "paragraphs": [
          "Se você está buscando o primeiro emprego ou quer mudar de área, uma formação curta pode ser mais viável do que iniciar outro curso longo imediatamente. A Fundação de Apoio à Escola Técnica (FAETEC) integra a rede pública estadual do Rio de Janeiro e oferece cursos de qualificação profissional, além da educação técnica e superior. O programa FIC possui opções presenciais e a distância em diferentes processos seletivos. Não se trata de uma lista de inscrições abertas: as vagas e regras dependem de cada edital.",
          "A página institucional explica as modalidades. O portal de inscrição dos cursos FIC permite consultar os cursos e acompanhar editais, resultados e calendário. Para não confundir a seleção de qualificação com os processos de educação técnica ou superior, confirme a modalidade antes de ler os requisitos. A formação gratuita não significa que todos os processos de ingresso da instituição tenham as mesmas regras."
        ]
      },
      {
        "title": "Compare dois cursos antes de se inscrever",
        "paragraphs": [
          "Exemplo ilustrativo: uma pessoa que mora em Volta Redonda e procura um cargo administrativo observa que costuma ter dificuldade com planilhas. Ela compara a ementa de um curso de informática com uma formação mais ampla em gestão, identifica o conteúdo que pode praticar e verifica o turno. Se a formação exige presença diária, mede o impacto real da viagem antes de concorrer.",
          "Outra pessoa mora em Itaboraí, trabalha em escala variável e quer migrar para logística. Pode considerar uma opção a distância se houver oferta adequada, acesso à internet e condições de cumprir as atividades. Em vez de escolher pelo nome do certificado, procura uma ementa que explique controle de materiais, organização de estoque e documentação. Não suponha que um curso com esse conteúdo esteja disponível em determinada unidade ou turma."
        ]
      },
      {
        "title": "Leia o edital de forma prática",
        "items": [
          "Confira o período de inscrição, modalidade, unidade, horário, carga horária, escolaridade e idade mínima.",
          "Verifique o método de seleção e o procedimento para confirmar a matrícula. Uma inscrição não significa que a vaga no curso está garantida.",
          "Confira o resultado e a lista de espera nos canais indicados pelo edital; anote a data limite de entrega dos documentos.",
          "Para turma a distância, observe as exigências de acesso, atividades, prazo e avaliação; não confunda flexibilidade de horários com ausência de prazos."
        ]
      },
      {
        "title": "Transforme aprendizado em evidência",
        "paragraphs": [
          "Ao concluir uma atividade real, guarde o certificado e um exemplo de exercício sem dados de terceiros. Por exemplo, uma planilha de controle de estoque preenchida com dados fictícios pode ajudar a explicar o que você aprendeu. No currículo, informe instituição, curso e situação real (em andamento ou concluído), com a data correta. Não declare uma formação técnica ou certificação que não corresponde ao curso frequentado.",
          "Os links abaixo são os canais institucionais da FAETEC. Nenhum deles garante emprego, e este guia não indica inscrições abertas sem confirmação."
        ]
      }
    ],
    "sources": [
      [
        "FAETEC — educação profissionalizante",
        "https://www.faetec.rj.gov.br/inicial-faetec/educacao-profissionalizante/"
      ],
      [
        "FAETEC — perguntas frequentes",
        "https://www.faetec.rj.gov.br/inicial-faetec/perguntas-frequentes-faetec/"
      ],
      [
        "FAETEC — portal FIC",
        "https://portal.faetec.rj.gov.br/InscricaoFic/"
      ],
      [
        "FAETEC — ensino a distância",
        "https://ead.faetec.rj.gov.br/"
      ]
    ]
  },
  {
    "slug": "jovem-aprendiz-ou-estagio-rj",
    "title": "Jovem aprendiz ou estágio no RJ: qual caminho combina com seus estudos?",
    "description": "Compare as duas modalidades, prepare documentos e saiba verificar contrato, escola, entidade formadora e atividades antes de aceitar.",
    "topic": "formacao",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "Modalidades com finalidades diferentes",
        "paragraphs": [
          "Um anúncio que usa as expressões aprendiz e estágio como se fossem sinônimos merece atenção. A aprendizagem profissional é um contrato de trabalho especial que combina prática profissional com formação orientada. O Ministério do Trabalho informa que a modalidade tem requisitos e direitos próprios. Em regra, destina-se aos jovens a partir de 14 e antes de completar 24 anos, com exceção do limite máximo para pessoas com deficiência. Quem não concluiu a educação básica precisa observar a exigência de matrícula e frequência escolar.",
          "Já o estágio é uma atividade educativa vinculada ao curso frequentado. Para verificar se a proposta é de fato estágio, confira a compatibilidade das tarefas com seus estudos e se existe termo de compromisso envolvendo a instituição de ensino. A orientação oficial do Ministério do Trabalho explica esses requisitos. Não basta a empresa dizer que o contrato é um estágio."
        ]
      },
      {
        "title": "Exemplo de quem estuda no município vizinho",
        "paragraphs": [
          "Uma pessoa de 17 anos que mora em São Gonçalo e estuda pela manhã quer trabalhar em Niterói. Ela pode pesquisar aprendizagem que se encaixe no turno da escola e confirmar a entidade responsável pela formação. Antes de aceitar, deve simular o trajeto escola, trabalho e casa, não apenas casa e empresa. Uma oferta aparentemente próxima pode ser incompatível se o intervalo for insuficiente.",
          "Uma estudante de administração de Petrópolis que precisa realizar uma atividade vinculada ao curso consulta a coordenação de estágio antes de assinar. Ela verifica se o horário e o plano de atividades são compatíveis com a instituição de ensino. Os dois são casos hipotéticos e não anúncios de vagas."
        ]
      },
      {
        "title": "O que perguntar ao recrutador",
        "items": [
          "A proposta é aprendizagem ou estágio? Qual será a forma de formalização e qual instituição acompanha as atividades?",
          "Onde ocorre a parte prática e em quais dias acontece a formação teórica, quando aplicável?",
          "Quais são o turno, o local de trabalho, as atividades e o período previsto?",
          "Quem orienta o estudante ou aprendiz durante a rotina? Em caso de prova escolar, com quem deve alinhar o horário?",
          "Quais documentos serão necessários na fase correta, e por qual canal institucional serão enviados?"
        ]
      },
      {
        "title": "Onde confirmar as regras",
        "paragraphs": [
          "Consulte a orientação oficial do Ministério do Trabalho e, no caso de estágio, o setor responsável na sua instituição de ensino. Para aprendizagem, verifique o programa e a entidade formadora declarados na proposta antes de comparecer. O Decreto nº 11.479/2023 apresenta regras da aprendizagem profissional; não é necessário adivinhar condições contratuais pela idade ou nome da vaga.",
          "Prepare um currículo curto com formação, semestre ou ano escolar e horários reais. Não envie documentos de menores para contatos não verificados nem aceite pagamento antecipado para garantir seleção. Em dúvidas sobre a legalidade ou condições individuais, use os serviços oficiais de orientação do trabalho e a instituição de ensino."
        ]
      }
    ],
    "sources": [
      [
        "MTE — aprendizagem profissional: regras e funcionamento",
        "https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/julho/aprendizagem-profissional-regras-direitos-e-funcionamento-do-contrato-de-aprendizagem"
      ],
      [
        "MTE — perguntas frequentes sobre aprendizagem e estágio",
        "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes"
      ],
      [
        "Presidência da República — Decreto nº 11.479/2023",
        "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11479.htm"
      ]
    ]
  },
  {
    "slug": "carteira-trabalho-digital-dados-rj",
    "title": "Carteira de Trabalho Digital: prepare o acesso e confira seus dados",
    "description": "Diferencie problemas de login, dados pessoais e vínculos de trabalho; confira as informações antes da admissão e saiba a quem pedir correção.",
    "topic": "documentos",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "Acesse pelo canal oficial, não por um intermediário",
        "paragraphs": [
          "A Carteira de Trabalho e Previdência Social registra a trajetória profissional. O documento é prioritariamente digital e seu identificador é o CPF. O serviço oficial do governo permite o acesso pela internet e pelo aplicativo. A autenticação é feita pelo próprio titular. Se alguém oferece criar sua carteira em troca de senha ou código de segurança, não entregue essas informações.",
          "Uma pessoa que procura emprego no Rio de Janeiro pode preparar o acesso em casa antes de uma seleção presencial. Isso evita descobrir no balcão ou na admissão que perdeu a senha. Se não tiver aparelho próprio ou conexão suficiente, consulte os canais de atendimento oficiais para orientação; não entregue suas credenciais a desconhecidos."
        ]
      },
      {
        "title": "Descubra qual informação está errada",
        "paragraphs": [
          "Problemas de acesso à conta gov.br, divergências de nome ou nascimento e erros nos contratos são situações diferentes. O FAQ oficial da Carteira Digital informa que dados civis vêm do CPF e orienta solicitar correções pelos órgãos competentes, enquanto inconsistências de vínculos podem exigir correção dos dados enviados pelo empregador. Antes de tentar alterar qualquer registro, identifique qual etapa apresenta o problema.",
          "Imagine que um candidato de Nova Iguaçu encontra data de admissão incorreta no último vínculo. Em vez de editar uma foto do aplicativo, confere os documentos do contrato e comunica o empregador anterior ou atual conforme o vínculo registrado, indicando a divergência exata. Outra pessoa pode notar um sobrenome desatualizado. Nesse caso, verifica a orientação oficial sobre os dados cadastrais, sem presumir que a empresa consiga alterar seu CPF."
        ]
      },
      {
        "title": "O que guardar e o que não enviar",
        "items": [
          "Conserve a carteira física antiga, se tiver. O documento pode ser importante para comprovar vínculos anteriores ao modelo digital.",
          "Identifique o vínculo e a data divergente em sua anotação pessoal. Compare documentos sem divulgar os números em grupos ou redes sociais.",
          "Em processo de admissão legítimo, confirme a identidade da empresa e os documentos exigidos; não compartilhe senha, código de SMS ou tela com informações desnecessárias.",
          "Se não conseguir acessar a conta ou os dados não forem atualizados, consulte a FAQ oficial e os canais de atendimento do Ministério do Trabalho."
        ]
      },
      {
        "title": "Antes do primeiro dia",
        "paragraphs": [
          "Separe as informações confirmadas sobre o novo emprego, como o local real, horário de chegada e contato institucional para admissão. O acesso à Carteira Digital não é uma inscrição automática em vaga de emprego e não comprova contratação por si só. Depois da formalização, confira as anotações e peça esclarecimento se houver diferença entre o combinado e o registrado.",
          "Para casos complexos ou vínculos antigos, não tire conclusões jurídicas a partir de uma tela isolada. Preserve os documentos e procure orientação oficial."
        ]
      }
    ],
    "sources": [
      [
        "Gov.br — obter a Carteira de Trabalho",
        "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho"
      ],
      [
        "Ministério do Trabalho — perguntas frequentes da CTPS Digital",
        "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/carteira-de-trabalho/perguntas-frequentes-carteira-de-trabalho-digital"
      ],
      [
        "Prefeitura de Maricá — serviços oferecidos pelo SINE",
        "https://www.marica.rj.gov.br/servicos-sine/"
      ]
    ]
  },
  {
    "slug": "candidatura-acessivel-pcd-rj",
    "title": "Candidatura acessível para pessoas com deficiência no RJ",
    "description": "Prepare uma seleção de acordo com suas competências e necessidades de acessibilidade, saiba pedir adaptações razoáveis e consultar fontes oficiais.",
    "topic": "documentos",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "Converse sobre as condições concretas do processo",
        "paragraphs": [
          "A Lei Brasileira de Inclusão, especialmente o artigo 34, assegura igualdade de oportunidades e condições acessíveis de trabalho e veda discriminação em etapas de recrutamento e seleção. O direito não se limita às vagas identificadas como exclusivas para pessoas com deficiência. Ao procurar emprego, compare os requisitos profissionais com suas competências e avalie as condições de acessibilidade da seleção, sem pressupor que toda deficiência exige a mesma adaptação.",
          "Para organizar sua busca, separe o que você consegue realizar, os recursos de acessibilidade necessários e o que precisa confirmar. Por exemplo, alguém que usa leitor de tela pode precisar de um formulário compatível, mas não de mudança no horário da entrevista. Uma pessoa com mobilidade reduzida pode precisar confirmar o acesso físico à unidade e as conexões do trajeto. Esses são exemplos, não pressupostos sobre pessoas com deficiência."
        ]
      },
      {
        "title": "Prepare uma mensagem objetiva",
        "paragraphs": [
          "Uma candidata de Belford Roxo recebe um convite para participar de uma entrevista no Centro do Rio e necessita de entrada sem degraus. Ela pode escrever: «Olá, tenho interesse na entrevista. Poderiam confirmar o acesso sem escadas até a sala e informar o endereço completo?» Não precisa detalhar toda a sua história clínica para formular essa pergunta.",
          "Se o processo exige um teste eletrônico e você utiliza tecnologia assistiva, pergunte antes da prova qual plataforma será usada e se permite esse recurso. Confirme o canal de contato para solicitar adaptação. Registre apenas as informações necessárias e preserve a privacidade de dados de saúde."
        ]
      },
      {
        "title": "Antes de sair de casa",
        "items": [
          "Peça o endereço da unidade, e não apenas o município ou bairro indicado no anúncio.",
          "Se utilizar metrô na capital, abra a página oficial de acessibilidade das estações e confirme as condições do percurso antes da viagem, sem pressupor funcionamento de um equipamento.",
          "Verifique as exigências do cargo e quais documentos serão solicitados pela empresa em canal verificado. Evite enviar documentos médicos a grupos ou intermediários desconhecidos.",
          "Se a entrevista for presencial, confirme a entrada, localização da sala, atendimento e eventual adaptação necessária."
        ]
      },
      {
        "title": "Busque orientação e oportunidades em canais oficiais",
        "paragraphs": [
          "O SINE permite procurar oportunidades com base no perfil profissional. A Prefeitura do Rio também mantém seu serviço de consulta e encaminhamento. No cadastro, forneça as informações estritamente necessárias ao canal oficial e acompanhe a seleção sem confundir o encaminhamento com garantia de emprego.",
          "Caso encontre barreiras ou suspeite de discriminação, guarde a documentação pertinente protegendo seus dados e consulte os serviços de orientação competentes. A Lei Brasileira de Inclusão é a referência normativa; este guia explica a preparação prática e não substitui avaliação jurídica individual."
        ]
      }
    ],
    "sources": [
      [
        "Lei Brasileira de Inclusão — Senado Federal",
        "https://legis.senado.gov.br/norma/584958/publicacao/15637494"
      ],
      [
        "Prefeitura do Rio — consulta e encaminhamento para vagas",
        "https://pref.rio/servicos/categoria/cidadania/consulta-e-encaminhamento-para-vagas-de-emprego-a8a12ae6"
      ],
      [
        "Ministério do Trabalho — SINE",
        "https://www.gov.br/pt-br/servicos/buscar-emprego-no-sistema-nacional-de-emprego-sine"
      ],
      [
        "MetrôRio — acessibilidade das estações",
        "https://www.metrorio.com.br/GuiaDoCliente/Acessibilidade"
      ]
    ]
  },
  {
    "slug": "servicos-emprego-marica-volta-redonda",
    "title": "Busca de emprego fora da capital: serviços de Maricá e Volta Redonda",
    "description": "Compare os canais públicos municipais, prepare a consulta de vagas e identifique o atendimento adequado sem depender de listas desatualizadas.",
    "topic": "busca",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "A região de busca pode ser mais ampla do que seu endereço",
        "paragraphs": [
          "Os serviços públicos de intermediação de emprego não se limitam à cidade do Rio de Janeiro. A consulta estadual de intermediação de mão de obra aparece no catálogo gov.br de serviços do Rio de Janeiro. Em municípios com serviços próprios ou unidades integradas à rede nacional, o candidato pode consultar a prefeitura para saber onde receber orientação.",
          "Este guia trata de dois exemplos de regiões distintas do estado, sem afirmar que uma empresa ou vaga esteja disponível agora. Maricá fica na região metropolitana a leste da baía; Volta Redonda fica no Sul Fluminense. Para quem mora em uma dessas áreas, o portal municipal oferece informação local mais específica do que um anúncio genérico com a localização «RJ»."
        ]
      },
      {
        "title": "Maricá: diferencie atendimento de candidatura",
        "paragraphs": [
          "O site da Prefeitura de Maricá apresenta o balcão de emprego do SINE, além de serviços relacionados à carteira de trabalho e ao seguro-desemprego. A Secretaria Municipal de Trabalho e Emprego também apresenta a Casa do Trabalhador e ações de qualificação. São serviços com funções que podem ser complementares, não a mesma coisa.",
          "Se a pessoa mora em Itaipuaçu, por exemplo, deve confirmar se o atendimento desejado é realizado na unidade procurada e se precisa agendamento ou documentos específicos. Os horários publicados em diferentes páginas oficiais podem variar; consulte a página atualizada ou confirme com a prefeitura antes de sair. Não reproduzimos listas de vagas antigas nem prometemos que todos os serviços ocorram em qualquer unidade."
        ]
      },
      {
        "title": "Volta Redonda: use a carta de serviços",
        "paragraphs": [
          "A carta de serviços da Prefeitura de Volta Redonda apresenta o atendimento do SINE, com orientação sobre consulta a vagas e serviços ao trabalhador. Abra a ficha do serviço e verifique sua localização, forma de atendimento e documentação atualizada. Se você mora em Barra Mansa mas pode trabalhar em Volta Redonda, registre as duas regiões de interesse em seu perfil quando isso corresponder à sua disponibilidade real.",
          "A consulta de vagas não é garantia de entrevista; o atendimento pode encaminhar o candidato de acordo com requisitos e disponibilidade. Evite deslocar-se entre municípios apenas com base em uma mensagem encaminhada por terceiros."
        ]
      },
      {
        "title": "Planeje a visita e acompanhe o retorno",
        "items": [
          "Identifique se precisa de cadastramento, atualização de perfil, consulta de vaga ou orientação documental.",
          "Consulte a ficha oficial do serviço e confirme horário, endereço e exigências, especialmente em feriados.",
          "Leve somente os documentos indicados pelo órgão e mantenha seu currículo atualizado.",
          "Anote o próximo passo informado pelo atendente; se receber encaminhamento, registre o número, o local e o horário por conta própria.",
          "Se não houver oportunidade adequada, atualize áreas de interesse e observe os canais da prefeitura e do Portal Emprega Brasil em outra data."
        ]
      }
    ],
    "sources": [
      [
        "Gov.br — intermediação de mão de obra no estado do RJ",
        "https://www.gov.br/pt-br/servicos-estaduais/servico_estadual?id=17236"
      ],
      [
        "Prefeitura de Maricá — serviços SINE",
        "https://www.marica.rj.gov.br/servicos-sine/"
      ],
      [
        "Prefeitura de Maricá — Secretaria de Trabalho e Emprego",
        "https://www.marica.rj.gov.br/secretaria/trabalho-emprego/"
      ],
      [
        "Prefeitura de Volta Redonda — carta de serviços do SINE",
        "https://servicos.voltaredonda.rj.gov.br/cartaServicos/741/"
      ]
    ]
  },
  {
    "slug": "seguro-desemprego-retorno-trabalho-rj",
    "title": "Seguro-desemprego e retorno ao trabalho: organize os próximos passos",
    "description": "Saiba onde consultar o benefício, reunir os documentos e organizar uma nova busca por emprego sem confundir aprovação do seguro com encaminhamento a vaga.",
    "topic": "documentos",
    "publishedOn": "2027-01-01",
    "sections": [
      {
        "title": "Separe as duas tarefas: benefício e recolocação",
        "paragraphs": [
          "Após uma dispensa, você pode ter de organizar documentos, despesas e nova busca de trabalho ao mesmo tempo. O seguro-desemprego é uma assistência financeira temporária sujeita a requisitos legais; não é aprovado automaticamente em toda saída de emprego. O gov.br mantém um serviço de solicitação e uma página de dúvidas frequentes com os requisitos e os canais atuais.",
          "Para não perder prazos, anote o motivo e a data da dispensa e identifique qual modalidade do benefício é pertinente. As regras para trabalhador formal e empregado doméstico não são necessariamente as mesmas. Confira as orientações do serviço antes de calcular um prazo ou contar com o valor de uma parcela."
        ]
      },
      {
        "title": "Reúna os documentos pelo canal correto",
        "paragraphs": [
          "Ao pedir o benefício relativo à dispensa sem justa causa, o serviço oficial orienta usar o documento de requerimento fornecido pelo empregador e o CPF, entre as informações necessárias. Acesse o gov.br ou a Carteira de Trabalho Digital em seu próprio aparelho para solicitar ou acompanhar. Se o sistema apresentar inconsistência, mantenha o comprovante do erro e consulte o atendimento oficial; não crie outro pedido aleatoriamente.",
          "Exemplo hipotético: uma pessoa de Macaé foi dispensada e percebeu que o documento entregue pela empresa não corresponde ao registro que aparece no aplicativo. Antes de tentar corrigir o benefício, confere os documentos de dispensa e pede esclarecimento sobre a divergência. Se não conseguir resolver, consulta o canal oficial informado para a sua situação."
        ]
      },
      {
        "title": "Faça um controle de transição",
        "items": [
          "Registre em uma folha a data da dispensa, a modalidade analisada, o prazo conferido na fonte oficial e os documentos recebidos.",
          "Não inclua uma parcela esperada no orçamento antes de confirmar o status e a data de pagamento pelo canal oficial.",
          "Anote os protocolos e guarde comprovantes em local privado, sem enviar senhas ou dados bancários a contatos desconhecidos.",
          "Atualize o perfil no SINE e escolha as regiões e cargos que aceita trabalhar. Se houver reemprego, consulte a regra do benefício e mantenha as informações corretas."
        ]
      },
      {
        "title": "Se precisar de ajuda presencial",
        "paragraphs": [
          "O serviço federal indica atendimento pela rede conveniada e por unidades de trabalho conforme a necessidade. No estado do Rio, há municípios que oferecem orientação pelo SINE. A página oficial da Prefeitura de Maricá, por exemplo, apresenta esse tipo de atendimento. Isso não significa que uma unidade municipal consiga resolver todos os tipos de recurso ou divergência. Confirme o serviço específico antes do deslocamento.",
          "Os canais de busca de trabalho e de seguro-desemprego têm objetivos distintos. Uma consulta de vaga não confirma aprovação do benefício, e o recebimento do benefício não garante encaminhamento. Se houver dúvida sobre seu caso individual, consulte o Ministério do Trabalho; este guia não calcula parcelas, não registra solicitações e não substitui a análise legal."
        ]
      }
    ],
    "sources": [
      [
        "Gov.br — solicitar seguro-desemprego",
        "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego"
      ],
      [
        "Gov.br — perguntas frequentes sobre seguro-desemprego",
        "https://www.gov.br/pt-br/temas/perguntas-frequentes-seguro-desemprego"
      ],
      [
        "Prefeitura de Maricá — serviços SINE",
        "https://www.marica.rj.gov.br/servicos-sine/"
      ]
    ]
  }
];
export function formatGuideDate(date: string) { return date.split('-').reverse().join('/'); }
// Uma seleção de tópicos diferentes evita apresentar sempre os mesmos guias em todas as páginas.
export const featuredGuides = [
  'buscar-emprego-nos-canais-oficiais-rj',
  'cursos-gratuitos-faetec-rj',
  'carteira-trabalho-digital-dados-rj',
].map(slug => reviewedGuides.find(guide => guide.slug === slug)!).filter(Boolean);
export function relatedGuides(guide: ReviewedGuide) {
  const others = reviewedGuides.filter(item => item.slug !== guide.slug);
  return [...others.filter(item => item.topic === guide.topic), ...others.filter(item => item.topic !== guide.topic)].slice(0, 3);
}
