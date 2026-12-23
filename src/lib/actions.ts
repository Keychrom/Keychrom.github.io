export interface RevealOptions {
	delay?: number;
	y?: number;
}

/**
 * Attachment that reveals an element when it scrolls into view. Content stays
 * visible when JavaScript or IntersectionObserver is unavailable.
 * Usage: {@attach reveal({ delay: 80 })}
 */
export function reveal(options: RevealOptions = {}) {
	return (node: HTMLElement) => {
		const { delay = 0, y = 24 } = options;
		node.classList.add('reveal');
		if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);
		if (y !== 24) node.style.setProperty('--reveal-y', `${y}px`);

		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

		if (typeof window === 'undefined' || !('IntersectionObserver' in window) || reduced) {
			node.classList.add('is-visible');
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('is-visible');
						observer.disconnect();
						break;
					}
				}
			},
			{ threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
		);
		observer.observe(node);

		return () => observer.disconnect();
	};
}

/**
 * Attachment that tracks pointer position for spotlight hover effects.
 * Usage: {@attach spotlight()}
 */
export function spotlight() {
	return (node: HTMLElement) => {
		function update(event: PointerEvent) {
			const rect = node.getBoundingClientRect();
			node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
			node.style.setProperty('--my', `${event.clientY - rect.top}px`);
		}
		node.addEventListener('pointermove', update);
		return () => node.removeEventListener('pointermove', update);
	};
}
