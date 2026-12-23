import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// Builds plain HTML/CSS/JS into ./build, ready for GitHub Pages
			adapter: adapter({ fallback: '404.html' }),
			paths: {
				// Leave empty for a user site (username.github.io).
				// For a project site (username.github.io/repo-name) build with BASE_PATH=/repo-name
				base: process.env.BASE_PATH ?? ''
			}
		})
	]
});
