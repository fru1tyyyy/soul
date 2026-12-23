<script>
	import '../app.css';
	import Nav from '#lib/components/Nav.svelte';
	import FigureRain from '#lib/components/FigureRain.svelte';

	let { children } = $props();
</script>

<FigureRain />
<Nav />
{@render children()}
