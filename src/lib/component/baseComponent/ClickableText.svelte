<script>
	import { goto } from '$app/navigation';

	const { href, onclick = () => {}, style, children } = $props();
</script>

<button
	class="clickableText"
	onclick={() => {
		if (href) goto(href);
		else onclick();
	}}
	{style}
>
	{@render children?.()}
</button>

<style>
	.clickableText {
		background-color: transparent;
		border: none;
		outline: none;
		color: var(--foreground);
		text-decoration: underline;
		display: flex;
		flex-direction: row;
	}

	.clickableText:hover {
		cursor: pointer;
	}
</style>
