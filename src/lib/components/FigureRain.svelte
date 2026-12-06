<script>
	// Background layer: copies of my Roblox figure fall slowly like rain behind the page.
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';

	let canvas;

	// Easy knobs
	const DENSITY = 1 / 28000; // figures per pixel of screen (smaller number = more figures)
	const MAX = 70; // never more than this many at once
	const SIZE = [60, 170]; // figure height range in px: far ones are small and faint, near ones big
	const SPEED = [26, 80]; // fall speed range in px per second (bigger figures fall faster)
	const OPACITY = [0.3, 0.8];
	const GLOW = 'rgba(255, 190, 200, 0.55)'; // soft pale edge so the black figure stands out on the red

	onMount(() => {
		const ctx = canvas.getContext('2d');
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const sprite = new Image();
		sprite.src = asset('figure.png');

		let w = 0;
		let h = 0;
		let figures = [];
		let raf = 0;
		let last = 0;

		const between = (a, b) => a + Math.random() * (b - a);

		// depth 0 = far, 1 = near
		const spawn = (anywhere) => {
			const depth = Math.random();
			const height = SIZE[0] + depth * (SIZE[1] - SIZE[0]);
			return {
				height,
				width: height * (sprite.naturalWidth / sprite.naturalHeight || 0.5),
				x: between(0, w),
				y: anywhere ? between(-height, h) : -height - between(0, h * 0.4),
				speed: SPEED[0] + depth * (SPEED[1] - SPEED[0]),
				alpha: OPACITY[0] + depth * (OPACITY[1] - OPACITY[0]),
				phase: Math.random() * Math.PI * 2,
				sway: between(0.5, 1.4) // how fast it rocks, in radians per second
			};
		};

		const resize = () => {
			const dpr = Math.min(devicePixelRatio || 1, 2);
			w = innerWidth;
			h = innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const count = Math.min(MAX, Math.round(w * h * DENSITY));
			while (figures.length < count) figures.push(spawn(true));
			figures.length = count;
			if (still) draw(0);
		};

		const draw = (t) => {
			ctx.clearRect(0, 0, w, h);
			if (!sprite.complete || !sprite.naturalWidth) return;
			// far ones first, so near ones sit on top
			for (const f of [...figures].sort((a, b) => a.height - b.height)) {
				const angle = Math.sin(t * f.sway + f.phase) * 0.14; // gentle rocking, about 8 degrees
				ctx.save();
				ctx.globalAlpha = f.alpha;
				ctx.shadowColor = GLOW;
				ctx.shadowBlur = 4 + (f.height / SIZE[1]) * 10;
				ctx.translate(f.x, f.y + f.height / 2);
				ctx.rotate(angle);
				ctx.drawImage(sprite, -f.width / 2, -f.height / 2, f.width, f.height);
				ctx.restore();
			}
		};

		const frame = (now) => {
			raf = requestAnimationFrame(frame);
			const dt = Math.min((now - (last || now)) / 1000, 0.1); // seconds since the last frame
			last = now;
			for (let i = 0; i < figures.length; i++) {
				const f = figures[i];
				f.y += f.speed * dt;
				if (f.y > h + f.height) figures[i] = spawn(false);
			}
			draw(now / 1000);
		};

		sprite.addEventListener('load', () => {
			figures = figures.map(() => spawn(true));
			if (still) draw(0);
		});

		resize();
		addEventListener('resize', resize);
		if (!still) raf = requestAnimationFrame(frame);

		// don't burn battery in a hidden tab
		const visibility = () => {
			if (still) return;
			cancelAnimationFrame(raf);
			last = 0;
			if (!document.hidden) raf = requestAnimationFrame(frame);
		};
		document.addEventListener('visibilitychange', visibility);

		return () => {
			cancelAnimationFrame(raf);
			removeEventListener('resize', resize);
			document.removeEventListener('visibilitychange', visibility);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	canvas {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
		pointer-events: none;
	}
</style>
