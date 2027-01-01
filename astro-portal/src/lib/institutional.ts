/** Conteúdo das páginas institucionais (SEO, AdSense, confiança). */
export const institutionalPages: Record<string, { title: string; description: string; html: string }> = {
  sobre: {
    title: 'Sobre o Vagas RJ RIO',
    description:
      'Conheça o Vagas RJ RIO: portal regional independente sobre emprego, formação profissional e candidatura segura no Rio de Janeiro (RJ).',
    html: `
<p>O <strong>Vagas RJ RIO</strong> é um portal regional independente de <strong>orientação para quem procura emprego e divulgação de oportunidades verificadas</strong>, com foco no estado do Rio de Janeiro (RJ). Não somos empresa contratante ou órgão público. A oferta de anúncios varia ao longo do tempo; quando não há vagas públicas, os guias e canais institucionais continuam disponíveis.</p>
<h2>Quem opera o portal</h2>
<p>O Vagas RJ RIO é mantido por responsável editorial pessoa física, com atuação independente no Rio de Janeiro. Não há CNPJ vinculado: o contato oficial para assuntos do site, conteúdo e privacidade é o e-mail <a href="mailto:contato@vagasrj.rio.br">contato@vagasrj.rio.br</a>.</p>
<h2>O que fazemos</h2>
<ul>
  <li>Quando houver anúncios públicos, organizamos vagas por cidade, empresa, categoria e palavra-chave.</li>
  <li>Publicamos <a href="/blog#guias-revisados">guias de candidatura, qualificação, documentos, transporte e segurança</a>. Os textos são independentes das vagas e remetem às fontes oficiais.</li>
  <li>Mantemos páginas claras sobre privacidade, cookies, termos de uso e contato.</li>
</ul>
<h2>O que não fazemos</h2>
<ul>
  <li>Não garantimos contratação nem participamos de processos seletivos.</li>
  <li>Não cobramos do candidato para se candidatar a uma vaga divulgada aqui.</li>
  <li>Não substituímos o site oficial da empresa anunciante — sempre confira a fonte antes de enviar dados.</li>
</ul>
<h2>Transparência</h2>
<p>O portal pode exibir publicidade (Google AdSense) e ferramentas de medição de audiência quando configuradas, sempre em conformidade com nossa <a href="/politica-de-privacidade">Política de Privacidade</a> e <a href="/politica-de-cookies">Política de Cookies</a>.</p>
<p>Dúvidas ou sugestões: <a href="/contato">página de contato</a>.</p>`,
  },
  contato: {
    title: 'Contato',
    description:
      'Entre em contato com o Vagas RJ RIO para dúvidas, correções de vagas, sugestões e questões sobre privacidade ou publicidade.',
    html: `
<p>Use o formulário abaixo ou o e-mail. Respondemos solicitações relacionadas ao portal, conteúdo publicado e políticas do site.</p>
<h2>E-mail oficial</h2>
<p><a href="mailto:contato@vagasrj.rio.br"><strong>contato@vagasrj.rio.br</strong></a></p>
<h2>Quando entrar em contato</h2>
<ul>
  <li><strong>Dúvidas gerais</strong> sobre navegação, guias, informações publicadas ou filtros.</li>
  <li><strong>Correções</strong> se um guia tiver informação incorreta ou uma vaga estiver desatualizada, duplicada ou com link incorreto.</li>
  <li><strong>Privacidade e cookies</strong> — pedidos de esclarecimento conforme a LGPD.</li>
  <li><strong>Publicidade</strong> — questões sobre anúncios exibidos via Google AdSense, quando aplicável.</li>
</ul>
<p>Não atendemos por este canal processos seletivos, solicitações de benefícios ou inscrições em cursos. Use o canal oficial indicado na vaga ou guia; não envie CPF, documentos médicos, senhas ou dados bancários pelo formulário.</p>
<p><a href="/vagas">Consultar vagas</a> · <a href="/blog#guias-revisados">Guias de emprego</a> · <a href="/sobre">Sobre o portal</a></p>`,
  },
  'politica-de-privacidade': {
    title: 'Política de Privacidade',
    description:
      'Política de privacidade do Vagas RJ RIO: dados coletados, cookies, Google Analytics, Google AdSense e seus direitos.',
    html: `
<p>Esta Política de Privacidade descreve como o <strong>Vagas RJ RIO</strong> trata informações quando você visita nosso site. A navegação não constitui consentimento para cookies não essenciais; sua escolha pode ser alterada a qualquer momento na Política de Cookies.</p>
<h2>Quem somos</h2>
<p>O Vagas RJ RIO é um portal de divulgação de vagas de emprego no Rio de Janeiro (RJ). Para contato: <a href="mailto:contato@vagasrj.rio.br">contato@vagasrj.rio.br</a> ou <a href="/contato">/contato</a>.</p>
<h2>Dados que podemos tratar</h2>
<ul>
  <li><strong>Dados de navegação</strong> (endereço IP, tipo de navegador, páginas visitadas, data/hora), via cookies e logs do servidor.</li>
  <li><strong>Dados enviados por você</strong> no formulário de contato, como nome, e-mail, assunto e mensagem.</li>
  <li><strong>Dados administrativos</strong> informados por usuários autorizados nas áreas restritas do portal.</li>
  <li><strong>Dados de medição</strong> quando o Google Analytics (GA4) estiver ativo no site.</li>
</ul>
<h2>Envio do formulário de contato</h2>
<p>O formulário utiliza o serviço FormSubmit para encaminhar nome, e-mail, assunto e mensagem ao endereço oficial do portal. Esses dados são enviados somente quando você aciona o botão de envio. Se preferir não utilizar esse intermediário, escreva diretamente para <a href="mailto:contato@vagasrj.rio.br">contato@vagasrj.rio.br</a>.</p>
<h2>Google Analytics</h2>
<p>Podemos utilizar o Google Analytics, quando configurado e autorizado, para entender o uso do site (páginas mais visitadas, origem do tráfego). O navegador pode compartilhar com o Google informações como URL visitado, endereço IP, cookies e outros identificadores para medição, segurança e melhoria dos serviços. O Google trata esses dados conforme suas próprias políticas. Consulte a <a href="https://policies.google.com/privacy?hl=pt-BR">Política de Privacidade do Google</a>.</p>
<h2>Google AdSense e publicidade</h2>
<p>Podemos exibir anúncios do <strong>Google AdSense</strong> quando a publicidade estiver ativa e o consentimento aplicável tiver sido obtido. Nesse caso, o Google e outros fornecedores de publicidade podem gravar e ler cookies no navegador, usar web beacons (pixels de medição), endereços IP e outros identificadores e receber informações sobre as páginas visitadas e a interação com anúncios. Esses dados podem ser usados e compartilhados com parceiros de publicidade para disponibilizar e medir anúncios, proteger contra fraude e, quando permitido pelas preferências e pelo consentimento, personalizar a publicidade. Consulte <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR">como o Google usa informações de sites e apps que utilizam seus serviços</a> e as <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">configurações de anúncios do Google</a>. O arquivo <a href="/ads.txt">ads.txt</a> identifica o editor autorizado quando configurado.</p>
<p>Para rever ou retirar o consentimento local, abra a <a href="/politica-de-cookies">Política de Cookies</a> e selecione “Alterar minhas preferências de cookies”. Quando o Google apresentar seu aviso de consentimento de publicidade, utilize também os controles desse aviso para gerenciar os fornecedores e finalidades de publicidade.</p>
<h2>Cookies</h2>
<p>Utilizamos cookies essenciais e, com seu consentimento quando aplicável, cookies de análise e publicidade. Detalhes em <a href="/politica-de-cookies">Política de Cookies</a>.</p>
<h2>Base legal e finalidades (LGPD)</h2>
<p>Tratamos dados com base em legítimo interesse (segurança e melhoria do serviço), execução de medidas pré-contratuais quando você nos contata, e consentimento quando exigido para cookies não essenciais.</p>
<h2>Seus direitos</h2>
<p>Você pode solicitar acesso, correção ou exclusão de dados pessoais que tratarmos diretamente, enviando e-mail para contato@vagasrj.rio.br. Responderemos em prazo razoável.</p>
<h2>Retenção e segurança</h2>
<p>Mantemos logs e configurações pelo tempo necessário à operação do portal. Adotamos medidas técnicas razoáveis (HTTPS em produção, acesso restrito ao painel administrativo).</p>
<h2>Alterações</h2>
<p>Esta política pode ser atualizada. A data da versão vigente será indicada no rodapé ou nesta página quando alterada.</p>`,
  },
  'politica-de-cookies': {
    title: 'Política de Cookies',
    description:
      'Saiba quais cookies o Vagas RJ RIO utiliza: essenciais, Google Analytics, Google AdSense e como gerenciar preferências.',
    html: `
<p>Esta página explica o uso de <strong>cookies</strong> e tecnologias semelhantes no site Vagas RJ RIO.</p>
<h2>O que são cookies</h2>
<p>Cookies são pequenos arquivos armazenados no seu navegador que permitem lembrar preferências ou medir o uso do site.</p>
<h2>Tipos de cookies que podemos usar</h2>
<ul>
  <li><strong>Essenciais</strong> — necessários ao funcionamento (ex.: sessão do painel administrativo, preferência de consentimento de cookies).</li>
  <li><strong>Análise</strong> — Google Analytics (GA4), quando ativo, para estatísticas agregadas de visitas.</li>
  <li><strong>Publicidade</strong> — Google AdSense e parceiros, quando ativos, para exibir e medir anúncios.</li>
</ul>
<h2>Consentimento</h2>
<p>Ao clicar em &quot;Aceitar cookies&quot; no aviso do site, você concorda com cookies não essenciais conforme esta política. Se clicar em &quot;Recusar&quot;, mantemos apenas cookies essenciais (ex.: preferência de consentimento) e não carregamos medição/publicidade dependente de consentimento. Para rever a escolha local, use o botão “Alterar minhas preferências de cookies” nesta página. A recusa após uma aceitação impede novos carregamentos locais de ferramentas de análise e publicidade dependentes dessa escolha. Ela não apaga automaticamente dados que terceiros já trataram; também é possível excluir cookies pelas configurações do navegador.</p>
<h2>Como gerenciar cookies</h2>
<ul>
  <li>Chrome, Firefox, Safari e Edge: menu de privacidade / cookies do navegador.</li>
  <li>Desativar anúncios personalizados do Google: <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">adssettings.google.com</a>.</li>
</ul>
<h2>Cookies de terceiros</h2>
<p>Quando seus serviços estão habilitados e autorizados, Google (Analytics e AdSense) e outros fornecedores podem gravar e ler cookies e usar pixels de medição (web beacons), endereços IP ou outros identificadores para análise, publicidade e segurança. Saiba <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR">como o Google usa informações de sites e apps parceiros</a>. Quando houver aviso de consentimento do Google, utilize também os controles desse aviso para gerir suas preferências de publicidade.</p>
<p>Questões: <a href="/contato">contato</a> · <a href="/politica-de-privacidade">privacidade</a>.</p>`,
  },
  'termos-de-uso': {
    title: 'Termos de Uso',
    description:
      'Termos de uso do Vagas RJ RIO: divulgação de vagas, limitações de responsabilidade, links externos e regras para candidatos.',
    html: `
<p>Ao acessar o <strong>Vagas RJ RIO</strong>, você concorda com estes Termos de Uso. Se não concordar, não utilize o site.</p>
<h2>Natureza do serviço</h2>
<p>O Vagas RJ RIO <strong>divulga oportunidades quando publicamente disponíveis e publica orientações informativas</strong> sobre emprego no estado do Rio de Janeiro. Não somos empregador, agência de recrutamento nem garantimos contratação.</p>
<h2>Candidatura</h2>
<ul>
  <li>A candidatura é feita no site ou canal indicado pela <strong>empresa anunciante</strong>, não neste portal.</li>
  <li><strong>Não cobramos</strong> taxas, depósitos ou pagamentos para candidatura.</li>
  <li>Desconfie de pedidos de dinheiro, senhas bancárias ou documentos em canais não oficiais.</li>
</ul>
<h2>Responsabilidade das empresas</h2>
<p>Cada empresa é responsável pelo conteúdo, veracidade e legalidade das vagas que publica ou autoriza a publicar. O Vagas RJ RIO pode remover anúncios suspeitos, fraudulentos ou que violem estes termos.</p>
<h2>Conteúdo do blog</h2>
<p>Artigos têm caráter informativo e não constituem aconselhamento jurídico ou garantia de emprego.</p>
<h2>Links externos</h2>
<p>Links para sites de terceiros (empresas, candidatura) não implicam endosso. Acesse por sua conta e risco.</p>
<h2>Propriedade intelectual</h2>
<p>Textos, marca e layout do portal pertencem ao Vagas RJ RIO ou licenciadores. É proibida cópia automatizada em massa sem autorização.</p>
<h2>Limitação de responsabilidade</h2>
<p>O site é oferecido &quot;como está&quot;. Não nos responsabilizamos por danos indiretos decorrentes do uso das informações publicadas ou de sites de terceiros.</p>
<h2>Alterações</h2>
<p>Podemos alterar estes termos a qualquer momento. O uso continuado após alterações constitui aceite.</p>
<p><a href="/politica-de-privacidade">Privacidade</a> · <a href="/contato">Contato</a></p>`,
  },
};
