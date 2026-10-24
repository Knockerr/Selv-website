<script>
	import logoFull from '$lib/assets/selv-full-light.png';
	const { full = false, light = true, style } = $props();
</script>

{#if full}
	{#if light}
		<img src={logoFull} {style} alt="Logo Selv" class="logoFull" />
	{/if}
{/if}

<style>
	.logoFull {
		height: 40px;
	}
</style>
