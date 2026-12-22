import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/opensteuer/opensteuer-mcp';
const launched = false; // keep in step with LAUNCHED in src/i18n.ts
const item = (de, en, slug) => ({ label: de, translations: { en }, slug });

export default defineConfig({
	site: 'https://opensteuer.github.io',
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: 'OpenSteuer',
			description:
				'Deine Steuererklärung, von Anfang bis Ende: eine exakte Steuer-Engine und die amtlichen Regeln für den KI-Assistenten, den du schon nutzt. Lokal, quelloffen, und du schickst selbst ab.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Deutsch', lang: 'de' },
				en: { label: 'English', lang: 'en' },
			},
			favicon: '/favicon.svg',
			social: launched ? [{ icon: 'github', label: 'OpenSteuer auf GitHub', href: repo }] : [],
			editLink: { baseUrl: 'https://github.com/opensteuer/opensteuer.github.io/edit/main/' },
			lastUpdated: true,
			customCss: ['./src/styles/custom.css'],
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				defaultProps: { overridesByLang: { 'bash,sh,shell,powershell,ps': { frame: 'none' } } },
				styleOverrides: {
					borderRadius: '0.6rem',
					borderColor: 'var(--sl-color-gray-5)',
					codeFontSize: '0.8125rem',
					codePaddingBlock: '0.85rem',
					uiFontSize: '0.8125rem',
					frames: {
						shadowColor: 'transparent',
						frameBoxShadowCssValue: 'none',
						editorActiveTabIndicatorTopColor: 'transparent',
						editorActiveTabIndicatorBottomColor: 'var(--os-green)',
						inlineButtonBackgroundIdleOpacity: '0.08',
						inlineButtonBorderOpacity: '0.3',
					},
				},
			},
			components: {
				Footer: './src/components/Footer.astro',
				Hero: './src/components/Hero.astro',
				Banner: './src/components/LanguageHint.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeToggle.astro',
				LanguageSelect: './src/components/LanguageToggle.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
			head: [{ tag: 'meta', attrs: { name: 'theme-color', content: '#0f1115' } }],
			sidebar: [
				{
					label: 'Los geht’s',
					translations: { en: 'Start here' },
					items: [
						item('Einführung', 'Introduction', 'start/introduction'),
						item('Installieren', 'Install', 'start/install'),
						item('Assistent verbinden', 'Connect your assistant', 'start/connect'),
						item('Deine erste Erklärung', 'Your first return', 'start/first-return'),
					],
				},
				{
					label: 'Anleitungen',
					translations: { en: 'Guides' },
					items: [
						item('Was wäre, wenn?', 'What if?', 'guides/what-if'),
						item('Fristen und Einspruch', 'Deadlines and objections', 'guides/deadlines'),
						item('Folgejahr und Korrekturen', 'Next year and corrections', 'guides/next-year'),
					],
				},
				{
					label: 'So funktioniert es',
					translations: { en: 'How it works' },
					items: [
						item('Das Modell fragt, die Engine rechnet', 'The model asks, the engine computes', 'concepts/how-it-works'),
						item('Deine Falldatei', 'Your case file', 'concepts/case-file'),
						item('Amtliche Quellen', 'Official sources', 'concepts/sources'),
						item('Datenschutz und Sicherheit', 'Privacy and safety', 'concepts/privacy'),
					],
				},
				{
					label: 'Referenz',
					translations: { en: 'Reference' },
					items: [
						item('Tools', 'Tools', 'reference/tools'),
						item('Was die Engine abdeckt', 'What the engine covers', 'reference/coverage'),
						item('Kommandozeile', 'Command line', 'reference/cli'),
					],
				},
				item('FAQ', 'FAQ', 'faq'),
			],
		}),
	],
});
