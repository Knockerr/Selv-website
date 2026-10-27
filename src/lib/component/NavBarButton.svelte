<script>
	const { onclick = () => {}, href, children } = $props();
</script>

{#if href}
	<a class="navButton" {href} target="_blank">{@render children?.()}</a>
{:else}
	<button class="navButton" {onclick}>
		{@render children?.()}
	</button>
{/if}

<style>
	.navButton {
		background-color: transparent;
		text-decoration: none;
		padding: 5px 15px;
		color: #ddd;
		border: 0;
		outline: 0;
		border-radius: 10px;
		font-size: 1.1rem;
		font-weight: 500;
	}

	.navButton:hover {
		background-color: rgba(255, 255, 255, 0.1);
		cursor: pointer;
	}
</style>
