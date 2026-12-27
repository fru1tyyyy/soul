<script>
	import { asset } from '$app/paths';
	import RobloxAvatar from '#lib/components/RobloxAvatar.svelte';
	import { reveal } from '#lib/reveal.js';

	const qna = [
		{ q: 'My Vibe', a: 'Chill', color: 'var(--ember)', pic: 'killua4.gif' },
		{ q: 'Favourite food', a: 'Salmon', color: 'var(--pink)', pic: 'salmon.gif' }, 
		{ q: 'Favourite Drink', a: 'Water', color: 'var(--cyan)', pic: 'water.gif' }
	];

	const workPortfolio = 'https://fru1tyyyy.github.io/';

	const socials = [
		{ name: 'GitHub', href: 'https://github.com/fru1tyyyy', color: '#ffffff', icon: 'logos/github.png' },
		{ name: 'Instagram', href: 'https://www.instagram.com/yubeen721/', color: '#ff5fa2', icon: 'logos/instagram.png' },
		{ name: 'Steam', href: 'https://steamcommunity.com/id/fru1tyyyy/', color: '#4fd6ff', icon: 'logos/steam.png' }
	];

	const routine = [
		{ day: 'Mon', type: 'pull', label: 'Pull', focus: 'Back, biceps', abs: true },
		{ day: 'Tue', type: 'push', label: 'Push', focus: 'Chest, shoulders, triceps' },
		{ day: 'Wed', type: 'legs', label: 'Legs', focus: 'Quads, hamstrings, calves', abs: true },
		{ day: 'Thu', type: 'pull', label: 'Pull', focus: 'Back, biceps' },
		{ day: 'Fri', type: 'push', label: 'Push', focus: 'Chest, shoulders, triceps', abs: true },
		{ day: 'Sat', type: 'rest', label: 'Rest', focus: 'Recover' },
		{ day: 'Sun', type: 'rest', label: 'Rest', focus: 'Recover' }
	];

	let today = $state(-1);
	$effect(() => {
		today = (new Date().getDay() + 6) % 7;
	});

	// name, colour, icon (in static/icons)
	const hobbies = [
		['Gaming', '#ff6a2b', 'icons/gaming.png'], ['Coding', '#4fd6ff', 'icons/coding.png'], ['Cubing', '#b9b8ff', 'icons/cubing.png'],
		['Music', '#6dff9a', 'icons/music.png'], ['Workout', '#e8202c', 'icons/workout.png'], ['Sleep', '#ffb9d6', 'icons/sleep.png']
	];
</script>

<svelte:head>
	<title>Yu Been</title>
	<meta name="description" content="head"/>
</svelte:head>


<main class="page">
	<div class="head">
		<h1>Home</h1>
		<div class="socials">
			{#each socials as s (s.name)}
				<a class="btn" href={s.href} target="_blank" rel="noopener noreferrer" style="--c:{s.color}"><img src={asset(s.icon)} alt="" />{s.name}</a>
			{/each}
		</div>
	</div>

	<div class="sel">
		<div class="card port slide" use:reveal>
			<div class="frame"><img src={asset('killuapfp.jpg')} alt="pfp" /></div>
			<div class="plate">
				<div><h2>Yu Been</h2><div class="soft">Full-stack developer</div></div>
				<div class="px ready">Ready</div>
			</div>
			<RobloxAvatar username="FRU1TYYYYY" />
		</div>

		<div class="right">
			<div class="stats">
				{#each qna as s, i (s.q)}
					<div class="card stat rain" use:reveal class:has-pic={s.pic} style="--c:{s.color}; --i:{qna.length + 2 - i}">
						<span>{s.q}</span><b>{s.a}</b>
						{#if s.pic}<img class="pic" src={asset(s.pic)} alt="" />{/if}
					</div>
				{/each}
			</div>

			<div class="two">
				<div class="card pan hobbies rain" use:reveal style="--i:2">
					<h2>Hobbies</h2>
					<div class="hob">
						{#each hobbies as [name, color, icon] (name)}
							<span style="--c:{color}"><img src={asset(icon)} alt="" />{name}</span>
						{/each}
					</div>
					<div class="kil"><img src={asset('killua1.gif')} alt="killua" /></div>
				</div>
				<div class="card pan rain" use:reveal style="--i:1">
					<div class="gh">
						<h2>Gym routine</h2>
						<img class="deku" src={asset('deku.gif')} alt="" />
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

			<a class="card work rain" use:reveal style="--i:0" href={workPortfolio} target="_blank" rel="noopener noreferrer">
				<div class="banner"><img src={asset('killua.gif')} alt="" /></div>
				<div class="foot">
					<span>Visit my work portfolio</span>
					<i aria-hidden="true">→</i>
				</div>
			</a>
		</div>
	</div>
</main>

<style>
	.socials {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.socials .btn {
		transition: border-color 0.15s, transform 0.15s;
	}

	.socials .btn:hover {
		border-color: var(--c);
		transform: translateY(-2px);
	}

	.socials img {
		flex: none;
		width: 24px;
		height: 24px;
		object-fit: contain;
	}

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

	.stat {
		--pic: 52px;
		position: relative;
		container-type: inline-size;
	}

	@container (max-width: 160px) {
		.pic {
			display: none;
		}

		.has-pic span,
		.has-pic b {
			margin-right: 0;
		}
	}

	.has-pic span,
	.has-pic b {
		margin-right: calc(var(--pic) + 10px);
	}

	.pic {
		position: absolute;
		right: 12px;
		top: 50%;
		width: var(--pic);
		height: var(--pic);
		transform: translateY(-50%);
		object-fit: cover;
		border-radius: 12px;
		border: 1px solid var(--line);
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
		gap: 7px;
		padding: 9px 8px;
		border-radius: 12px;
		background: var(--card2);
		border: 1px solid var(--line);
		font-weight: 700;
		font-size: 15px;
	}

	.hob img {
		flex: none;
		width: 22px;
		height: 22px;
		object-fit: contain;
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

	.gh {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.deku {
		flex: none;
		height: 54px;
		width: auto;
		aspect-ratio: 16 / 9;
		object-fit: contain;
		border-radius: 10px;
		border: 1px solid var(--line);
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
		animation: slide-in 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--rain-base, 0.2s) - 0.1s) both;
	}

	.rain {
		animation: rain 0.75s cubic-bezier(0.3, 0, 0.3, 1) both;
		animation-delay: calc(var(--rain-base, 0.2s) + var(--i) * 0.12s);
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