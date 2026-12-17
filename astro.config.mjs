// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightLlmsTxt from 'starlight-llms-txt';
import { bilirecMarkdownTables } from './src/integrations/markdown-tables.mjs';

const UMAMI_WEBSITE_ID = 'd54cefd9-e899-4fc8-a73d-65d143827ef3';
const UMAMI_SCRIPT_SRC = 'https://analytics.bilirec.org/script.js';

const sidebar = [
	{
		label: '开始使用',
		translations: { 'zh-tw': '開始使用' },
		items: [
			{ slug: 'index' },
			{ slug: 'guides/usage-map' },
			{ slug: 'guides/ecosystem' },
			{ slug: 'guides/installation' },
			{ slug: 'guides/quick-start' },
			{ slug: 'guides/faq' },
			{ slug: 'guides/ai-docs' },
		],
	},
	{
		label: '场景指南',
		translations: { 'zh-tw': '場景指南' },
		items: [
			{ slug: 'guides/personal-archive' },
			{ slug: 'guides/recording-station' },
			{ slug: 'guides/auto-upload' },
		],
	},
	{
		label: '使用指南',
		translations: { 'zh-tw': '使用指南' },
		items: [
			{ slug: 'guides/web-ui' },
			{ slug: 'guides/recording' },
			{ slug: 'guides/performance-benchmark' },
			{ slug: 'guides/file-management' },
			{ slug: 'guides/danmaku-xml' },
			{ slug: 'guides/webhook-integration' },
			{ slug: 'guides/frp' },
			{ slug: 'guides/android' },
			{ slug: 'guides/android-mainland' },
			{ slug: 'guides/docker' },
		],
	},
	{
		label: '第三方工具',
		items: [{ slug: 'guides/third-party-tools' }],
	},
	{
		label: '配置与调优',
		translations: { 'zh-tw': '配置與調優' },
		items: [
			{ slug: 'configuration/overview' },
			{ slug: 'configuration/env-reference' },
			{ slug: 'configuration/examples' },
			{ slug: 'configuration/server-network' },
			{ slug: 'configuration/frp' },
			{ slug: 'configuration/recording' },
			{ slug: 'configuration/danmaku' },
			{ slug: 'configuration/subtitle' },
			{ slug: 'configuration/conversion' },
			{ slug: 'configuration/auth-security' },
			{ slug: 'configuration/notifications' },
			{ slug: 'configuration/metrics' },
			{ slug: 'configuration/local-logs' },
			{ slug: 'configuration/victorialogs' },
			{ slug: 'configuration/grafana-dashboards' },
			{ slug: 'configuration/io-tuning' },
			{ slug: 'configuration/pi5-defaults' },
			{ slug: 'configuration/high-bitrate-tuning' },
			{ slug: 'configuration/memory-estimation' },
			{ slug: 'configuration/ssd-tuning' },
			{ slug: 'configuration/hdd-nas-tuning' },
			{ slug: 'configuration/android-defaults' },
		],
	},
	{
		label: '开发者集成',
		translations: { 'zh-tw': '開發者集成' },
		items: [
			{ slug: 'api/overview' },
			{ slug: 'api/auth' },
			{ slug: 'api/version' },
			{ slug: 'api/bilibili-auth' },
			{ slug: 'api/record' },
			{ slug: 'api/room' },
			{ slug: 'api/files' },
			{ slug: 'api/preview' },
			{ slug: 'api/convert' },
			{ slug: 'api/notify' },
			{ slug: 'development/android-library' },
		],
	},
	{
		label: '开发参考',
		translations: { 'zh-tw': '開發參考' },
		collapsed: true,
		items: [
			{ slug: 'development/architecture' },
			{ slug: 'development/web' },
			{ slug: 'development/mobile' },
			{ slug: 'development/debugging' },
			{ slug: 'development/build-from-source' },
		],
	},
];

// https://astro.build/config
export default defineConfig({
	site: 'https://www.bilirec.org',
	vite: {
		plugins: [tailwindcss()],
	},
	markdown: {
		// Top-level gfm/smartypants are required for @astrojs/mdx (Starlight .mdx files).
		// processor.unified() alone does not pass gfm into the MDX pipeline.
		gfm: true,
		smartypants: true,
		processor: unified({
			gfm: true,
			smartypants: true,
		}),
	},
	redirects: {
		'/zh-cn/guides/getting-started': '/zh-cn/guides/usage-map',
		'/zh-tw/guides/getting-started': '/zh-tw/guides/usage-map',
		'/zh-cn/guides/android-library': '/zh-cn/development/android-library',
		'/zh-tw/guides/android-library': '/zh-tw/development/android-library',
		'/zh-cn/guides/android-huawei': '/zh-cn/guides/android-mainland',
		'/zh-tw/guides/android-huawei': '/zh-tw/guides/android-mainland',
		'/zh-cn/guides/mcp': '/zh-cn/guides/ai-docs',
		'/zh-tw/guides/mcp': '/zh-tw/guides/ai-docs',
		'/zh-cn/guides/llms-txt': '/zh-cn/guides/ai-docs',
		'/zh-tw/guides/llms-txt': '/zh-tw/guides/ai-docs',
	},
	integrations: [
		starlight({
			title: 'Bilirec',
			description: '面向低配设备与手机、录制与回放一体化的 B 站直播录制后端',
			head: [
				{
					tag: 'script',
					attrs: {
						src: UMAMI_SCRIPT_SRC,
						'data-website-id': UMAMI_WEBSITE_ID,
						'data-tag': 'docs',
						'data-performance': true,
						'data-domains': 'www.bilirec.org,bilirec.org',
						defer: true,
					},
				},
			],
			defaultLocale: 'zh-cn',
			locales: {
				'zh-cn': {
					label: '简体中文',
					lang: 'zh-CN',
				},
				'zh-tw': {
					label: '繁體中文',
					lang: 'zh-TW',
				},
			},
			logo: {
				src: './src/assets/logo.svg',
			},
			favicon: '/favicon.svg',
			customCss: ['./src/styles/tailwind.css', './src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/bilirec/bilirec',
				},
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discord.gg/TahN28VDwc',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/bilirec/bilirec-docs/edit/main/',
			},
			sidebar,
			routeMiddleware: './src/starlightRouteData.ts',
			components: {
				PageFrame: './src/overrides/PageFrame.astro',
			},
			plugins: [
				starlightLlmsTxt({
					projectName: 'Bilirec',
					description:
						'Bilirec 是面向低配设备与手机、录制与回放一体化的 B 站直播录制后端。本文件只包含简体中文（zh-cn）文档；繁体页面由同一份简体源转换，请勿重复索引。',
					details:
						'优先阅读 /llms-full.txt 获取完整正文。文档 MCP：https://llm.bilirec.org/mcp。静态导出见 /llms.txt、/llms-small.txt、/llms-full.txt。用法见 zh-cn/guides/ai-docs。',
					optionalLinks: [
						{
							label: 'GitHub',
							url: 'https://github.com/bilirec/bilirec',
							description: 'Bilirec 后端源码',
						},
						{
							label: 'Discord',
							url: 'https://discord.gg/TahN28VDwc',
							description: 'B站录播工具社区（交流与反馈）',
						},
					],
					promote: [
						'zh-cn/index*',
						'zh-cn/guides/usage-map*',
						'zh-cn/guides/installation*',
						'zh-cn/guides/quick-start*',
						'zh-cn/guides/faq*',
						'zh-cn/guides/danmaku-xml*',
						'zh-cn/guides/ai-docs*',
					],
					customSelectors: {
						all: ['.community-links'],
					},
				}),
			],
		}),
		bilirecMarkdownTables(),
	],
});
