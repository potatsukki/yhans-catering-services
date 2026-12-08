import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { loadEnv, type Plugin } from 'vite';
import { PRODUCTION_SITE_URL, resolveSiteUrl } from './src/config/siteUrl.ts';
import { INDEXABLE_ROUTES } from './src/seo/pageMeta.ts';
import { createRobotsTxt, createSitemapXml } from './src/seo/siteFiles.ts';

function getBuildSiteUrl(mode: string): string {
  const env = loadEnv(mode, process.cwd(), '');
  return resolveSiteUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL || PRODUCTION_SITE_URL, { requireHttps: true });
}

function seoFilesPlugin(mode: string): Plugin {
  return {
    name: 'yhans-seo-files',
    generateBundle() {
      const siteUrl = getBuildSiteUrl(mode);

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: createRobotsTxt(siteUrl),
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: createSitemapXml(siteUrl),
      });
    },
  };
}

function previewRoutePlugin(): Plugin {
  return {
    name: 'yhans-preview-routes',
    configurePreviewServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const [pathname, query] = request.url?.split('?', 2) ?? [];
        if (pathname && pathname !== '/' && INDEXABLE_ROUTES.some((route) => route.pathname === pathname)) {
          request.url = pathname + '/index.html' + (query ? '?' + query : '');
        } else if (pathname && pathname !== '/' && !pathname.startsWith('/assets/') && !pathname.includes('.') && !INDEXABLE_ROUTES.some((route) => route.pathname === pathname.replace(/\/$/, ''))) {
          try {
            const body = await readFile(join(server.config.root, server.config.build.outDir, '404.html'));
            response.statusCode = 404;
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            response.end(request.method === 'HEAD' ? undefined : body);
            return;
          } catch (error) { next(error); return; }
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode, isSsrBuild, command }) => ({
  plugins: [react(), tailwindcss(), previewRoutePlugin(), ...(!isSsrBuild ? [seoFilesPlugin(mode)] : [])],
  define: command === 'build' ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(getBuildSiteUrl(mode)) } : {},
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        statements: 75,
        branches: 65,
        functions: 75,
        lines: 75,
      },
    },
  },
}));
