import { defineConfig, passthroughImageService } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { visit } from 'unist-util-visit';

// Opens off-site links in a new tab. Internal links and footnote anchors stay in-place.
function rehypeExternalLinks() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//.test(href)) return;
      node.properties.target = '_blank';
      node.properties.rel = 'noopener noreferrer';
    });
  };
}

// Obsidian-style highlights: ==text== becomes <mark>text</mark>. Code spans are untouched.
// shortcut: only plain text inside ==...== (no **bold** or links inside a highlight).
function remarkHighlight() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index == null || !node.value.includes('==')) return;
      const parts = node.value.split(/==([^=\n]+?)==/);
      if (parts.length === 1) return;
      const out = parts
        .map((value, i) =>
          i % 2
            ? { type: 'highlight', data: { hName: 'mark' }, children: [{ type: 'text', value }] }
            : { type: 'text', value })
        .filter((n) => n.type !== 'text' || n.value);
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}

// Images are served at full quality on purpose (passthrough below); mark them so the
// dev-toolbar audit stops suggesting the Image component for them.
function rehypeMarkImages() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      // literal attribute name: Astro copies markdown-image props verbatim into the <img>
      if (node.tagName === 'img') node.properties['data-image-component'] = 'true';
    });
  };
}

// The footnote heading/back-label are set to Arabic globally (below); for English
// posts (lang: en) swap them to English so an Arabic word does not show on them.
function rehypeLocalizeFootnotes() {
  return (tree, file) => {
    if (file?.data?.astro?.frontmatter?.lang !== 'en') return;
    visit(tree, 'element', (node) => {
      if (node.properties?.id === 'footnote-label') {
        node.children = [{ type: 'text', value: 'Footnotes' }];
      }
      if (
        node.tagName === 'a' &&
        Array.isArray(node.properties?.className) &&
        node.properties.className.includes('data-footnote-backref')
      ) {
        node.properties.ariaLabel = 'Back to content';
      }
    });
  };
}

// Deploys to https://0xSm0ky.github.io (user root repo — no `base` needed).
export default defineConfig({
  site: 'https://0xSm0ky.github.io',
  prefetch: { prefetchAll: true },
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: 'always' },
  // Serve images as-is (no lossy webp re-encode), so text-heavy screenshots stay sharp.
  image: { service: passthroughImageService() },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
    remarkPlugins: [remarkHighlight],
    remarkRehype: {
      footnoteLabel: 'هامش',
      footnoteBackLabel: 'رجوع',
    },
    rehypePlugins: [rehypeExternalLinks, rehypeLocalizeFootnotes, rehypeMarkImages],
  },
});
