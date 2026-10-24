// @ts-check
import {
	defineConfig
} from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.selvmc.com',
	integrations: [
		starlight({
			title: 'Selv',
			logo: {
				dark: './src/assets/selv-light.svg',
				light: './src/assets/selv-dark.svg',
			},
			social: [{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/Knockerr/selv'
				},
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discord.selvmc.com'
				},
				{
					icon: 'window',
					label: 'Website',
					href: 'https://selvmc.com'
				},
			],
			sidebar: [{
					label: 'Overview',
					items: [{
							label: 'Introduction',
							slug: 'overview/introduction'
						},
						{
							label: 'Getting started',
							slug: 'overview/getting-started'
						},
						{
							label: 'Technical overview',
							slug: 'overview/technical'
						},
						{
							label: 'Help and ressources',
							slug: 'overview/resources'
						},
					],
				},
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{
							label: 'Setting up',
							slug: 'guides/setup'
						},
						{
							label: 'Development & Testing',
							slug: 'guides/localdev'
						},
						{
							label: 'Building',
							slug: 'guides/build'
						},
					],
				},
				{
					label: 'Reference',
					items: [{
						autogenerate: {
							directory: 'reference'
						}
					}],
				},
			],
		}),
	],
});