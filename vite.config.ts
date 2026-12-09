import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  buildRobotsTxt,
  buildSitemapXml,
  resolveRequestOrigin,
} from './api/_sitemapData.js';

function dynamicSeoFilesPlugin() {
  const attachMiddleware = (middlewares: {
    use: (
      fn: (
        req: {url?: string; headers: Record<string, string | string[] | undefined>},
        res: {
          statusCode: number;
          setHeader: (name: string, value: string) => void;
          end: (body: string) => void;
        },
        next: () => void
      ) => void
    ) => void;
  }) => {
    middlewares.use((req, res, next) => {
      const reqPath = req.url?.split('?')[0];
      if (reqPath === '/sitemap.xml') {
        const origin = resolveRequestOrigin(req.headers);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.end(buildSitemapXml(origin));
        return;
      }
      if (reqPath === '/robots.txt') {
        const origin = resolveRequestOrigin(req.headers);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end(buildRobotsTxt(origin));
        return;
      }
      next();
    });
  };

  return {
    name: 'dynamic-seo-files',
    configureServer(server: {middlewares: Parameters<typeof attachMiddleware>[0]}) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server: {middlewares: Parameters<typeof attachMiddleware>[0]}) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      dynamicSeoFilesPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      target: 'es2020',
      cssMinify: true,
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
