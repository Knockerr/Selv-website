<script>
	const {
		path,
		color = '#ddd',
		size = '32',
		style,
		className = '',
		vb = '0 0 256 256',
		onclick = () => {},
		...other
	} = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	class={className}
	fill={color}
	{style}
	viewBox={vb}
	{...other}><path d={path}></path></svg
>
<style>
  svg {
    object-fit: contain;
	transition: all 0.3s ease;
  }
</style>