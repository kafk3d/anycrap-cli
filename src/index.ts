#!/usr/bin/env node
import { program } from 'commander';
import chalk from 'chalk';
import { getApiKey, saveApiKey } from './config.js';
import { random, search, categories, getProduct } from './api.js';
import { formatProduct, formatProducts, formatCategories } from './format.js';

function requireKey(): string {
  const key = getApiKey();
  if (!key) {
    console.error(chalk.red('No API key found.'));
    console.error(`Run ${chalk.cyan('anycrap key <your-key>')} or set ${chalk.cyan('ANYCRAP_API_KEY')}.\nGet a free key at ${chalk.underline('anycrap.shop/developers')}`);
    process.exit(1);
  }
  return key;
}

program
  .name('anycrap')
  .description('35,000+ absurdist AI products on demand.')
  .version('1.0.0');

program
  .command('key <apikey>')
  .description('Save your API key (~/.config/anycrap/key)')
  .action((apikey: string) => {
    if (!apikey.startsWith('ak_')) {
      console.error(chalk.red('Invalid key — should start with ak_'));
      console.error(`Get one free at ${chalk.underline('anycrap.shop/developers')}`);
      process.exit(1);
    }
    saveApiKey(apikey);
    console.log(chalk.green('✓ API key saved.'));
  });

program
  .command('random')
  .description('Get random product(s)')
  .option('-c, --category <slug>', 'Filter by category')
  .option('-n, --count <n>', 'Number of products (max 10)', '1')
  .option('--json', 'Output raw JSON')
  .action(async (opts: { category?: string; count: string; json?: boolean }) => {
    const key = requireKey();
    try {
      const products = await random(key, parseInt(opts.count, 10), opts.category);
      if (opts.json) { console.log(JSON.stringify(products, null, 2)); return; }
      console.log(formatProducts(products));
    } catch (e: any) {
      console.error(chalk.red(e.message)); process.exit(1);
    }
  });

program
  .command('search <query>')
  .description('Search products by name')
  .option('-c, --category <slug>', 'Filter by category')
  .option('-p, --page <n>', 'Page number', '1')
  .option('--json', 'Output raw JSON')
  .action(async (query: string, opts: { category?: string; page: string; json?: boolean }) => {
    const key = requireKey();
    try {
      const { products, meta } = await search(key, query, { category: opts.category, page: parseInt(opts.page, 10) });
      if (opts.json) { console.log(JSON.stringify({ products, meta }, null, 2)); return; }
      if (!products.length) { console.log(chalk.dim('\n  No results.\n')); return; }
      console.log(chalk.dim(`\n  ${meta.total.toLocaleString()} results — page ${meta.page}/${meta.pages}\n`));
      console.log(formatProducts(products));
    } catch (e: any) {
      console.error(chalk.red(e.message)); process.exit(1);
    }
  });

program
  .command('get <slug>')
  .description('Get a product by slug')
  .option('--json', 'Output raw JSON')
  .action(async (slug: string, opts: { json?: boolean }) => {
    const key = requireKey();
    try {
      const product = await getProduct(key, slug);
      if (opts.json) { console.log(JSON.stringify(product, null, 2)); return; }
      console.log(formatProduct(product));
    } catch (e: any) {
      console.error(chalk.red(e.message)); process.exit(1);
    }
  });

program
  .command('categories')
  .description('List all categories with product counts')
  .option('--json', 'Output raw JSON')
  .action(async (opts: { json?: boolean }) => {
    const key = requireKey();
    try {
      const cats = await categories(key);
      if (opts.json) { console.log(JSON.stringify(cats, null, 2)); return; }
      console.log(formatCategories(cats));
    } catch (e: any) {
      console.error(chalk.red(e.message)); process.exit(1);
    }
  });

program.parse();
