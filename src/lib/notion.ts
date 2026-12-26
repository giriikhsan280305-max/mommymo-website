import { Client } from '@notionhq/client';
import type { BlogCategory, BlogPost, NotionBlock } from '../types';
import { blogCategories, demoArticleBlocks, demoArticles } from '../data/articles';

export type RichTextSegment = {
  text: string;
  href?: string | null;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
};

type RichNotionBlock = NotionBlock & {
  segments?: RichTextSegment[];
  checked?: boolean;
  hasColumnHeader?: boolean;
  tableRows?: string[][];
};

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

/**
 * Mengonversi link berbagi Google Drive (/file/d/<ID>/view, open?id=<ID>, uc?id=<ID>)
 * menjadi endpoint thumbnail langsung agar dapat dimuat oleh tag <img>.
 */
export function normalizeImageUrl(rawUrl?: string): string {
  const fallback =
    'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop';
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;
  const url = rawUrl.trim();
  if (!url) return fallback;

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `/api/img?id=${fileMatch[1]}`;
  }

  const idParamMatch = url.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch?.[1]) {
    return `/api/img?id=${idParamMatch[1]}`;
  }

  const lh3Match = url.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (lh3Match?.[1]) {
    return `/api/img?id=${lh3Match[1]}`;
  }

  return url;
}

function extractPropertyText(prop: any): string {
  if (!prop) return '';
  if (Array.isArray(prop.rich_text) && prop.rich_text.length > 0) {
    return prop.rich_text
      .map((t: any) => t?.plain_text || '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  }
  if (Array.isArray(prop.title) && prop.title.length > 0) {
    return prop.title
      .map((t: any) => t?.plain_text || '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  }
  if (Array.isArray(prop.multi_select) && prop.multi_select.length > 0) {
    return prop.multi_select
      .map((o: any) => o?.name || '')
      .filter(Boolean)
      .join(' ')
      .trim();
  }
  if (prop.select?.name) {
    return String(prop.select.name).trim();
  }
  return '';
}

function extractPropertyTags(prop: any): string[] {
  if (!prop) return [];
  if (Array.isArray(prop.multi_select) && prop.multi_select.length > 0) {
    return prop.multi_select.map((t: any) => String(t?.name || '').trim()).filter(Boolean);
  }
  if (prop.select?.name) {
    return [String(prop.select.name).trim()].filter(Boolean);
  }
  if (Array.isArray(prop.rich_text) && prop.rich_text.length > 0) {
    const raw = prop.rich_text
      .map((t: any) => t?.plain_text || '')
      .join('')
      .trim();
    if (!raw) return [];
    return raw
      .split(/[,;#|]+/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function resolveCategory(
  tags: string[],
  explicitCategory?: string,
  title = '',
  excerpt = ''
): BlogCategory {
  if (explicitCategory && blogCategories.includes(explicitCategory as BlogCategory)) {
    return explicitCategory as BlogCategory;
  }
  for (const tag of tags) {
    const matched = blogCategories.find((c) => c.toLowerCase() === tag.toLowerCase());
    if (matched) return matched;
  }

  const combined = `${tags.join(' ')} ${title} ${excerpt}`.toLowerCase();
  if (/\bresep\b|\bmasak\b|\bbubur tim\b/.test(combined)) {
    return 'Resep MPASI';
  }
  if (/\btekstur\b|\bpuree\b|\bfinger food\b/.test(combined)) {
    return 'Tekstur Makanan';
  }
  if (/\bjadwal\b|\bfood prep\b|\bstok mpasi harian\b|\bporsi\b/.test(combined)) {
    return 'Jadwal Makan';
  }
  if (/\banti-melempem\b|\bsimpan\b|\blabel gizi\b|\bkeamanan\b|\bhigienis\b|\bpengawet\b/.test(combined)) {
    return 'Keamanan Pangan';
  }
  if (/\bgtm\b|\bgerakan tutup mulut\b|\bibu bekerja\b|\bparenting\b|\bdrama\b/.test(combined)) {
    return 'Tips Parenting';
  }
  if (/\balbumin\b|\bzat besi\b|\banemia\b|\bprotein\b|\bstunting\b|\bnutrisi\b|\bgizi\b|\bomega-3\b/.test(combined)) {
    return 'Nutrisi Bayi';
  }

  return 'Edukasi MPASI';
}

/**
 * Mengambil seluruh artikel berstatus 'Published' atau 'Selesai' dari Notion Database.
 * Jika token/database belum dikonfigurasi atau belum memiliki artikel aktif,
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

    const posts: BlogPost[] = response.results.map((page: any) => {
      const props = page.properties || {};

      const rawTitle = extractPropertyText(props.Title) || 'Tanpa Judul';
      const rawSlug = slugify(extractPropertyText(props.Slug) || rawTitle);
      const status =
        props.Status?.select?.name || props.Status?.status?.name || 'Published';
      const date =
        props.Date?.date?.start ||
        props.Tanggal?.date?.start ||
        page.created_time?.split('T')[0] ||
        new Date().toISOString().split('T')[0];
      const updatedDate = page.last_edited_time?.split('T')[0] || date;

      const parsedTags = extractPropertyTags(props.Tags);
      const explicitCat =
        extractPropertyText(props.Category) || extractPropertyText(props.Kategori);
      const excerpt =
        extractPropertyText(props.Excerpt) ||
        'Artikel informatif seputar nutrisi, resep, dan tumbuh kembang bayi persembahan Mommymo.';
      const category = resolveCategory(parsedTags, explicitCat, rawTitle, excerpt);
      const tags = parsedTags.length > 0 ? parsedTags : [category];
      const author = extractPropertyText(props.Author) || 'Tim Edukasi Mommymo';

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
      coverImage = normalizeImageUrl(coverImage);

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

export async function getPostBlocks(pageId: string, slug?: string): Promise<RichNotionBlock[]> {
  const { token, databaseId } = getNotionCredentials();

  if (!token || !databaseId || pageId.startsWith('demo-')) {
    if (slug && demoArticleBlocks[slug]) {
      return demoArticleBlocks[slug];
    }
    return [];
  }

  try {
    const client = new Client({ auth: token });
    const rawBlocks: any[] = [];
    let cursor: string | undefined = undefined;

    do {
      const blocksResponse: any = await client.blocks.children.list({
        block_id: pageId,
        page_size: 100,
        start_cursor: cursor,
      });
      rawBlocks.push(...(blocksResponse.results || []));
      cursor = blocksResponse.has_more ? blocksResponse.next_cursor : undefined;
    } while (cursor);

    const blocks: RichNotionBlock[] = [];
    const joinRich = (arr: any[]) => (arr || []).map((t: any) => t?.plain_text || '').join('');
    const extractSegments = (arr: any[]): RichTextSegment[] => {
      const segs: RichTextSegment[] = [];
      for (const item of arr || []) {
        const plain = item?.plain_text || '';
        if (!plain) continue;
        const explicitHref = item?.href || item?.text?.link?.url || null;
        if (explicitHref) {
          segs.push({
            text: plain,
            href: explicitHref,
            bold: Boolean(item?.annotations?.bold),
            italic: Boolean(item?.annotations?.italic),
            code: Boolean(item?.annotations?.code),
          });
          continue;
        }
        // Auto-detect bare https:// URLs pasted as plain text
        const parts = plain.split(/(https?:\/\/[^\s]+)/g);
        for (const part of parts) {
          if (!part) continue;
          if (/^https?:\/\/[^\s]+$/.test(part)) {
            segs.push({ text: part, href: part });
          } else {
            segs.push({
              text: part,
              bold: Boolean(item?.annotations?.bold),
              italic: Boolean(item?.annotations?.italic),
              code: Boolean(item?.annotations?.code),
            });
          }
        }
      }
      return segs;
    };

    for (const block of rawBlocks) {
      const type = block.type;
      let content = '';
      let segments: RichTextSegment[] | undefined = undefined;
      let caption = '';
      let language = '';
      let checked: boolean | undefined = undefined;
      let hasColumnHeader: boolean | undefined = undefined;
      let tableRows: string[][] | undefined = undefined;

      if (
        type === 'paragraph' ||
        type === 'heading_1' ||
        type === 'heading_2' ||
        type === 'heading_3' ||
        type === 'heading_4' ||
        type === 'bulleted_list_item' ||
        type === 'numbered_list_item' ||
        type === 'quote' ||
        type === 'callout' ||
        type === 'toggle'
      ) {
        content = joinRich(block[type]?.rich_text);
        segments = extractSegments(block[type]?.rich_text);
      } else if (type === 'to_do') {
        content = joinRich(block.to_do?.rich_text);
        segments = extractSegments(block.to_do?.rich_text);
        checked = Boolean(block.to_do?.checked);
      } else if (type === 'code') {
        content = joinRich(block.code?.rich_text);
        language = block.code?.language || '';
      } else if (type === 'divider') {
        content = '---';
      } else if (type === 'image') {
        const rawImg =
          block.image?.type === 'external'
            ? block.image.external?.url
            : block.image?.file?.url || '';
        content = rawImg ? normalizeImageUrl(rawImg) : '';
        caption = joinRich(block.image?.caption);
      } else if (type === 'table') {
        try {
          const tableChildren: any = await client.blocks.children.list({
            block_id: block.id,
            page_size: 100,
          });
          const rows: string[][] = (tableChildren.results || [])
            .filter((r: any) => r.type === 'table_row')
            .map((r: any) =>
              (r.table_row?.cells || []).map((cell: any[]) => joinRich(cell).trim())
            );
          if (rows.length > 0) {
            tableRows = rows;
            hasColumnHeader = Boolean(block.table?.has_column_header);
            content = 'table';
          }
        } catch {
          // Ignore malformed child table errors
        }
      }

      if (content) {
        blocks.push({
          id: block.id,
          type,
          content,
          segments,
          caption,
          language,
          checked,
          hasColumnHeader,
          tableRows,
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

