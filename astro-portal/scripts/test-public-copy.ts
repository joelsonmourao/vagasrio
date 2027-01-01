import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeSiteName } from '../src/lib/config';
import { sanitizeAdsTxt } from '../src/lib/ads-txt';
import { getRjJobsFaqs } from '../src/lib/jobs-faq';
import { serializeJsonLd } from '../src/lib/seo';
import { buildBaseSalary, buildJobPostingSchema, buildPublicJobPostingSchema, sanitizeJobDescriptionHtml } from '../src/lib/job-posting';
import { formatJobValidThroughBr } from '../src/lib/format';
import { paginatedPath, parsePageParam } from '../src/lib/pagination-pages';

assert.equal(
  normalizeSiteName('Vagas RJ RIO RIO'),
  'Vagas RJ RIO',
  'a marca não pode repetir o sufixo RIO',
);


assert.equal(
  sanitizeAdsTxt('google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0'),
  '',
  'ads.txt não pode publicar o publisher ID de exemplo',
);
assert.equal(
  sanitizeAdsTxt(''),
  '',
  'ads.txt sem publisher ID real deve permanecer indisponível',
);
assert.equal(
  sanitizeAdsTxt('google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0'),
  'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0',
  'ads.txt deve preservar um publisher ID real configurado',
);
assert.doesNotMatch(
  sanitizeAdsTxt(
    'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n' +
      'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0',
  ),
  /pub-0000000000000000/,
  'ads.txt deve remover linha de exemplo quando existir uma linha real',
);

const maliciousJsonLd = serializeJsonLd({
  '@context': 'https://schema.org',
  headline: '</script><script>window.__vagasRjXss=true</script>',
});
assert.doesNotMatch(
  maliciousJsonLd,
  /<\/script/i,
  'JSON-LD não pode conter fechamento literal de script vindo do conteúdo',
);
assert.match(
  maliciousJsonLd,
  /\\u003c\/script>\\u003cscript>/,
  'JSON-LD deve neutralizar sinais de menor antes da injeção no HTML',
);

assert.equal(parsePageParam('2'), 2, 'página válida deve ser preservada');
assert.equal(parsePageParam('abc'), 1, 'página inválida deve voltar para a primeira');
assert.equal(parsePageParam('-3'), 1, 'página negativa deve voltar para a primeira');
assert.equal(paginatedPath('/blog', 1), '/blog', 'página 1 deve manter URL limpa');
assert.equal(paginatedPath('/blog', 3), '/blog?page=3', 'página seguinte deve ter URL própria');

const emptyFaq = getRjJobsFaqs({
  brand: 'Vagas RJ RIO RIO',
  jobCount: 0,
  cities: ['Rio de Janeiro', 'Niterói'],
});
const emptyCopy = emptyFaq.map((item) => item.answer).join(' ');

assert.doesNotMatch(
  emptyCopy,
  /Vagas RJ RIO RIO/i,
  'o FAQ também deve normalizar a marca antes de renderizar conteúdo e schema',
);

assert.doesNotMatch(
  emptyCopy,
  /hoje há\s+vagas|há oportunidades/i,
  'o estado vazio não pode afirmar que existem vagas',
);
assert.match(
  emptyCopy,
  /não (?:exibe|há) vagas públicas ativas/i,
  'o estado vazio deve informar claramente que não há vagas públicas',
);

const oneJobFaq = getRjJobsFaqs({ brand: 'Vagas RJ RIO', jobCount: 1 });
assert.match(
  oneJobFaq[0]?.answer || '',
  /Hoje há 1 vaga pública no portal\./,
  'a concordância do contador singular precisa ser preservada',
);

const publishedAt = new Date('2026-10-08T09:00:00-03:00');
const jobWithoutOptionalFacts = {
  id: 1,
  title: 'Auxiliar administrativo',
  slug: 'auxiliar-administrativo-rio-de-janeiro',
  description: '<p>Descrição completa da oportunidade.</p>',
  publishedAt,
  validThrough: null,
  applyUrl: 'mailto:rh@example.net',
  employmentType: 'FULL_TIME',
  salary: null,
  company: { name: 'Empresa contratante', website: null, logo: null },
  city: { name: 'Rio de Janeiro' },
};

assert.equal(
  buildBaseSalary(null),
  null,
  'salário ausente não pode virar baseSalary zero',
);
assert.equal(
  formatJobValidThroughBr(null, publishedAt),
  'Não informada',
  'a página não pode exibir uma validade inventada',
);

const sanitizedDescription = sanitizeJobDescriptionHtml(
  '<p onclick="alert(1)">Resumo <strong>útil</strong></p><ul><li>Item</li></ul><br class="x"><script>alert(1)</script>',
);
assert.match(sanitizedDescription, /<p>Resumo útil<\/p>/, 'parágrafo seguro deve ser preservado sem atributos');
assert.match(sanitizedDescription, /<ul><li>Item<\/li><\/ul>/, 'lista segura deve ser preservada');
assert.match(sanitizedDescription, /<br>/, 'quebra de linha segura deve ser preservada');
assert.doesNotMatch(sanitizedDescription, /script|onclick|strong/i, 'marcação insegura ou não suportada deve ser removida');

assert.equal(
  buildPublicJobPostingSchema(jobWithoutOptionalFacts, false),
  undefined,
  'vaga indisponível não pode manter JobPosting no HTML',
);
assert.equal(
  buildPublicJobPostingSchema(jobWithoutOptionalFacts, true)?.['@type'],
  'JobPosting',
  'vaga pública deve continuar com JobPosting',
);

const schemaWithoutOptionalFacts = buildJobPostingSchema(jobWithoutOptionalFacts);
assert.equal(
  schemaWithoutOptionalFacts.description,
  '<p>Descrição completa da oportunidade.</p>',
  'JobPosting deve preservar a estrutura HTML segura da descrição',
);
assert.ok(
  !('baseSalary' in schemaWithoutOptionalFacts),
  'JobPosting sem salário real deve omitir baseSalary',
);
assert.ok(
  !('validThrough' in schemaWithoutOptionalFacts),
  'JobPosting sem validade informada deve omitir validThrough',
);
const hiringOrganization = schemaWithoutOptionalFacts.hiringOrganization as Record<string, unknown>;
assert.ok(
  !('logo' in hiringOrganization),
  'empresa sem logotipo real não pode receber a marca do portal como fallback',
);

const schemaWithRealLogo = buildJobPostingSchema({
  ...jobWithoutOptionalFacts,
  company: {
    ...jobWithoutOptionalFacts.company,
    logo: 'https://empresa.example.net/logo.png',
  },
});
assert.equal(
  (schemaWithRealLogo.hiringOrganization as Record<string, unknown>).logo,
  'https://empresa.example.net/logo.png',
  'logotipo real da empresa deve ser preservado',
);

const postalAddress = (
  schemaWithoutOptionalFacts.jobLocation as {
    address: Record<string, unknown>;
  }
).address;
assert.ok(
  !('streetAddress' in postalAddress),
  'JobPosting sem endereço real deve omitir streetAddress',
);

const realSalary = buildBaseSalary('R$ 2.000,00');
assert.equal(
  realSalary?.value.value,
  2000,
  'salário real informado deve continuar no schema',
);

const applicationPageSource = readFileSync(
  new URL('../src/pages/candidatura/[slug].astro', import.meta.url),
  'utf8',
);
assert.ok(
  applicationPageSource.includes('!channelOk || !jobIsPubliclyVisible(job)'),
  'candidatura não pode encaminhar vaga inativa, expirada ou sem canal válido',
);
assert.ok(
  applicationPageSource.includes('robots="noindex,follow"'),
  'página intermediária de candidatura deve permanecer fora do índice',
);

for (const [relativePath, canonicalSnippet] of [
  ['../src/pages/blog/index.astro', "paginatedPath('/blog', page)"],
  ['../src/pages/vagas/index.astro', "paginatedPath('/vagas', page)"],
] as const) {
  const paginatedPageSource = readFileSync(new URL(relativePath, import.meta.url), 'utf8');
  assert.ok(
    paginatedPageSource.includes(canonicalSnippet),
    'listagem paginada deve usar canonical próprio em cada página',
  );
  assert.ok(
    paginatedPageSource.includes('!pageIsValid'),
    'página fora do intervalo deve permanecer fora do índice',
  );
}

for (const [relativePath, canonicalSnippet, label] of [
  ['../src/pages/empresas/[slug].astro', "paginatedPath(`/empresas/${company.slug}`, page)", 'empresa'],
  ['../src/pages/vagas/cidade/[slug].astro', "paginatedPath(`/vagas/cidade/${city.slug}`, page)", 'cidade'],
  ['../src/pages/vagas/categoria/[slug].astro', "paginatedPath(`/vagas/categoria/${category.slug}`, page)", 'categoria'],
] as const) {
  const listingPageSource = readFileSync(new URL(relativePath, import.meta.url), 'utf8');
  assert.ok(
    listingPageSource.includes(canonicalSnippet),
    `${label} paginada deve usar canonical próprio em cada página`,
  );
  assert.ok(
    listingPageSource.includes('pageIsValid'),
    `${label} fora do intervalo deve permanecer fora do índice`,
  );
  assert.ok(
    listingPageSource.includes('hasUnsupportedQuery'),
    `${label} com parâmetro não suportado deve permanecer fora do índice`,
  );
}

const cityListingSource = readFileSync(
  new URL('../src/pages/vagas/cidade/[slug].astro', import.meta.url),
  'utf8',
);
assert.ok(
  cityListingSource.includes('No momento, não há vagas públicas ativas em'),
  'FAQ de cidade sem vagas deve declarar indisponibilidade de forma factual',
);
assert.ok(
  !cityListingSource.includes('answer: \`Sim.'),
  'FAQ de cidade não pode responder sim quando não há vagas públicas',
);

const sitemapSource = readFileSync(new URL('../src/lib/sitemap-data.ts', import.meta.url), 'utf8');
assert.ok(
  sitemapSource.includes('jobs: { some: jobWhereIndexable(includeIndexable) }'),
  'sitemap de empresas deve exigir ao menos uma vaga pública indexável',
);
assert.ok(
  sitemapSource.includes('fetchSitemapCompanies(includeIndexable)'),
  'fallback de schema do sitemap deve ser aplicado também às empresas',
);

const middlewareSource = readFileSync(new URL('../src/middleware.ts', import.meta.url), 'utf8');
const expectedSecurityHeaders = [
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'SAMEORIGIN'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'],
] as const;

for (const [name, value] of expectedSecurityHeaders) {
  assert.ok(
    middlewareSource.includes(`response.headers.set('${name}', '${value}')`),
    `o middleware deve manter ${name}: ${value}`,
  );
}

const baseLayoutSource = readFileSync(
  new URL('../src/layouts/BaseLayout.astro', import.meta.url),
  'utf8',
);
const seoHeadSource = readFileSync(
  new URL('../src/components/SeoHead.astro', import.meta.url),
  'utf8',
);
const publicAppSource = readFileSync(
  new URL('../public/assets/js/app.js', import.meta.url),
  'utf8',
);
assert.ok(
  baseLayoutSource.includes("Astro.cookies.get('portal_vagas_cookie_ok')?.value === '1'"),
  'o servidor deve ler a escolha de cookies antes de montar o head',
);
assert.ok(
  baseLayoutSource.includes('marketingConsent={marketingConsent}'),
  'o layout deve repassar o consentimento ao componente de SEO',
);
assert.ok(
  seoHeadSource.includes('marketingConsent && adsenseEnabled'),
  'AdSense não pode carregar antes do consentimento',
);
assert.ok(
  seoHeadSource.includes('marketingConsent && gaCode'),
  'Analytics não pode carregar antes do consentimento',
);
assert.ok(
  publicAppSource.includes('SameSite=Lax'),
  'a escolha deve ser persistida em cookie de primeira parte',
);
assert.ok(
  publicAppSource.includes('window.location.reload()'),
  'a aceitação deve recarregar a página para ativar os scripts autorizados',
);
assert.ok(
  publicAppSource.includes('consentValue === "1" && adNodes.length > 0'),
  'slots de anúncio não podem ser inicializados após recusa ou antes da escolha',
);

console.log('public-copy: ok');

for (const relativePath of [
  '../src/pages/cidades.astro',
  '../src/pages/categorias.astro',
  '../src/pages/empresas/index.astro',
  '../src/pages/vagas/estado/[uf].astro',
]) {
  const source = readFileSync(new URL(relativePath, import.meta.url), 'utf8');
  assert.match(source, /robots=\{[^\n]*'noindex,follow'/);
  assert.match(source, /servicos\/buscar-emprego-no-sistema-nacional-de-emprego-sine/);
}

const publicCityCatalogSource = readFileSync(new URL('../src/pages/cidades.astro', import.meta.url), 'utf8');
assert.match(publicCityCatalogSource, /itemListElement: withJobs\.slice/);
assert.match(publicCityCatalogSource, /withJobs\.map/);
assert.doesNotMatch(publicCityCatalogSource, /Sem vagas no momento/);
assert.match(sitemapSource, /publicCatalogPaths[\s\S]+openJobs > 0/);
assert.match(sitemapSource, /cityCount > 0/);
assert.match(sitemapSource, /companyCount > 0/);

// Arquivos históricos de empresa sem vaga não são páginas de destino válidas.
const companyPageSource = readFileSync(new URL('../src/pages/empresas/[slug].astro', import.meta.url), 'utf8');
const portalSourceCompany = readFileSync(new URL('../src/lib/portal.ts', import.meta.url), 'utf8');
const missingPageSource = readFileSync(new URL('../src/pages/404.astro', import.meta.url), 'utf8');
assert.match(companyPageSource, /if \(!company\) return Astro\.rewrite\('\/404'\)/);
assert.match(companyPageSource, /jobList\(\{ companyId: company\.id, page \}\)/);
assert.match(companyPageSource, /if \(jobsData\.total === 0 \|\| page > jobsData\.totalPages\) return Astro\.rewrite\('\/404'\)/);
assert.match(portalSourceCompany, /if \(filters\.companyId !== undefined\) \{\s+where\.companyId = filters\.companyId/);
assert.match(missingPageSource, /Astro\.response\.status = 404/);
assert.match(missingPageSource, /robots="noindex,follow"/);

// Transparência sobre dados dos fornecedores e escolha local revisável.
const privacySource = readFileSync(new URL('../src/lib/institutional.ts', import.meta.url), 'utf8');
assert.match(privacySource, /gravar e ler cookies/);
assert.match(privacySource, /web beacons/);
assert.match(privacySource, /endereços IP e outros identificadores/);
assert.match(privacySource, /policies\.google\.com\/technologies\/partner-sites/);
const preferencesSource = readFileSync(new URL('../src/pages/politica-de-cookies.astro', import.meta.url), 'utf8');
assert.match(preferencesSource, /data-cookie-preferences/);
assert.match(publicAppSource, /querySelectorAll\("\[data-cookie-preferences\]"\)/);
assert.match(publicAppSource, /var wasAccepted = readConsent\(\) === "1";\s+storeConsent\("0"\);\s+if \(wasAccepted\) window\.location\.reload\(\);/);
assert.doesNotMatch(publicAppSource, /localStorage\.getItem\(consentKey\)/);
for (const route of ['contato', 'politica-de-privacidade', 'politica-de-cookies', 'termos-de-uso']) {
  assert.match(readFileSync(new URL(`../src/pages/${route}.astro`, import.meta.url), 'utf8'), /<BaseLayout suppressAds\b/);
}

// Exercita o comportamento no navegador com DOM e cookie simulados, sem rede.
import { runInNewContext } from 'node:vm';
function simulateConsent(initialCookie: string, legacyStorage: string | null = null) {
  const listeners = new Map<string, () => void>();
  const visible = new Set<string>();
  let cookie = initialCookie;
  let reloads = 0;
  let focused = false;
  let oldStorage = legacyStorage;
  const banner = { classList: { add: (name: string) => visible.add(name), remove: (name: string) => visible.delete(name) } };
  const btn = (name: string) => ({ addEventListener: (_: string, fn: () => void) => listeners.set(name, fn), focus: () => { focused = true; } });
  const controls: Record<string, unknown> = { 'cookie-banner': banner, 'cookie-accept': btn('accept'), 'cookie-refuse': btn('refuse') };
  const document = {
    get cookie() { return cookie; }, set cookie(v: string) { cookie = v.split(';')[0]; },
    getElementById: (id: string) => controls[id] ?? null,
    querySelectorAll: (s: string) => s === '[data-cookie-preferences]' ? [btn('preferences')] : [],
    querySelector: () => null, addEventListener: () => {},
    body: { classList: { remove: () => {} }, style: { removeProperty: () => {} } },
  };
  const window = { location: { protocol: 'https:', reload: () => { reloads++; } }, matchMedia: () => ({ matches: false, addEventListener: () => {} }), addEventListener: () => {} };
  runInNewContext(publicAppSource, { document, window, localStorage: { getItem: () => oldStorage, removeItem: () => { oldStorage = null; } } });
  return { isVisible: () => visible.has('show'), getCookie: () => cookie, reloads: () => reloads, focused: () => focused, click: (name: string) => listeners.get(name)?.() };
}
const staleConsent = simulateConsent('', '1');
assert.ok(staleConsent.isVisible(), 'cookie expirado requer nova escolha, não confiança em localStorage antigo');
staleConsent.click('refuse');
assert.equal(staleConsent.getCookie(), 'portal_vagas_cookie_ok=0');
assert.equal(staleConsent.reloads(), 0);
assert.equal(staleConsent.isVisible(), false);
const priorConsent = simulateConsent('portal_vagas_cookie_ok=1');
assert.equal(priorConsent.isVisible(), false);
priorConsent.click('preferences');
assert.equal(priorConsent.isVisible(), true);
assert.equal(priorConsent.focused(), true);
priorConsent.click('refuse');
assert.equal(priorConsent.getCookie(), 'portal_vagas_cookie_ok=0');
assert.equal(priorConsent.reloads(), 1, 'revogação deve descarregar scripts ativos por uma nova navegação');
const freshConsent = simulateConsent('');
freshConsent.click('accept');
assert.equal(freshConsent.getCookie(), 'portal_vagas_cookie_ok=1');
assert.equal(freshConsent.reloads(), 1);
