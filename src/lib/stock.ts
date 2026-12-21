import { Client } from '@notionhq/client';
import { products } from '../data/products';

export interface ProductSizeStock {
  size: string;
  price: string;
  stock: number | null;
}

export interface ProductStockEntry {
  id: string;
  slug: string;
  name: string;
  sizes: ProductSizeStock[];
  totalStock: number | null;
  available: boolean;
  note?: string;
}

export interface StockApiResponse {
  source: 'notion' | 'unconfigured';
  updatedAt: string;
  items: Record<string, ProductStockEntry>;
}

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

function buildDefaultItems(): Record<string, ProductStockEntry> {
  const map: Record<string, ProductStockEntry> = {};
  for (const p of products) {
    const sizeOpts = p.nutritionInfo.filter((n) => n.label.toLowerCase() !== 'berat bersih');
    map[p.id] = {
      id: p.id,
      slug: p.slug,
      name: p.name,
      sizes: sizeOpts.map((s) => ({
        size: s.label,
        price: s.value,
        stock: null,
      })),
      totalStock: null,
      available: true,
    };
  }
  return map;
}

function normalizeName(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function resolveStockDatabaseId(client: Client): Promise<string> {
  const explicitId = getEnv('NOTION_STOCK_DATABASE_ID');
  if (explicitId) return explicitId;

  const blogDbId = getEnv('NOTION_DATABASE_ID').replace(/-/g, '').toLowerCase();
  const searchRes = await client.search({
    query: 'Stok',
    filter: { property: 'object', value: 'database' },
    page_size: 15,
  });

  for (const item of searchRes.results as any[]) {
    if (item.object !== 'database') continue;
    const cleanId = String(item.id || '').replace(/-/g, '').toLowerCase();
    if (blogDbId && cleanId === blogDbId) continue;
    const title = (item.title || [])
      .map((t: any) => t.plain_text || '')
      .join('')
      .toLowerCase();
    if (title.includes('stok') || title.includes('produk') || title.includes('momacy')) {
      return item.id;
    }
  }

  return '';
}

function readNumberProp(props: Record<string, any>, candidates: string[]): number | null {
  for (const key of Object.keys(props)) {
    const lower = key.toLowerCase().trim();
    if (candidates.some((c) => lower === c || lower.includes(c))) {
      const prop = props[key];
      if (prop?.type === 'number' && typeof prop.number === 'number') {
        return Math.max(0, Math.floor(prop.number));
      }
    }
  }
  return null;
}

function readTextProp(props: Record<string, any>, candidates: string[]): string {
  for (const key of Object.keys(props)) {
    const lower = key.toLowerCase().trim();
    if (candidates.some((c) => lower === c || lower.includes(c))) {
      const prop = props[key];
      if (prop?.type === 'title') {
        return (prop.title || []).map((t: any) => t.plain_text || '').join('').trim();
      }
      if (prop?.type === 'rich_text') {
        return (prop.rich_text || []).map((t: any) => t.plain_text || '').join('').trim();
      }
    }
  }
  return '';
}

export async function fetchLiveProductStock(): Promise<StockApiResponse> {
  const defaultItems = buildDefaultItems();
  const token = getEnv('NOTION_TOKEN');

  if (!token) {
    return {
      source: 'unconfigured',
      updatedAt: new Date().toISOString(),
      items: defaultItems,
    };
  }

  try {
    const client = new Client({ auth: token });
    const stockDbId = await resolveStockDatabaseId(client);

    if (!stockDbId) {
      return {
        source: 'unconfigured',
        updatedAt: new Date().toISOString(),
        items: defaultItems,
      };
    }

    const queryRes = await client.databases.query({
      database_id: stockDbId,
      page_size: 50,
    });

    if (!queryRes.results || queryRes.results.length === 0) {
      return {
        source: 'unconfigured',
        updatedAt: new Date().toISOString(),
        items: defaultItems,
      };
    }

    let matchedAny = false;

    for (const page of queryRes.results as any[]) {
      const props = page.properties || {};
      const rowId = readTextProp(props, ['id produk', 'product id', 'kode', 'id']).toLowerCase();
      const rowTitle = readTextProp(props, ['produk', 'nama', 'menu', 'title', 'varian']);
      const rowNote = readTextProp(props, ['catatan', 'keterangan', 'info', 'note']);

      const matchedProduct = products.find((p) => {
        if (rowId && p.id.toLowerCase() === rowId) return true;
        if (rowTitle && normalizeName(p.name) === normalizeName(rowTitle)) return true;
        if (rowTitle && normalizeName(rowTitle).includes(normalizeName(p.name))) return true;
        return false;
      });

      if (!matchedProduct) continue;

      const entry = defaultItems[matchedProduct.id];
      if (!entry) continue;

      const smallStock = readNumberProp(props, ['stok kecil', 'kemasan kecil', '80g', '50g']);
      const largeStock = readNumberProp(props, ['stok besar', 'kemasan besar', '125g', '100g']);
      const singleStock = readNumberProp(props, ['stok', 'sisa']);

      if (entry.sizes.length >= 2 && (smallStock !== null || largeStock !== null)) {
        entry.sizes[0].stock = smallStock ?? 0;
        entry.sizes[1].stock = largeStock ?? 0;
        entry.totalStock = (entry.sizes[0].stock || 0) + (entry.sizes[1].stock || 0);
        entry.available = entry.totalStock > 0;
        matchedAny = true;
      } else if (singleStock !== null) {
        entry.sizes = entry.sizes.map((s) => ({ ...s, stock: singleStock }));
        entry.totalStock = singleStock;
        entry.available = singleStock > 0;
        matchedAny = true;
      }

      if (rowNote) {
        entry.note = rowNote;
      }
    }

    return {
      source: matchedAny ? 'notion' : 'unconfigured',
      updatedAt: new Date().toISOString(),
      items: defaultItems,
    };
  } catch (err) {
    console.warn('[Mommymo Stock] Fallback stok:', (err as Error)?.message || err);
    return {
      source: 'unconfigured',
      updatedAt: new Date().toISOString(),
      items: defaultItems,
    };
  }
}
