import { build } from 'vite';
import { config } from './vite-shared.mjs';

// The landing uses a single stylesheet. Inlining it in the production HTML
// avoids a second render-blocking round trip on slower mobile connections.
// Development keeps the normal Vite stylesheet flow and remains easy to edit.
const inlineProductionCss = () => ({
  name: 'inline-production-css',
  enforce: 'post',
  generateBundle(_, bundle) {
    const htmlAsset = bundle['index.html'];
    if (!htmlAsset) return;

    let html = String(htmlAsset.source);
    const cssFiles = Object.keys(bundle).filter((file) => file.endsWith('.css'));

    for (const file of cssFiles) {
      const cssAsset = bundle[file];
      const css = String(cssAsset.source);
      const escapedFile = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const stylesheet = new RegExp(
        `<link\\s+rel="stylesheet"(?:\\s+crossorigin)?\\s+href="\\./${escapedFile}">`,
      );

      if (!stylesheet.test(html)) continue;
      html = html.replace(stylesheet, `<style data-nutraintel-styles>${css}</style>`);
      delete bundle[file];
    }

    htmlAsset.source = html;
  },
});

await build({
  ...config,
  plugins: [...config.plugins, inlineProductionCss()],
  build: {
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: 60000,
  },
});
