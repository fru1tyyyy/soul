<script>
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';

	let { username = '' } = $props();

	let box;
	let status = $state('loading'); 

	onMount(() => {
		let stop = () => {};
		start().then((s) => (stop = s)).catch((err) => {
			console.error('Avatar viewer failed:', err);
			status = 'error';
		});
		return () => stop();
	});

	async function start() {
		const THREE = await import('three');
		const { OBJLoader } = await import('three/addons/loaders/OBJLoader.js');
		const { MTLLoader } = await import('three/addons/loaders/MTLLoader.js');
		const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');

		const base = asset('avatar3d/');

		const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
		renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
		renderer.outputColorSpace = THREE.SRGBColorSpace;
		box.appendChild(renderer.domElement);

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

		scene.add(new THREE.HemisphereLight(0xffffff, 0x222233, 1.8));
		const key = new THREE.DirectionalLight(0xffffff, 1.4);
		key.position.set(2, 4, -6);
		scene.add(key);
		const back = new THREE.DirectionalLight(0xffffff, 0.8);
		back.position.set(-3, 3, 6);
		scene.add(back);

		const mtl = await new MTLLoader().setPath(base).loadAsync('avatar.mtl');
		const materials = {};
		for (const [name, info] of Object.entries(mtl.materialsInfo)) {
			const body = name.startsWith('Player');
			const map = info.map_kd ? await texture(THREE, base + info.map_kd, body ? (info.kd ?? [1, 1, 1]) : null) : null;
			materials[name] = body
				? new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0 })
				: new THREE.MeshBasicMaterial({ map });
		}

		const model = await new OBJLoader().setPath(base).loadAsync('avatar.obj');
		model.traverse((o) => {
			if (!o.isMesh) return;
			const names = [].concat(o.material).map((m) => m.name);
			const mats = names.map((n) => materials[n] ?? materials[Object.keys(materials)[0]]);
			o.material = mats.length === 1 ? mats[0] : mats;
		});

		const bounds = new THREE.Box3().setFromObject(model);
		const size = bounds.getSize(new THREE.Vector3());
		model.position.sub(bounds.getCenter(new THREE.Vector3()));
		const pivot = new THREE.Group();
		pivot.add(model);
		scene.add(pivot);

		const dist = (size.y / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.3;
		camera.position.set(0, size.y * 0.08, -dist);

		const controls = new OrbitControls(camera, renderer.domElement);
		controls.enableZoom = false;
		controls.enablePan = false;
		controls.enableDamping = true;
		controls.minPolarAngle = Math.PI * 0.3;
		controls.maxPolarAngle = Math.PI * 0.62;

		const resize = () => {
			const w = box.clientWidth;
			const h = box.clientHeight;
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
		};
		const ro = new ResizeObserver(resize);
		ro.observe(box);
		resize();

		let raf = 0;
		const loop = () => {
			raf = requestAnimationFrame(loop);
			controls.update();
			renderer.render(scene, camera);
		};
		raf = requestAnimationFrame(loop);
		status = 'ready';

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			controls.dispose();
			scene.traverse((o) => {
				if (o.isMesh) o.geometry.dispose();
			});
			for (const m of Object.values(materials)) {
				m.map?.dispose();
				m.dispose();
			}
			renderer.dispose();
			renderer.domElement.remove();
		};
	}

	async function texture(THREE, url, kd) {
		const img = new Image();
		img.src = url;
		await img.decode();
		const c = document.createElement('canvas');
		c.width = img.naturalWidth;
		c.height = img.naturalHeight;
		const g = c.getContext('2d');
		if (kd) {
			g.fillStyle = `rgb(${kd.map((v) => Math.round(v * 255)).join(',')})`;
			g.fillRect(0, 0, c.width, c.height);
		}
		g.drawImage(img, 0, 0);
		const tex = new THREE.CanvasTexture(c);
		tex.colorSpace = THREE.SRGBColorSpace;
		tex.anisotropy = 4;
		return tex;
	}
</script>

<div class="viewer">
	<div class="stage" bind:this={box} role="img" aria-label="My Roblox character in 3D. Drag to turn it."></div>
	{#if status === 'loading'}<span class="msg px">Loading…</span>{/if}
	{#if status === 'error'}<span class="msg">3D view couldn't load</span>{/if}
	<div class="tag">
		<span class="px">Roblox</span>
		{#if username}<b>{username}</b>{/if}
		<small>Sleep</small>
	</div>
</div>

<style>
	.viewer {
		position: relative;
		display: flex;
		flex-direction: column;
		border-radius: 14px;
		overflow: hidden;
		border: 1px solid var(--line);
		background:
			radial-gradient(ellipse 60% 12% at 50% 88%, rgba(0, 0, 0, 0.55), transparent 70%),
			radial-gradient(circle at 50% 40%, #24244a 0, #121226 55%, #0b0b14 100%);
	}

	.stage {
		position: relative;
		flex: 1;
		min-height: 340px;
		cursor: grab;
		touch-action: pan-y;
	}

	.stage:active {
		cursor: grabbing;
	}

	.stage :global(canvas) {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
	}

	.msg {
		position: absolute;
		inset: 0 0 44px;
		display: grid;
		place-items: center;
		color: var(--soft);
		font-size: 12px;
	}

	.tag {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px 14px;
		background: rgba(10, 10, 18, 0.8);
		border-top: 1px solid var(--line);
	}

	.tag .px {
		font-size: 10px;
		color: var(--lime);
	}

	.tag b {
		font-weight: 800;
		letter-spacing: 0.02em;
	}

	.tag small {
		margin-left: auto;
		font-size: 13px;
		color: var(--soft);
	}
</style>
