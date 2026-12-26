let batch = 0; 
let resetTimer;

export function reveal(node) {
	node.classList.add('m-reveal');
	let observer;

	const raw = getComputedStyle(document.documentElement).getPropertyValue('--rain-base');
	const wait = (parseFloat(raw) || 0.2) * 1000;

	const timer = setTimeout(() => {
		observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					node.style.setProperty('--k', batch++);
					clearTimeout(resetTimer);
					resetTimer = setTimeout(() => (batch = 0), 150);
					node.classList.add('in');
				} else {
					node.style.setProperty('--k', 0);
					node.classList.remove('in');
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
		);
		observer.observe(node);
	}, wait);

	return {
		destroy() {
			clearTimeout(timer);
			observer?.disconnect();
		}
	};
}
