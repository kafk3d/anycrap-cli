const BASE = 'https://anycrap.shop/api/v1';

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  categories: string[];
  created_at: string;
}

export interface Category {
  slug: string;
  name: string;
  description?: string;
  product_count: number;
}

export interface Meta {
  total: number;
  page: number;
  per_page: number;
  pages: number;
}

async function request<T>(path: string, key: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as any;
    throw new Error(err.error ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function random(key: string, count = 1, category?: string): Promise<Product[]> {
  const params = new URLSearchParams({ count: String(count) });
  if (category) params.set('category', category);
  const data = await request<{ data: Product[] }>(`/products/random?${params}`, key);
  return data.data;
}

export async function search(key: string, q: string, opts: { category?: string; page?: number; perPage?: number } = {}): Promise<{ products: Product[]; meta: Meta }> {
  const params = new URLSearchParams({ q, per_page: String(opts.perPage ?? 10), page: String(opts.page ?? 1) });
  if (opts.category) params.set('category', opts.category);
  const data = await request<{ data: Product[]; meta: Meta }>(`/products?${params}`, key);
  return { products: data.data, meta: data.meta };
}

export async function categories(key: string): Promise<Category[]> {
  const data = await request<{ data: Category[] }>('/categories', key);
  return data.data;
}

export async function getProduct(key: string, slug: string): Promise<Product> {
  const data = await request<{ data: Product }>(`/products/${slug}`, key);
  return data.data;
}
