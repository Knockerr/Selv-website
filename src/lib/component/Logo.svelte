<script>
	import logoFullDark from '$lib/assets/Logo full - Dark.svg';
	import logoFullLight from '$lib/assets/Logo full - Light.svg';
	const { full = false, light = false, height = '40px', width, style } = $props();

	const src = $derived.by(() => {
		if (full) {
			if (light) {
				return logoFullLight;
			} else {
				return logoFullDark;
			}
		}
	});
</script>

<img
	{src}
	{style}
	alt="Logo Selv"
	class="logoFull"
	style:width={width ? width : 'auto'}
	style:height={height ? height : 'auto'}
/>
