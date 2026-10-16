<script>
	const { onclick = () => {}, style, children, sizeX, sizeY } = $props();
</script>

<button class="button" {onclick} {style}>
	{@render children?.()}
</button>

<style>
	.button {
		background-color: #eeef;
		border: 1px solid #ddd;
		border-radius: 10px;
		padding: 10px 25px;
		color: #000;
		font-weight: 600;
		transition: all 0.3s ease;
	}
	.button:hover{
		cursor: pointer;	
		background-color: rgb(255, 255, 255);
		transform: scale(1.01);
	}
	.button:active{
		background-color: #eeed;
	}
</style>
