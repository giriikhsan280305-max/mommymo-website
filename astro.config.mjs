import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel/serverless';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Membungkus adapter @astrojs/vercel agar setelah .vc-config.json selesai ditulis,
 * runtime "nodejs18.x" (yang sudah dipensiunkan Vercel) otomatis diperbarui ke runtime aktif (Node 20/22/24).
 */
function vercelWithActiveRuntime() {
  const adapter = vercel();
  const origBuildDone = adapter.hooks?.['astro:build:done'];

  if (adapter.hooks && origBuildDone) {
    adapter.hooks['astro:build:done'] = async (params) => {
      await origBuildDone(params);

      const rootDir = path.dirname(fileURLToPath(import.meta.url));
      const funcsDir = path.join(rootDir, '.vercel', 'output', 'functions');
      if (!fs.existsSync(funcsDir)) return;

      const major = Number(process.versions.node.split('.')[0]);
      const targetRuntime = [20, 22, 24].includes(major) ? `nodejs${major}.x` : 'nodejs22.x';

      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else if (entry.name === '.vc-config.json') {
            const cfg = JSON.parse(fs.readFileSync(full, 'utf8'));
            if (cfg.runtime === 'nodejs18.x') {
              cfg.runtime = targetRuntime;
              fs.writeFileSync(full, JSON.stringify(cfg, null, '\t'));
            }
          }
        }
      };

      walk(funcsDir);
    };
  }

  return adapter;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://mommymo-webs.vercel.app',
  output: 'hybrid',
  adapter: vercelWithActiveRuntime(),
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
  ],
});
