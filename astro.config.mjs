import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import relativeLinks from 'astro-rehype-relative-markdown-links';

export default defineConfig({
	markdown: {
		rehypePlugins: [[relativeLinks, { collectionBase: false, trailingSlash: 'always' }]],
	},
	integrations: [
		starlight({
			title: 'KES Engine',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/PandaDex/kes-engine' }],
			sidebar: [
				{ label: 'Getting Started', items: [{ autogenerate: { directory: 'getting-started' } }] },
				{ label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
				{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
				{ label: 'API Reference', collapsed: true, items: [{ autogenerate: { directory: 'api' } }] },
			],
		}),
	],
});
