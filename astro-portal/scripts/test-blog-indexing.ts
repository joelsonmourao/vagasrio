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
