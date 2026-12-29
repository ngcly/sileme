/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			fontFamily: {
				editorial: [
					'"Songti SC"',
					'"STSong"',
					'"Noto Serif SC"',
					'"Source Han Serif SC"',
					'Georgia',
					'serif',
				],
			},
			colors: {
				// Semantic theme tokens backed by CSS variables in src/index.css
				// Note: See .agents/notes/implemented/architecture/2026-12-29-unified-semantic-design-tokens.md
				surface: {
					DEFAULT: 'rgb(var(--surface-canvas) / <alpha-value>)',
					card: 'rgb(var(--surface-card) / <alpha-value>)',
					subtle: 'rgb(var(--surface-subtle) / <alpha-value>)',
					border: 'rgb(var(--surface-border) / <alpha-value>)',
				},
				brand: {
					DEFAULT: 'rgb(var(--brand-rgb) / <alpha-value>)',
					deep: 'rgb(var(--brand-deep-rgb) / <alpha-value>)',
					foreground: '#FFFFFF',
				},
				alert: {
					DEFAULT: 'rgb(var(--alert-rgb) / <alpha-value>)',
					deep: 'rgb(var(--alert-deep-rgb) / <alpha-value>)',
					foreground: '#FFFFFF',
				},
				accent: {
					DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
					deep: 'rgb(var(--accent-deep-rgb) / <alpha-value>)',
					foreground: '#FFFFFF',
				},
				immersive: {
					DEFAULT: 'rgb(var(--immersive-rgb) / <alpha-value>)',
					card: 'rgb(var(--immersive-card-rgb) / <alpha-value>)',
				},
				border: 'rgb(var(--surface-border) / <alpha-value>)',
				input: 'rgb(var(--surface-border) / <alpha-value>)',
				ring: 'rgb(var(--brand-rgb) / <alpha-value>)',
				background: 'rgb(var(--surface-canvas) / <alpha-value>)',
				foreground: 'rgb(var(--ink-primary) / <alpha-value>)',
				primary: {
					DEFAULT: 'rgb(var(--brand-rgb) / <alpha-value>)',
					foreground: '#FFFFFF',
				},
				destructive: {
					DEFAULT: 'rgb(var(--alert-rgb) / <alpha-value>)',
					foreground: '#FFFFFF',
				},
				card: {
					DEFAULT: 'rgb(var(--surface-card) / <alpha-value>)',
					foreground: 'rgb(var(--ink-primary) / <alpha-value>)',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
