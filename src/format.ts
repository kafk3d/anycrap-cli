import chalk from 'chalk';
import type { Category, Product } from './api.js';

export function formatProduct(p: Product): string {
  const cats = p.categories.length ? chalk.dim(p.categories.join(', ')) : '';
  const lines = [
    '',
    `  ${chalk.bold.white(p.name)}  ${cats}`,
    '',
    `  ${chalk.gray(p.description)}`,
    '',
    `  ${chalk.dim('→')} ${chalk.cyan(`anycrap.shop/products/${p.slug}`)}`,
    '',
  ];
  return lines.join('\n');
}

export function formatProducts(products: Product[]): string {
  return products.map(formatProduct).join(chalk.dim('─'.repeat(50)) + '\n');
}

export function formatCategories(cats: Category[]): string {
  const maxSlug = Math.max(...cats.map(c => c.slug.length));
  const lines = ['\n'];
  for (const c of cats) {
    const slug = chalk.cyan(c.slug.padEnd(maxSlug + 2));
    const count = chalk.dim(`${c.product_count.toLocaleString()} products`);
    const name = chalk.white(c.name);
    lines.push(`  ${slug}${name}  ${count}`);
  }
  lines.push('');
  return lines.join('\n');
}
