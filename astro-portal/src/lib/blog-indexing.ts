export const BULK_EDITORIAL_PREFIX = 'rj-local-';

/**
 * O pacote rj-local foi gerado em massa e precisa de revisão editorial
 * individual antes de voltar ao índice. As páginas continuam acessíveis,
 * mas não devem disputar busca nem entrar no sitemap enquanto estiverem
 * nesta fila de revisão.
 */
export function requiresEditorialReview(slug: string | null | undefined): boolean {
  return Boolean(slug?.trim().toLowerCase().startsWith(BULK_EDITORIAL_PREFIX));
}

export function blogPostCanBeIndexed(
  post: { slug: string; isIndexable?: boolean },
  indexingOn: boolean,
): boolean {
  return indexingOn && post.isIndexable !== false && !requiresEditorialReview(post.slug);
}

/** Oculta da vitrine somente o lote que exige revisão; não muda conteúdo salvo. */
export function blogEditorialListFilter(postgres: boolean) {
  const startsWith = { startsWith: BULK_EDITORIAL_PREFIX };
  return {
    NOT: {
      slug: postgres ? { ...startsWith, mode: 'insensitive' as const } : startsWith,
    },
  };
}

/** O lote em revisão e as capas produzidas pelo gerador não passam à vitrine. */
export function blogEditorialCover(post: { slug: string; featuredImage?: string | null }): string | undefined {
  const cover = post.featuredImage?.trim();
  if (!cover || requiresEditorialReview(post.slug) || /[\\\x00-\x20\x7f]/.test(cover)) return undefined;
  const local = cover.startsWith('/') && !cover.startsWith('//');
  if (!local && !cover.startsWith('https://')) return undefined;
  try {
    const url = new URL(cover, 'https://vagasrj.rio.br');
    const path = decodeURIComponent(url.pathname).toLowerCase();
    if (path.startsWith('/assets/img/covers/rj-local/') || path === '/assets/img/og-vagas-rj.png') {
      return undefined;
    }
    return cover;
  } catch {
    return undefined;
  }
}
