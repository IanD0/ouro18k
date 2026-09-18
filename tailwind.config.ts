import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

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
				// Custom colors for Gold Store
				gold: {
					"50": "#fefce8",
					"100": "#fef9c3",
					"200": "#fef08a",
					"300": "#fde047",
					"400": "#facc15",
					"500": "#D4AF37", // Primary gold
					"600": "#ca8a04",
					"700": "#a16207",
					"800": "#854d0e",
					"900": "#713f12",
					"950": "#422006",
				},
				dark: {
					"900": "#121212", // Almost black
					"800": "#1e1e1e",
					"700": "#2d2d2d",
					"600": "#3d3d3d",
				},
				brandGold: 'rgb(213 161 1)',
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
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in-right': {
					'0%': { opacity: '0', transform: 'translateX(-20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'fade-in-left': {
					'0%': { opacity: '0', transform: 'translateX(20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'pulse-slow': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.8' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.7s ease-out forwards',
				'fade-in-right': 'fade-in-right 0.7s ease-out forwards',
				'fade-in-left': 'fade-in-left 0.7s ease-out forwards',
				'pulse-slow': 'pulse-slow 3s infinite',
				'float': 'float 6s ease-in-out infinite'
			},
			backgroundImage: {
				'hero-gradient': 'linear-gradient(135deg, #000000 0%, #1A1A1A 100%)',
				'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)',
				'gold-radial': 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0) 70%)',
			},
			fontFamily: {
				'sans': ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
				'display': ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
				'brockmann': ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
				'playfair': ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
			},
			fontSize: {
				// Hero title ~ match large hero image height responsively
				hero: "clamp(32px, 7.5vw, 96px)",
				// Optional subtitle under hero
				"hero-sub": "clamp(16px, 2.4vw, 24px)",
				// Optional brand size if you want to reuse elsewhere
				brand: "clamp(18px, 2.4vw, 32px)", // reduced from 24/3.6vw/48
				// Extra-small option for the logo/title if needed
				logo: "clamp(14px, 1.8vw, 24px)",
			},
			boxShadow: {
				'elegant': '0 4px 20px rgba(0, 0, 0, 0.08)',
				'elegant-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		plugin(({ addUtilities }) => {
			addUtilities({
				// Stick the hero text until the end of the hero section
				".hero-sticky": {
					position: "sticky",
					top: "var(--hero-sticky-top, 80px)", // override with inline style if needed
					selfAlign: "flex-start",
					zIndex: "10",
				},
				// Make the hero take the full viewport height safely
				".hero-screen": {
					minHeight: "100svh",
				},
				// Easy overlay helper for text over a slider
				".hero-overlay": {
					position: "absolute",
					inset: "0",
					display: "flex",
					alignItems: "center",
				},
			});
		}),
	],
} satisfies Config;
