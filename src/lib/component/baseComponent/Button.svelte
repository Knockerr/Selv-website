<script>
	const { onclick = () => {}, children } = $props();
</script>

<button {onclick}>
	{@render children?.()}
</button>

<style>
	button{
		background-color: transparent;
		padding: 5px 15px;
		color: #ddd;
		border: 1px solid var(--border);
		border-radius: 15px;
	}

	button:hover{
		background-color: rgba(255, 255, 255, 0.1);
		cursor: pointer;
	}
</style>