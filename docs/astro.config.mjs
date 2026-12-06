import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import { createStarlightTypeDocPlugin } from 'starlight-typedoc';

const [coreTypeDoc, coreSidebar] = createStarlightTypeDocPlugin();
const [reactTypeDoc, reactSidebar] = createStarlightTypeDocPlugin();

export default defineConfig({
  site: 'https://docs.arshadshah.com/swiftchart/',
  integrations: [
    react(),
    starlight({
      title: 'SwiftChart',
      description:
        'Lightning-fast, zero-dependency Canvas 2D charting library with React bindings.',
      logo: {
        src: './src/assets/logo.svg',
        alt: 'SwiftChart logo',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/arshad-shah/swiftchart',
        },
      ],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://docs.arshadshah.com/swiftchart/og-image.svg' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:type', content: 'image/svg+xml' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://docs.arshadshah.com/swiftchart/og-image.svg' },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#5b8cff' },
        },
      ],
      customCss: ['./src/styles/site.css'],
      plugins: [
        coreTypeDoc({
          entryPoints: ['../src/index.ts'],
          tsconfig: '../tsconfig.json',
          output: 'api/core',
          sidebar: { label: 'Core API', collapsed: true },
          typeDoc: { fileExtension: '.md' },
        }),
        reactTypeDoc({
          entryPoints: ['../src/react/index.tsx'],
          tsconfig: '../tsconfig.json',
          output: 'api/react',
          sidebar: { label: 'React API', collapsed: true },
          typeDoc: { fileExtension: '.md' },
        }),
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Installation', link: '/getting-started/installation/' },
            { label: 'Quick start (Vanilla)', link: '/getting-started/quickstart-vanilla/' },
            { label: 'Quick start (React)', link: '/getting-started/quickstart-react/' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Data mapping', link: '/guides/data-mapping/' },
            { label: 'Theming', link: '/guides/theming/' },
            { label: 'Per-datum colours', link: '/guides/per-datum-colors/' },
            { label: 'Animations', link: '/guides/animations/' },
            { label: 'Responsive', link: '/guides/responsive/' },
            { label: 'Streaming / real-time', link: '/guides/streaming/' },
            { label: 'React refs', link: '/guides/react-refs/' },
            { label: 'Click events & drill-down', link: '/guides/click-events/' },
            { label: 'Accessibility', link: '/guides/accessibility/' },
            { label: 'Building custom charts', link: '/guides/custom-charts/' },
          ],
        },
        {
          label: 'Charts',
          items: [{ autogenerate: { directory: 'charts' } }],
        },
        coreSidebar,
        reactSidebar,
      ],
    }),
  ],
});
