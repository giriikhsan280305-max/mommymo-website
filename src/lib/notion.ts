import { Client } from '@notionhq/client';
import type { BlogCategory, BlogPost, NotionBlock } from '../types';
import { blogCategories, demoArticleBlocks, demoArticles } from '../data/articles';

function getEnv(key: string): string {
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    // @ts-ignore
    return String(import.meta.env[key]);
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return String(process.env[key]);
  }
  return '';
}

function getNotionCredentials(): { token: string; databaseId: string } {
  return {
    token: getEnv('NOTION_TOKEN'),
    databaseId: getEnv('NOTION_DATABASE_ID'),
  };
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} menit baca`;
}

function resolveCategory(tags: string[], explicitCategory?: string): BlogCategory {
  if (explicitCategory && blogCategories.includes(explicitCategory as BlogCategory)) {
    return explicitCategory as BlogCategory;
  }
  for (const tag of tags) {
    const matched = blogCategories.find((c) => c.toLowerCase() === tag.toLowerCase());
    if (matched) return matched;
  }
  return 'Edukasi MPASI';
}

/**
 * Mengambil seluruh artikel berstatus 'Published' dari Notion Database.
 * Jika token/database belum dikonfigurasi atau belum memiliki artikel Published,
 * otomatis menggunakan data demo lokal agar website tetap berjalan penuh.
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  const { token, databaseId } = getNotionCredentials();

  if (!token || !databaseId) {
    return demoArticles;
  }

  try {
    const client = new Client({ auth: token });
    const dbMeta: any = await client.databases.retrieve({ database_id: databaseId });
    const properties = dbMeta?.properties || {};

    const statusType = properties.Status?.type === 'status' ? 'status' : 'select';
    const statusOptions: Array<{ name?: string }> =
      properties.Status?.[statusType]?.options || [];
    const targetStatuses = ['Published', 'Selesai'].filter((name) =>
      statusOptions.some((opt) => opt.name === name)
    );
    if (targetStatuses.length === 0) {
      return demoArticles;
    }

    const datePropName = properties.Date ? 'Date' : properties.Tanggal ? 'Tanggal' : undefined;

    const filter: any =
      targetStatuses.length === 1
        ? { property: 'Status', [statusType]: { equals: targetStatuses[0] } }
        : {
            or: targetStatuses.map((name) => ({
              property: 'Status',
              [statusType]: { equals: name },
            })),
          };

    const queryPayload: any = {
      database_id: databaseId,
      filter,
    };

    if (datePropName) {
      queryPayload.sorts = [{ property: datePropName, direction: 'descending' }];
    }

    const response = await client.databases.query(queryPayload);

    if (!response.results || response.results.length === 0) {
      return demoArticles;
    }

    const joinText = (arr: any[]) =>
      (arr || [])
        .map((t: any) => t?.plain_text || '')
        .join('')
        .replace(/\s+/g, ' ')
        .trim();

    const posts: BlogPost[] = response.results.map((page: any) => {
      const props = page.properties || {};

      const rawTitle = joinText(props.Title?.title) || 'Tanpa Judul';
      const rawSlug = slugify(joinText(props.Slug?.rich_text) || rawTitle);
      const status =
        props.Status?.select?.name || props.Status?.status?.name || 'Published';
      const date =
        props.Date?.date?.start ||
        props.Tanggal?.date?.start ||
        page.created_time?.split('T')[0] ||
        new Date().toISOString().split('T')[0];
      const updatedDate = page.last_edited_time?.split('T')[0] || date;
      const tags: string[] =
        props.Tags?.multi_select?.map((t: any) => t.name) || ['Edukasi MPASI'];
      const explicitCat = props.Category?.select?.name || props.Kategori?.select?.name;
      const category = resolveCategory(tags, explicitCat);
      const excerpt =
        joinText(props.Excerpt?.rich_text) ||
        'Artikel informatif seputar nutrisi, resep, dan tumbuh kembang bayi persembahan Mommymo.';
      const author =
        joinText(props.Author?.rich_text) || 'Tim Edukasi Mommymo';

      let coverImage =
        'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop';
      if (page.cover) {
        coverImage =
          page.cover.type === 'external' ? page.cover.external.url : page.cover.file?.url || coverImage;
      } else if (props.Cover?.files?.[0]) {
        const fileObj = props.Cover.files[0];
        coverImage =
          fileObj.type === 'external' ? fileObj.external.url : fileObj.file?.url || coverImage;
      }

      return {
        id: page.id,
        title: rawTitle,
        slug: rawSlug,
        status: status === 'Draft' ? 'Draft' : 'Published',
        date,
        updatedDate,
        category,
        tags,
        excerpt,
        coverImage,
        readingTime: calculateReadingTime(`${rawTitle} ${excerpt} mpasi mommymo`),
        author,
      };
    });

    return posts;
  } catch (error) {
    console.warn('[Mommymo Notion] Fallback ke artikel demo lokal:', (error as Error)?.message || error);
    return demoArticles;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug || slugify(p.slug) === slugify(slug));
}

export async function getPostBlocks(pageId: string, slug?: string): Promise<NotionBlock[]> {
  const { token, databaseId } = getNotionCredentials();

  if (!token || !databaseId || pageId.startsWith('demo-')) {
    if (slug && demoArticleBlocks[slug]) {
      return demoArticleBlocks[slug];
    }
    return [];
  }

  try {
    const client = new Client({ auth: token });
    const blocksResponse = await client.blocks.children.list({
      block_id: pageId,
      page_size: 100,
    });

    const blocks: NotionBlock[] = [];

    for (const block of blocksResponse.results as any[]) {
      const type = block.type;
      let content = '';
      let caption = '';
      let language = '';

      if (type === 'paragraph') {
        content = block.paragraph?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_1') {
        content = block.heading_1?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_2') {
        content = block.heading_2?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_3') {
        content = block.heading_3?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'bulleted_list_item') {
        content =
          block.bulleted_list_item?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'numbered_list_item') {
        content =
          block.numbered_list_item?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'quote') {
        content = block.quote?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'code') {
        content = block.code?.rich_text?.map((t: any) => t.plain_text).join('') || '';
        language = block.code?.language || '';
      } else if (type === 'image') {
        content =
          block.image?.type === 'external'
            ? block.image.external?.url
            : block.image?.file?.url || '';
        caption = block.image?.caption?.map((t: any) => t.plain_text).join('') || '';
      }

      if (content) {
        blocks.push({
          id: block.id,
          type,
          content,
          caption,
          language,
        });
      }
    }

    if (blocks.length > 0) {
      return blocks;
    }

    return (slug && demoArticleBlocks[slug]) || [];
  } catch (error) {
    console.warn(`[Mommymo Notion] Gagal memuat block (${pageId}):`, (error as Error)?.message || error);
    return (slug && demoArticleBlocks[slug]) || [];
  }
}

export async function getRelatedPosts(
  currentSlug: string,
  tags: string[],
  limit = 3
): Promise<BlogPost[]> {
  const allPosts = await getAllPosts();
  const matched = allPosts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.tags.some((tag) => tags.includes(tag)));

  if (matched.length >= limit) {
    return matched.slice(0, limit);
  }

  const remaining = allPosts
    .filter((post) => post.slug !== currentSlug && !matched.some((m) => m.slug === post.slug))
    .slice(0, limit - matched.length);

  return [...matched, ...remaining];
}
