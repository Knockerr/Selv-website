<script>
	const { onclick = () => {}, children } = $props();
</script>

<button {onclick}>
	{@render children?.()}
</button>

<style>
	button {
		background-color: transparent;
		padding: 5px 15px;
		color: #ddd;
		border: 0;
		outline: 0;
		border-radius: 10px;
		font-size: 1.1rem;
		font-weight: 500;
	}

	button:hover {
		background-color: rgba(255, 255, 255, 0.1);
		cursor: pointer;
	}
</style>
