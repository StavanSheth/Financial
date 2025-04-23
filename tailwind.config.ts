
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		screens: {
			'xs': '480px',
			'sm': '640px',
			'md': '768px',
			'lg': '1024px',
			'xl': '1280px',
			'2xl': '1536px',
		},
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Enhanced financial theme colors
				fire: {
					50: '#e6f7ff',
					100: '#b3e0ff',
					200: '#80c9ff',
					300: '#4db2ff',
					400: '#1a9bff',
					500: '#0084e6',
					600: '#006db3',
					700: '#005580',
					800: '#003e4d',
					900: '#00271a',
				},
				success: {
					50: '#e6fff2',
					100: '#b3ffdb',
					200: '#80ffc5',
					300: '#4dffae',
					400: '#1aff97',
					500: '#00e67d',
					600: '#00b362',
					700: '#008048',
					800: '#004d2e',
					900: '#001a14',
				},
				warning: {
					50: '#fff9e6',
					100: '#ffecb3',
					200: '#ffe080',
					300: '#ffd34d',
					400: '#ffc61a',
					500: '#e6ac00',
					600: '#b38600',
					700: '#806100',
					800: '#4d3b00',
					900: '#1a1400',
				},
				// New vibrant colors
				electric: {
					50: '#f0fbff',
					100: '#d6f4ff',
					200: '#ade9ff',
					300: '#76d8ff',
					400: '#33c3ff',
					500: '#06a8f4',
					600: '#0086d6',
					700: '#006cad',
					800: '#00588d',
					900: '#004975',
				},
				sunset: {
					50: '#fff8f0',
					100: '#ffe8d6',
					200: '#ffd3ad',
					300: '#ffb876',
					400: '#ff9233',
					500: '#fd7006',
					600: '#e55002',
					700: '#bd3d05',
					800: '#9c310c',
					900: '#802b0e',
				},
				mint: {
					50: '#f0fff4',
					100: '#dcffe7',
					200: '#b2ffd2',
					300: '#7dffb8',
					400: '#43f59a',
					500: '#18db7c',
					600: '#0cb865',
					700: '#0d9251',
					800: '#107545',
					900: '#10613b',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'fade-in': {
					from: { opacity: '0' },
					to: { opacity: '1' }
				},
				'fade-out': {
					from: { opacity: '1' },
					to: { opacity: '0' }
				},
				'slide-in': {
					from: { transform: 'translateX(-100%)' },
					to: { transform: 'translateX(0)' }
				},
				'shimmer': {
					from: { backgroundPosition: '0 0' },
					to: { backgroundPosition: '-200% 0' }
				},
				'pulse-glow': {
					'0%, 100%': { 
						boxShadow: '0 0 5px 0 rgba(6, 168, 244, 0.3)' 
					},
					'50%': { 
						boxShadow: '0 0 20px 5px rgba(6, 168, 244, 0.5)' 
					}
				},
				'float': {
					'0%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' },
					'100%': { transform: 'translateY(0px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.3s ease-out',
				'fade-out': 'fade-out 0.3s ease-out',
				'slide-in': 'slide-in 0.3s ease-out',
				'shimmer': 'shimmer 2s infinite linear',
				'glow': 'pulse-glow 3s ease-in-out infinite',
				'float': 'float 4s ease-in-out infinite'
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'shimmer': 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%)',
				'gradient-card': 'linear-gradient(145deg, var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;

