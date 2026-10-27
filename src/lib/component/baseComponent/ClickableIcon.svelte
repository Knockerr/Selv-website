<script>
	import Icon from './Icon.svelte';

	const { onclick = () => {}, path, href, size="21", vb, children } = $props();
</script>

{#if href}
	<a class="icon" {href} target="_blank">
		<Icon {path} {vb} {size} color="#93b4f5" />
	</a>
{:else}
	<button class="icon" {onclick}>
		<Icon {path} {vb} {size} color="#93b4f5" />
	</button>
{/if}

<style>
	.icon {
		background-color: transparent;
		text-decoration: none;
		border: 0;
		outline: 0;
	}

	.icon:hover {
		cursor: pointer;
	}
</style>
