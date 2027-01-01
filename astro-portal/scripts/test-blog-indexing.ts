import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  blogEditorialCover,
  blogPostCanBeIndexed,
  blogEditorialListFilter,
  BULK_EDITORIAL_PREFIX,
  requiresEditorialReview,
} from '../src/lib/blog-indexing';

assert.equal(BULK_EDITORIAL_PREFIX, 'rj-local-');
assert.equal(requiresEditorialReview('rj-local-001-curriculo'), true);
assert.equal(requiresEditorialReview('RJ-LOCAL-205-entrevista'), true);
assert.equal(requiresEditorialReview('guia-original-revisado'), false);
assert.equal(requiresEditorialReview(undefined), false);

assert.equal(blogPostCanBeIndexed({ slug: 'rj-local-001-curriculo', isIndexable: true }, true), false);
assert.equal(blogPostCanBeIndexed({ slug: 'guia-original-revisado', isIndexable: true }, true), true);
assert.equal(blogPostCanBeIndexed({ slug: 'guia-original-revisado', isIndexable: false }, true), false);
assert.equal(blogPostCanBeIndexed({ slug: 'guia-original-revisado', isIndexable: true }, false), false);

console.log('blog-indexing: ok');

assert.deepEqual(blogEditorialListFilter(true), {
  NOT: { slug: { startsWith: BULK_EDITORIAL_PREFIX, mode: 'insensitive' } },
});
assert.deepEqual(blogEditorialListFilter(false), {
  NOT: { slug: { startsWith: BULK_EDITORIAL_PREFIX } },
});

const portalSource = readFileSync(new URL('../src/lib/portal.ts', import.meta.url), 'utf8');
const startOf = (method: string) => portalSource.indexOf(method);
const homeFilter = portalSource.slice(startOf('export function publicPostPrismaFilter'), startOf('export async function publicHomeStats'));
const discoveryList = portalSource.slice(startOf('export async function articleList'), startOf('export async function articleBySlug'));
const directLink = portalSource.slice(startOf('export async function articleBySlug'), startOf('export async function blogPostById'));
assert.match(homeFilter, /blogEditorialListFilter\(isPostgresDatabase\(\)\)/);
assert.match(discoveryList.split("} else if (opts.status")[0], /blogEditorialListFilter\(isPostgresDatabase\(\)\)/);
assert.doesNotMatch(directLink, /blogEditorialListFilter/, 'links antigos devem continuar abrindo');
console.log('blog-editorial-list: ok');

const genuine = '/assets/img/covers/guia-original.webp';
assert.equal(blogEditorialCover({ slug: 'guia-revisado', featuredImage: genuine }), genuine);
assert.equal(blogEditorialCover({ slug: 'guia-revisado', featuredImage: 'https://cdn.example.com/editada.webp' }), 'https://cdn.example.com/editada.webp');
assert.equal(blogEditorialCover({ slug: 'RJ-LOCAL-001-curriculo', featuredImage: genuine }), undefined);
for (const invalid of [
  null, '', '//fake.example/a.jpg', 'javascript:alert(1)', 'https://',
  '/assets/img/covers/rj-local/rj-local-001.svg',
  'https://vagasrj.rio.br/assets/img/covers/rj%2Dlocal/rj-local-001.svg',
  '/assets/img/og-vagas-rj.png',
]) {
  assert.equal(blogEditorialCover({ slug: 'guia-revisado', featuredImage: invalid }), undefined);
}
for (const file of [
  '../src/pages/blog/[slug].astro', '../src/components/BlogCard.astro', '../src/lib/seo.ts',
]) {
  const src = readFileSync(new URL(file, import.meta.url), 'utf8');
  assert.match(src, /blogEditorialCover\(article\)/);
}
console.log('blog-editorial-cover: ok');

import { reviewedGuides, relatedGuides, guideTopics, featuredGuides, formatGuideDate } from '../src/lib/reviewed-guides-rj';
assert.equal(new Set(reviewedGuides.map(g => g.slug)).size, reviewedGuides.length);
assert.ok(reviewedGuides.every(g => g.sections.length >= 4 && g.sources.length > 0 && g.sources.every(([,url]) => url.startsWith('https://'))));
const paragraphs = reviewedGuides.flatMap(g => g.sections.flatMap(s => s.paragraphs ?? []));
assert.equal(new Set(paragraphs).size, paragraphs.length, 'Guias não repetem parágrafos');
for (const route of ['../src/pages/index.astro', '../src/pages/blog/index.astro']) {
  assert.match(readFileSync(new URL(route, import.meta.url), 'utf8'), /<ReviewedGuides/);
}
const guideRoute = readFileSync(new URL('../src/pages/guias/[slug].astro', import.meta.url), 'utf8');
assert.match(guideRoute, /guide\.sources\.map/);
assert.match(guideRoute, /status: 404/);
const archivedRoute = readFileSync(new URL('../src/pages/blog/[slug].astro', import.meta.url), 'utf8');
assert.match(archivedRoute, /inReview \? \([\s\S]+Guia temporariamente indisponível[\s\S]+\) : <div class="article-page">[\s\S]+set:html=\{article.content\}/);
assert.match(archivedRoute, /inReview \? undefined : buildArticleSchema/);
assert.match(archivedRoute, /if \(inReview\) Astro\.response\.status = 410/);
assert.match(archivedRoute, /suppressAds=\{inReview\}/);
const sitemap = readFileSync(new URL('../src/lib/sitemap-data.ts', import.meta.url), 'utf8');
assert.match(sitemap, /reviewedGuides\.map\(\(guide\) => toEntry\(\x60\/guias\//);
console.log('reviewed-guides: ok');

const existingTopics = new Set(guideTopics.map(t => t.id));
assert.ok(reviewedGuides.every(g => existingTopics.has(g.topic)));
assert.ok(guideTopics.every(topic => reviewedGuides.some(g => g.topic === topic.id)));
assert.ok(reviewedGuides.every(g => /^\d{4}-\d{2}-\d{2}$/.test(g.publishedOn)));
assert.ok(featuredGuides.length > 0 && featuredGuides.every(g => reviewedGuides.includes(g)));
assert.equal(formatGuideDate('2027-01-01'), '01/01/2027');
assert.ok(reviewedGuides.every(g => relatedGuides(g).every(a => a.slug !== g.slug)));
const navigation = readFileSync(new URL('../src/components/Header.astro', import.meta.url), 'utf8');
assert.match(navigation, /hasPublicCatalog \? catalog :/);
const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
assert.match(layout, /hasPublicCatalog[\s\S]+publicJobPrismaFilter/);
assert.match(layout, /!robots.startsWith\("noindex"\)/);
const emptyJobs = readFileSync(new URL('../src/pages/vagas/index.astro', import.meta.url), 'utf8');
assert.match(emptyJobs, /jobsData.total === 0 && <ReviewedGuides compact/);
console.log('editorial-navigation: ok');

import { monthlyJourney } from '../src/lib/journey-comparison';
assert.deepEqual(monthlyJourney({outMinutes:80,returnMinutes:80,days:22,dailyCost:12.34}),{minutes:3520,cents:27148});
assert.deepEqual(monthlyJourney({outMinutes:52,returnMinutes:52,days:22,dailyCost:0}),{minutes:2288,cents:0});
assert.deepEqual(monthlyJourney({outMinutes:0,returnMinutes:50,days:3,dailyCost:0.01}),{minutes:150,cents:3});
for (const invalid of [
  {outMinutes:NaN,returnMinutes:52,days:22,dailyCost:2},
  {outMinutes:721,returnMinutes:52,days:22,dailyCost:2},
  {outMinutes:52,returnMinutes:-1,days:22,dailyCost:2},
  {outMinutes:52,returnMinutes:52,days:0,dailyCost:2},
  {outMinutes:52,returnMinutes:52,days:32,dailyCost:2},
  {outMinutes:52,returnMinutes:52,days:22,dailyCost:-1},
  {outMinutes:52,returnMinutes:52,days:22,dailyCost:0.001},
]) assert.equal(monthlyJourney(invalid),null);
assert.match(guideRoute,/guide\.slug === 'comparar-trajeto-escala-trabalho-rio' && <JourneyComparison \/>/);
const calcSource = readFileSync(new URL('../src/components/JourneyComparison.astro', import.meta.url),'utf8');
assert.match(calcSource,/event\.preventDefault\(\)/);
assert.match(calcSource,/aria-live="polite"/);
assert.doesNotMatch(calcSource,/\bfetch\(|localStorage|sessionStorage/);
console.log('journey-comparison: ok');
