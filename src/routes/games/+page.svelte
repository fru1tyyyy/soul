<script>
	import { art } from '#lib/art.js';
	import PageIntro from '#lib/components/PageIntro.svelte';

	const categories = [
		{ key: 'souls', label: 'Souls' },
		{ key: 'zombie', label: 'Zombie' }
	];

	const games = [
		{ key: 'elden', name: 'Elden Ring', studio: 'FromSoftware', tags: ['Open world', 'Soulslike'], cat: 'souls' },
		{ key: 'sekiro', name: 'Sekiro: Shadows Die Twice', studio: 'FromSoftware', tags: ['Samurai', 'Posture combat'], cat: 'souls' },
		{ key: 'ds3', name: 'Dark Souls III', studio: 'FromSoftware', tags: ['Dark fantasy', 'Soulslike'], cat: 'souls' },
		{ key: 'pbz', name: 'Phantom Blade Zero', studio: 'S-GAME', tags: ['Kung fu action', 'Wuxia'], cat: 'souls' },
		{ key: 'wukong', name: 'Black Myth: Wukong', studio: 'Game Science', tags: ['Action RPG', 'Chinese myth'], cat: 'souls' },
		{ key: 'khazan', name: 'The First Berserker: Khazan', studio: 'Neople', tags: ['Soulslike', 'Hardcore action'], cat: 'souls' },
		{ key: 'lies', name: 'Lies of P', studio: 'Round8 Studio', tags: ['Soulslike', 'Gothic'], cat: 'souls' },
		{ key: 'hk', name: 'Hollow Knight', studio: 'Team Cherry', tags: ['Metroidvania', '2D'], cat: 'souls' },
		{ key: 'silksong', name: 'Hollow Knight: Silksong', studio: 'Team Cherry', tags: ['Metroidvania', '2D'], cat: 'souls' },

		{ key: 're2', name: 'Resident Evil 2', studio: 'Capcom', tags: ['Survival horror', 'Remake'], cat: 'zombie' },
		{ key: 're3', name: 'Resident Evil 3', studio: 'Capcom', tags: ['Survival horror', 'Remake'], cat: 'zombie' },
		{ key: 're4', name: 'Resident Evil 4', studio: 'Capcom', tags: ['Action horror', 'Remake'], cat: 'zombie' },
		{ key: 're7', name: 'Resident Evil 7', studio: 'Capcom', tags: ['First person', 'Horror'], cat: 'zombie' },
		{ key: 're8', name: 'Resident Evil Village', studio: 'Capcom', tags: ['First person', 'Horror'], cat: 'zombie' },
		{ key: 're9', name: 'Resident Evil 9', studio: 'Capcom', tags: ['Survival horror'], cat: 'zombie' },
		{ key: 'tlou1', name: 'The Last of Us Part I', studio: 'Naughty Dog', tags: ['Post-apocalypse', 'Story'], cat: 'zombie' },
		{ key: 'tlou2', name: 'The Last of Us Part II', studio: 'Naughty Dog', tags: ['Post-apocalypse', 'Story'], cat: 'zombie' }
	];
	const steam = 'https://steamcommunity.com/id/fru1tyyyy/';

	let filter = $state('souls');
	let base = $state(1.35);

	const shown = $derived(games.filter((g) => g.cat === filter));
	const label = $derived(categories.find((c) => c.key === filter)?.label);
</script>

<svelte:head>
	<title>Yu Been</title>
</svelte:head>

<PageIntro title="Games" />

<main class="page">
	<div class="head">
		<div>
			<h1 class="ember">Games</h1>
			<div class="pick">
				<label for="cat">Category</label>
				<div class="sel">
					<select id="cat" bind:value={filter} onchange={() => (base = 0.05)}>
						{#each categories as c (c.key)}<option value={c.key}>{c.label}</option>{/each}
					</select>
				</div>
				<span class="soft count">{shown.length} {shown.length === 1 ? 'game' : 'games'}</span>
			</div>
		</div>
		<a class="btn" href={steam}>Add me on Steam</a>
	</div>

	{#key filter}
		{#if shown.length === 0}
			<p class="card empty rain" style="--i:0; --base:{base}s">No {label} games yet.</p>
		{:else}
			<div class="lib">
				{#each shown as g, n (g.key)}
					<article class="card gm rain" style="--i:{shown.length - 1 - n}; --base:{base}s">
						<svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Original cover art for {g.name}">
							{@html art[g.key]}
						</svg>
						<div class="in">
							<div class="t"><h3>{g.name}</h3><span>{g.studio}</span></div>
							<div class="chips">
								{#each g.tags as t (t)}<span class="chip">{t}</span>{/each}
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	{/key}
</main>

<style>
	.ember {
		background-image: linear-gradient(90deg, #fff, #ffd28a 45%, var(--ember));
	}

	.pick {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px 12px;
		margin-top: 8px;
	}

	.pick label {
		color: var(--soft);
		font-size: 15px;
	}

	.sel {
		position: relative;
	}

	.sel::after {
		content: '';
		position: absolute;
		right: 14px;
		top: 50%;
		width: 8px;
		height: 8px;
		pointer-events: none;
		border-right: 2px solid var(--ink);
		border-bottom: 2px solid var(--ink);
		transform: translateY(-70%) rotate(45deg);
	}

	select {
		appearance: none;
		color-scheme: dark;
		min-width: 190px;
		padding: 11px 40px 11px 16px;
		border-radius: 12px;
		background: var(--card);
		color: var(--ink);
		border: 1px solid var(--line);
		cursor: pointer;
		font: 700 16px Rubik, system-ui, sans-serif;
	}

	select:hover,
	select:focus-visible {
		border-color: var(--ember);
		outline: none;
	}

	.count {
		font-size: 14px;
	}

	.lib {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 18px;
	}

	.gm {
		overflow: hidden;
		display: flex;
		flex-direction: column;
		transition: transform 0.15s, border-color 0.15s;
	}

	.gm:hover {
		transform: translateY(-4px);
		border-color: var(--ember);
	}

	svg {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		border-bottom: 1px solid var(--line);
	}

	.in {
		padding: 14px 16px 16px;
		display: grid;
		gap: 6px;
	}

	.t {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 10px;
	}

	.t span {
		font-size: 14px;
		color: var(--soft);
		white-space: nowrap;
	}

	.chip {
		font-size: 13px;
		padding: 4px 10px;
	}

	.empty {
		padding: 28px;
		color: var(--soft);
		text-align: center;
	}

	.rain {
		animation: rain 0.75s cubic-bezier(0.3, 0, 0.3, 1) both;
		animation-delay: calc(var(--base) + var(--i) * 0.12s);
	}

	@keyframes rain {
		0% {
			opacity: 0;
			transform: translateY(-100vh);
		}
		55% {
			opacity: 1;
			transform: translateY(14px);
		}
		75% {
			transform: translateY(-6px);
		}
		100% {
			transform: none;
		}
	}

	@media (max-width: 900px) {
		.lib {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.lib {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.rain {
			animation: none;
		}

		.gm {
			transition: none;
		}

		.gm:hover {
			transform: none;
		}
	}
</style>
