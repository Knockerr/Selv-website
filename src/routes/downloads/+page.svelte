<script>
	import { latestTemp } from '$lib/assets/latest';
	import ClickableText from '$lib/component/baseComponent/ClickableText.svelte';
	import DownloadCard from '$lib/component/Download/DownloadCard.svelte';
	import { linuxSvg, winSvg } from '$lib/icons/heavyPaths.js';
	import { onMount } from 'svelte';

	let { data } = $props();
</script>

<div class="page">
	<section class="downloadSection">
		<h1>Téléchargements</h1>
		<p class="subtitle">
			Téléchargez la dernière version stable du logiciel gratuitement dès maintenant. Sélectionnez
			simplement votre système d'exploitation ci-dessous.
		</p>
		<div class="downloadCards">
			<DownloadCard platformName="Windows" platformSvg={winSvg} downloadVersion={data.version} />
			<DownloadCard platformName="Linux" platformSvg={linuxSvg} downloadVersion={data.version} />
		</div>
		<a
			style="font-size: 1.1rem"
			target="_blank"
			href="https://github.com/Knockerr/mcPanelComplete/releases">Plus de versions</a
		>
		<a style="font-size: 1.1rem" target="_blank" href="https://github.com/Knockerr/mcPanelComplete"
			>Code source</a
		>
	</section>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
	}

	.downloadSection {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.downloadCards {
		display: flex;
		width: 100%;
		flex-direction: row;
		justify-content: space-evenly;
		padding: 50px 0;
		flex-wrap: wrap;
	}

	@media screen and (max-width: 950px) {
		.downloadCards {
			flex-direction: column;
			align-items: center;
			gap: 20px;
			padding: 0;
		}
	}

	h1 {
		color: var(--foreground);
		padding-top: 30px;
		font-size: 4rem;
		font-weight: 600;
	}

	a {
		font-size: 1.1rem;
		color: var(--foreground-alt);
		text-decoration: underline;
	}

	.subtitle {
		color: var(--foreground-alt);
		font-size: 1.2rem;
		max-width: 40vw;
		text-align: center;
	}
</style>
