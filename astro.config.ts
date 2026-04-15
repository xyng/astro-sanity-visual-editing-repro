// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({
	integrations: [
		react(),
		sanity({
			projectId: "projectid",
			dataset: "production",
			useCdn: false,
			apiVersion: "2026-04-15",
			stega: {
				studioUrl: "http://localhost:3000",
			},
		})
	]
});
