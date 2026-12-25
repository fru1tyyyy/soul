<script>
	import { asset } from '$app/paths';
	import { art } from '#lib/art.js';
	import PageIntro from '#lib/components/PageIntro.svelte';

	const categories = [
		{ key: 'souls', label: 'Combat' },
		{ key: 'hero', label: 'Superhero' },
		{ key: 'zombie', label: 'Zombie'}
	];

	const games = [
		{ key: 'sekiro', name: 'Sekiro: Shadows Die Twice', studio: 'FromSoftware', tags: ['Samurai', 'Posture combat'], cat: 'souls', img: 'games/sekiro.jpg' },
		{ key: 'pbz', name: 'Phantom Blade Zero', studio: 'S-GAME', tags: ['Kung fu action', 'Wuxia'], cat: 'souls', img: 'games/pbz.jpg' },
		{ key: 'wukong', name: 'Black Myth: Wukong', studio: 'Game Science', tags: ['Action RPG', 'Chinese myth'], cat: 'souls', img: 'games/wukong.jpg' },
		{ key: 'elden', name: 'Elden Ring', studio: 'FromSoftware', tags: ['Open world', 'Soulslike'], cat: 'souls', img: 'games/eldenring.avif' },
		{ key: 'khazan', name: 'The First Berserker: Khazan', studio: 'Neople', tags: ['Soulslike', 'Hardcore action'], cat: 'souls', img: 'games/khazan.jpg' },
		{ key: 'mhw', name: 'Monster Hunter: Wild', studio: 'Capcom', tags: ['Action RPG', 'Hunting'], cat: 'souls', img: '/games/mhw.jpg' },
		{ key: 'lies', name: 'Lies of P', studio: 'Round8 Studio', tags: ['Soulslike', 'Gothic'], cat: 'souls', img: 'games/liesp.jpg' },
		{ key: 'ds3', name: 'Dark Souls III', studio: 'FromSoftware', tags: ['Dark fantasy', 'Soulslike'], cat: 'souls', img: 'games/ds3.jpg' },
		{ key: 'oni', name: 'Onimusha Way of the Sword', studio: 'Capcom', tags: ['Samurai', 'Swordplay'], cat: 'souls', img: 'games/onimusha.jpeg' },

		{ key: 'spidey1', name: "Marvel's Spider-Man", studio: 'Insomniac Games', tags: ['Open world', 'Superhero'], cat: 'hero', img: 'games/spiderman1.jpg' },
        { key: 'spidey2', name: "Marvel's Spider-Man: Miles Morales", studio: 'Insomniac Games', tags: ['Open world', 'Superhero'], cat: 'hero', img: 'games/miles.jpg' },
        { key: 'spidey3', name: "Marvel's Spider-Man 2", studio: 'Insomniac Games', tags: ['Open world', 'Superhero'], cat: 'hero', img: 'games/spiderman2.jpg' },
        { key: 'batman1', name: "Batman: Arkham Asylum", studio: 'Rocksteady', tags: ['Action', 'Stealth'], cat: 'hero', img: 'games/batman1.jpg' },
        { key: 'batman2', name: "Batman: Arkham City", studio: 'Rocksteady', tags: ['Action', 'Open world'], cat: 'hero', img: 'games/batman2.webp' },
        { key: 'batman3', name: "Batman: Arkham Origins", studio: 'WB Games Montréal', tags: ['Action', 'Open world'], cat: 'hero', img: 'games/batman3.jpg' },
        { key: 'batman4', name: "Batman: Arkham Knight", studio: 'Rocksteady', tags: ['Action', 'Batmobile'], cat: 'hero', img: 'games/batman4.jpg' },
        { key: 'jedi1', name: 'Star Wars Jedi: Fallen Order', studio: 'Respawn', tags: ['Action adventure', 'Lightsaber'], cat: 'hero', img: 'games/jedi1.jpg' },
        { key: 'jedi2', name: 'Star Wars Jedi: Survivor', studio: 'Respawn', tags: ['Action adventure', 'Lightsaber'], cat: 'hero', img: 'games/jedi2.jpg' },

		{ key: 're2', name: 'Resident Evil 2', studio: 'Capcom', tags: ['Survival horror', 'Zombies'], cat: 'zombie', img: 'games/re2.jpg' },
        { key: 're3', name: 'Resident Evil 3', studio: 'Capcom', tags: ['Survival horror', 'Nemesis'], cat: 'zombie', img: 'games/re3.jpg' },
        { key: 're4', name: 'Resident Evil 4', studio: 'Capcom', tags: ['Action horror', 'Remake'], cat: 'zombie', img: 'games/re4.jpg' },
        { key: 're7', name: 'Resident Evil 7', studio: 'Capcom', tags: ['Survival horror', 'First person'], cat: 'zombie', img: 'games/re7.jpg' },
        { key: 're8', name: 'Resident Evil Village', studio: 'Capcom', tags: ['Survival horror', 'Gothic'], cat: 'zombie', img: 'games/re8.jpg' },
        { key: 're9', name: 'Resident Evil 9', studio: 'Capcom', tags: ['Survival horror', 'Zombies'], cat: 'zombie', img: 'games/re9.jpg' },
	];
	const steam = 'https://steamcommunity.com/id/fru1tyyyy/';

	let filter = $state('souls');
	let base = $state('var(--rain-base, 1.35s)');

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
					<select id="cat" bind:value={filter} onchange={() => (base = '0.05s')}>
						{#each categories as c (c.key)}<option value={c.key}>{c.label}</option>{/each}
					</select>
				</div>
				<span class="soft count">{shown.length} {shown.length === 1 ? 'game' : 'games'}</span>
			</div>
		</div>
		<a class="btn" href={steam} target="_blank" rel="noopener noreferrer">Add me on Steam</a>
	</div>

	{#key filter}
		{#if shown.length === 0}
			<p class="card empty rain" style="--i:0; --base:{base}">No {label} games yet.</p>
		{:else}
			<div class="lib">
				{#each shown as g, n (g.key)}
					<article class="card gm rain" style="--i:{shown.length - 1 - n}; --base:{base}">
						{#if g.img}
							<img src={asset(g.img)} alt="{g.name} cover" loading="lazy" />
						{:else}
							<svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Original cover art for {g.name}">
								{@html art[g.key]}
							</svg>
						{/if}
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

	img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-bottom: 1px solid var(--line);
	}

	.in {
		padding: 14px 16px 16px;
		display: grid;
		gap: 6px;
	}

	.t {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 2px 10px;
	}

	.t h3 {
		min-width: 0;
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
