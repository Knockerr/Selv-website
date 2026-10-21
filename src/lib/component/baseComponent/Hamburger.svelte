<script>
	import { onMount } from 'svelte';
	import { fly, slide } from 'svelte/transition';

	let { children, open = $bindable(false), maxScreenWidth = '700px' } = $props();

	onMount(() => {
		const media = window.matchMedia(`(min-width: ${maxScreenWidth})`);

		const handleWidthChange = (event) => {
			if (event.matches) {
				// Close hamburger if window size becomes too big
				open = false;
			}
		};

		media.addEventListener('change', handleWidthChange);

		return () => {
			media.removeEventListener('change', handleWidthChange);
		};
	});

	export const toggle = () => {
		open = !open;
	};

	export const close = () => {
		// Second function to ensure idempotency
		open = false;
	}
</script>

{#if open}
	<div class="hamburger" transition:slide={{ duration: 300 }}>
		{@render children?.()}
	</div>
{/if}

<style>
	.hamburger {
		position: absolute;
		display: flex;
		flex-direction: column;
		gap: 3px;
		top: 75px;
		left: 0;
		width: 100dvw;
		height: fit-content;
		background-color: var(--background-light);
		z-index: 99999;
		padding: 20px;
		padding-top: 0;
	}

	.hamburger :global(button) {
		font-size: 1.25rem;
		text-underline-offset: 4px;
	}
</style>
