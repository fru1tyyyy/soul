<script>
	import '../app.css';
	import { page } from '$app/state';
	import { beforeNavigate, goto } from '$app/navigation';
	import { nav } from '#lib/nav.svelte.js';
	import Nav from '#lib/components/Nav.svelte';
	import FigureRain from '#lib/components/FigureRain.svelte';

	let { children } = $props();

	const exitMs = () => (matchMedia("(max-width: 900px)").matches ? 500 : 1150);
	let leaving = false;

	beforeNavigate((n) => {
		if (leaving || n.type !== 'link' || n.willUnload || !n.to) return;
		if (n.to.url.pathname === location.pathname) return;

		const view = document.querySelector('.view');
		if (!view || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		n.cancel();
		leaving = true;
		view.classList.add('leaving'); 

		const to = n.to.url;
		setTimeout(async () => {
			nav.moved = true;
			document.documentElement.style.setProperty('--rain-base', '0.1s');
			await goto(to); 
			leaving = false;
		}, exitMs());
	});
</script>

<FigureRain />
<Nav />
{#key page.url.pathname}
	<div class="view">
		{@render children()}
	</div>
{/key}
