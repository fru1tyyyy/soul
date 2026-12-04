<script>
	import { asset } from '$app/paths';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import RobloxAvatar from '#lib/components/RobloxAvatar.svelte';

	const qna = [
		{ q: 'Favourite game of all time', a: 'Phantom Blade Zero', color: 'var(--ember)' },
		{ q: 'Favourite food', a: 'Salmon', color: 'var(--pink)' },
		{ q: 'Favourite Handheld', a: 'Steam Deck', color: 'var(--cyan)' }
	];

	const workPortfolio = 'https://fru1tyyyy.github.io/';

	const split = 'Push / Pull / Legs + Abs';
	const routine = [
		{ day: 'Mon', type: 'pull', label: 'Pull', focus: 'Back, biceps', abs: true },
		{ day: 'Tue', type: 'push', label: 'Push', focus: 'Chest, shoulders, triceps' },
		{ day: 'Wed', type: 'legs', label: 'Legs', focus: 'Quads, hamstrings, calves', abs: true },
		{ day: 'Thu', type: 'pull', label: 'Pull', focus: 'Back, biceps' },
		{ day: 'Fri', type: 'push', label: 'Push', focus: 'Chest, shoulders, triceps', abs: true },
		{ day: 'Sat', type: 'rest', label: 'Rest', focus: 'Recover' },
		{ day: 'Sun', type: 'rest', label: 'Rest', focus: 'Recover' }
	];
	const gymDays = routine.filter((d) => d.type !== 'rest').length;

	let today = $state(-1);
	$effect(() => {
		today = (new Date().getDay() + 6) % 7;
	});

	const hobbies = [
		['Gaming', '#ff6a2b'], ['Coding', '#4fd6ff'], ['Tech', '#b9b8ff'],
		['Music', '#6dff9a'], ['Workout', '#e8202c']
	];
</script>

<svelte:head>
	<title>Yu Been</title>
	<meta name="description" content="Yu Been's game profile: home and the games I play." />
</svelte:head>

<PageIntro title="Home" />

<main class="page">
	<div class="head">
		<h1>Home</h1>
	</div>

	<div class="sel">
		<!-- 1: slides in from the left -->
		<div class="card port slide">
			<div class="frame"><img src={asset('avatar.png')} alt="Yu Been's profile picture: a black cat with glowing blue eyes" /></div>
			<div class="plate">
				<div><h2>Yu Been</h2><div class="soft">Full-stack developer</div></div>
				<div class="px ready">Ready</div>
			</div>
			<RobloxAvatar username="FRU1TYYYYY" />
		</div>

		<div class="right">
			<div class="stats">
				<!-- question cards: rain down last, right to left -->
				{#each qna as s, i (s.q)}
					<div class="card stat rain" style="--c:{s.color}; --i:{qna.length + 2 - i}"><span>{s.q}</span><b>{s.a}</b></div>
				{/each}
			</div>

			<div class="two">
				<!-- 6: third to fall -->
				<div class="card pan hobbies rain" style="--i:2">
					<h2>Hobbies</h2>
					<div class="hob">
						{#each hobbies as [name, color] (name)}
							<span style="--c:{color}"><i></i>{name}</span>
						{/each}
					</div>
					<div class="kil"><img src={asset('killua.png')} alt="Chibi Killua resting his chin on his hand next to a skateboard" /></div>
				</div>
				<!-- 7: second to fall -->
				<div class="card pan rain" style="--i:1">
					<div class="gh">
						<h2>Gym routine</h2>
						<span class="soft small">{split} · {gymDays} days a week</span>
					</div>
					<ul class="week">
						{#each routine as d, i (d.day)}
							<li class={d.type} class:now={i === today} title={i === today ? 'Today' : undefined}>
								<span class="d">{d.day}</span>
								<b>{d.label}</b>
								<span class="f">{d.focus}{#if d.abs}<em class="abs">+ Abs</em>{/if}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<!-- 8: first to fall -->
			<a class="card work rain" style="--i:0" href={workPortfolio}>
				<div class="banner"><img src={asset('work-banner.webp')} alt="" /></div>
				<div class="foot">
					<span>Visit my work portfolio</span>
					<i aria-hidden="true">→</i>
				</div>
			</a>
		</div>
	</div>
</main>

<style>
	.sel {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 24px;
	}

	.port {
		padding: 18px;
		display: grid;
		gap: 14px;
		grid-template-rows: auto auto 1fr;
		background: linear-gradient(180deg, #151530, var(--card));
	}

	.frame {
		border: 4px solid var(--lav);
		border-radius: 14px;
		overflow: hidden;
		box-shadow: 0 0 0 4px #1d1d3a;
	}

	.frame img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1;
		object-fit: cover;
	}

	.plate {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
	}

	.plate h2 {
		font-size: 30px;
	}

	.ready {
		color: var(--lime);
	}

	.right {
		display: grid;
		gap: 18px;
		grid-template-rows: auto auto 1fr;
	}

	.stats {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: minmax(0, 1fr);
		gap: 12px;
	}

	.stat {
		padding: 16px;
		display: grid;
		gap: 8px;
		align-content: start;
	}

	.stat span {
		font-size: 14px;
		color: var(--soft);
	}

	.stat b {
		font-size: clamp(20px, 2.2vw, 26px);
		font-weight: 900;
		line-height: 1.15;
		color: var(--c);
	}

	.two {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18px;
	}

	.pan {
		padding: 20px;
		display: grid;
		gap: 12px;
		align-content: start;
	}

	.hob {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
	}

	.hob span {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 9px 12px;
		border-radius: 12px;
		background: var(--card2);
		border: 1px solid var(--line);
		font-weight: 700;
		font-size: 15px;
	}

	.hob i {
		flex: none;
		width: 10px;
		height: 10px;
		border-radius: 3px;
		background: var(--c);
	}

	.hobbies {
		grid-template-rows: auto auto 1fr;
	}

	.kil {
		position: relative;
		min-height: 170px;
	}

	.kil img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		object-position: center bottom;
	}

	.small {
		font-size: 14px;
	}

	.gh {
		display: grid;
		gap: 4px;
	}

	.week {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 4px;
	}

	.week li {
		--c: var(--line);
		display: grid;
		grid-template-columns: 2.6em 3.6em minmax(0, 1fr);
		align-items: center;
		gap: 8px;
		padding: 5px 8px;
		border-radius: 10px;
		border: 1px solid transparent;
		font-size: 14px;
	}

	.week .push {
		--c: var(--pink);
	}

	.week .pull {
		--c: var(--red);
	}

	.week .legs {
		--c: var(--lime);
	}

	.week .rest {
		--c: #3a3a52;
	}

	.week .d {
		font-family: 'Share Tech Mono', monospace;
		font-size: 15px;
		color: var(--soft);
	}

	.week b {
		text-align: center;
		padding: 2px 0;
		border-radius: 6px;
		font-size: 13px;
		font-weight: 800;
		background: var(--c);
		color: #0b0b10;
	}

	.week .rest b {
		color: var(--soft);
	}

	.week .f {
		color: var(--soft);
		line-height: 1.3;
	}

	.week .abs {
		display: inline-block;
		margin-left: 6px;
		padding: 0 6px;
		border-radius: 6px;
		font-style: normal;
		font-size: 12px;
		font-weight: 800;
		color: var(--gold);
		border: 1px solid var(--gold);
		white-space: nowrap;
	}

	/* today's row lights up */
	.week li.now {
		background: var(--card2);
		border-color: var(--c);
		box-shadow: 0 0 14px -4px var(--c);
	}

	.week li.now .d,
	.week li.now .f {
		color: var(--ink);
	}

	.work {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		text-decoration: none;
		background: linear-gradient(90deg, #2a1024, var(--card) 70%);
		transition: border-color 0.15s;
	}

	.work:hover {
		border-color: var(--pink);
	}

	.banner {
		position: relative;
		flex: 1;
		min-height: 180px;
		overflow: hidden;
		border-bottom: 1px solid var(--line);
	}

	.banner img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 35%;
		transition: transform 0.4s ease;
	}

	.work:hover .banner img {
		transform: scale(1.04);
	}

	.foot {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px 20px;
	}

	.work span {
		flex: 1;
		display: grid;
		font-weight: 800;
		font-size: 20px;
		line-height: 1.2;
	}

	.work i {
		flex: none;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line);
		font-style: normal;
		font-size: 20px;
		transition: transform 0.15s;
	}

	.work:hover i {
		transform: translateX(4px);
		border-color: var(--pink);
	}

	.slide {
		animation: slide-in 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 1.15s both;
	}

	.rain {
		animation: rain 0.75s cubic-bezier(0.3, 0, 0.3, 1) both;
		animation-delay: calc(1.35s + var(--i) * 0.12s);
	}

	@keyframes slide-in {
		from {
			opacity: 0;
			transform: translateX(-120px);
		}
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

	@media (prefers-reduced-motion: reduce) {
		.slide,
		.rain {
			animation: none;
		}
	}

	@media (max-width: 900px) {
		.sel {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 600px) {
		.stats {
			grid-auto-flow: row;
			grid-template-columns: minmax(0, 1fr);
		}

		.two {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>