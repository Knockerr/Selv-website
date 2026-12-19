<script>
	const { title, imgSrc, imgAlt, vidUrl, illustrationSnippet, children } = $props();
	// Children can either be simple text or one/multiple <p>
</script>

<div class="illustratedFeature">
	<div class="textualInformations">
		<h4 class="title">{title}</h4>
		<span class="text">{@render children?.()}</span>
	</div>
	{#if illustrationSnippet}
		{@render illustrationSnippet?.()}
	{:else}
		{#if imgSrc}
			<img src={imgSrc} alt={imgAlt} />
		{:else if vidUrl}
			<video controls width="100%">
				<source src={vidUrl} type="video/mp4" />
			</video>
		{/if}
	{/if}
</div>

<style>
	.illustratedFeature {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}

	@media (max-width: 1200px) {
		.illustratedFeature {
			flex-direction: column;
			gap: 20px;
		}
	}

	.textualInformations {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 10px;
	}

	.title {
		font-size: 2.2rem;
		font-weight: 500;
		color: var(--foreground);
	}

	.text,
	.text :global(p) {
		color: var(--foreground-alt);
		font-size: 1.1rem;
		max-width: 90%;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	@media (max-width: 550px) {
		.title{
			font-size: 2rem;
		}

		.text,
		.text :global(p) {
			max-width: 100%;
		}
	}

	img {
		width: 60%;
		border-radius: 20px;
	}

	video {
		width: 80%;
		border-radius: 30px;
	}

	video:fullscreen {
		border-radius: 0;
	}

	@media (max-width: 550px) {
		img {
			width: 95%;
		}

		video {
			width: 95%;
		}
	}
</style>
