import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { systemModules } from './src/config/system-modules.mjs';
import { componentFencePlugin } from './src/component-library/component-fence-plugin.mjs';

// O Astro conecta a configuração do Starlight aos catálogos compartilhados do projeto.
const base = '/agrodigital-requirements';
export default defineConfig({
  site: 'https://eu-thomaslopes.github.io',
  base,
  integrations: [
    starlight({
      title: 'AgroDigital · Demonstração',
      description: 'Demonstração dos módulos e histórias de usuário do AgroDigital.',
      favicon: '/favicon.svg',
      locales: {
        root: {
          label: 'Português do Brasil',
          lang: 'pt-BR',
        },
      },
      customCss: ['./src/styles/tokens.css'],
      components: {
        SiteTitle: './src/components/BrandTitle.astro',
        Search: './src/components/Search.astro',
        PageTitle: './src/components/EntityPageTitle.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Sidebar: './src/components/DynamicSidebar.astro',
      },
      sidebar: [
        { label: 'Início', link: '/' },
        ...systemModules.map(({ label, slug }) => ({
          label,
          items: [{ autogenerate: { directory: slug } }],
        })),
      ],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      credits: false,
      routeMiddleware: './src/route-middleware.ts',
    }),
    mdx(),
  ],
  vite: {
    plugins: [componentFencePlugin()],
  },
});
