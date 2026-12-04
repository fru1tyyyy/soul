<!--
	Full-screen title that shows when a page opens, then slides up out of the way
	(like the page transitions on the work portfolio).
	Usage: <PageIntro title="About me" />
-->
<script>
	let { title } = $props();
</script>

<div class="intro" aria-hidden="true">
	<span>{title}</span>
</div>

<style>
	.intro {
		position: fixed;
		inset: 0;
		z-index: 50;
		display: grid;
		place-items: center;
		background: radial-gradient(circle at 50% 45%, #9b0d18 0%, #5c0610 45%, #1c0205 100%);
		pointer-events: none;
		animation: intro-out 0.55s cubic-bezier(0.7, 0, 0.3, 1) 1s forwards;
	}
	span {
		font: 700 clamp(48px, 9vw, 110px) / 1 Georgia, 'Times New Roman', serif;
		color: #fff;
		animation: intro-in 0.5s ease-out both;
	}
	@keyframes intro-in {
		from { opacity: 0; transform: translateY(24px) scale(0.96); }
	}
	@keyframes intro-out {
		to { transform: translateY(-100%); }
	}
	@media (prefers-reduced-motion: reduce) {
		.intro { display: none; }
	}
</style>
