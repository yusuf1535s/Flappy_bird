// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
	devToolbar: { enabled: false },
	adapter: cloudflare(),
	vite: {
		optimizeDeps: {
			exclude: ['@astrojs/cloudflare']
		},
		ssr: {
			optimizeDeps: {
				exclude: ['@astrojs/cloudflare']
			}
		}
	}
});