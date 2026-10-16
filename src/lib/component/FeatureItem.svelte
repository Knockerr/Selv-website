<script>
	import Icon from './baseComponent/Icon.svelte';

	const { icon, title, description } = $props();
</script>

<div class="component">
	<Icon path={icon} size="50" />
	<div class="content">
		<h3 class="title">
			{title}
		</h3>
		<span class="description">
			{description}
		</span>
	</div>
</div>

<style>
	.component {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	h3 {
		margin: 0;
		font-size: 2rem;
		color: var(--foreground);
	}

	span {
		margin: 0;
		font-size: 1rem;
		color: var(--foreground-alt);
	}
</style>
