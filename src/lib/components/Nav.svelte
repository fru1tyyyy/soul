<script>
	import { page } from '$app/state';
	import { resolve, asset } from '$app/paths';

	const links = [
		{ n: 1, href: '/', label: 'Home' },
		{ n: 2, href: '/games', label: 'Games' }
	];

	const current = $derived(page.route.id);
</script>

<header class="nav">
	<a class="logo" href={resolve('/')}><img src={asset('avatar.png')} alt="" />Yu Been</a>
	<nav aria-label="Pages">
		{#each links as l (l.href)}
			<a href={resolve(l.href)} class:on={current === l.href} aria-current={current === l.href ? 'page' : undefined}>
				<b>{l.n}</b>{l.label}
			</a>
		{/each}
	</nav>
</header>

<style>
	.nav {
		position: sticky; 
		top: 0; 
		z-index: 5; 
		display: flex; 
		align-items: center; 
		gap: 12px; 
		flex-wrap: wrap;
		padding: 12px max(4vw, 16px); 
		background: rgba(28, 2, 5, 0.85); 
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--line);
	}

	.logo { 
		display: flex; 
		align-items: center; 
		gap: 10px; 
		font-weight: 800; 
		font-size: 18px; 
		text-decoration: none; 
	}

	.logo img { 
		width: 36px; 
		height: 36px; 
		border-radius: 9px; 
		border: 2px solid var(--lav); 
		object-fit: cover; 
	}

	nav { 
		display: flex; 
		gap: 6px;
		margin-left: auto; 
		overflow-x: auto; 
	}

	nav a {
		flex: none; 
		display: flex; 
		align-items: center; 
		gap: 8px; 
		padding: 9px 14px; 
		border-radius: 12px;
		font-weight: 700; 
		text-decoration: none; 
		color: var(--soft); 
		border: 1px solid transparent;
	}

	nav a b { 
		font-family: 'Press Start 2P', monospace; 
		font-size: 13px; 
		font-weight: 400; 
		color: var(--line); 
	}

	nav a:hover { 
		color: var(--ink); 
	}

	nav a.on { 
		color: var(--ink); 
		background: var(--card2); 
		border-color: var(--line); 
	}

	nav a.on b { 
		color: var(--pink); 
	}
	
	@media (max-width: 600px) {
		nav { width: 100%; margin-left: 0; }
	}
</style>
