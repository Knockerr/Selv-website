<script>
	import { onMount } from 'svelte';
	import Icon from '../baseComponent/Icon.svelte';
	import DownloadButton from './DownloadButton.svelte';

	const { platformSvg, platformName, downloadVersion } = $props();

	// TODO : Make a better download system, this one is kinda hardcoded
	const downloadLinks = $derived(
		platformName === 'Windows'
			? [
					{
						version: null,
						url: "https://selvmc.com/dl/windows"
					},
					{
						version: '.exe',
						url: "https://selvmc.com/dl/windows"
					},
					{
						version: '.msi',
						url: "https://selvmc.com/dl/windows-msi"
					}
				]
			: [
					{
						version: null,
						url: "https://selvmc.com/dl/linux"
					},
					{
						version: 'AppImage',
						url: "https://selvmc.com/dl/linux"
					},
					{
						version: '.deb',
						url: "https://selvmc.com/dl/linux-deb"
					},
					{
						version: '.rpm',
						url: "https://selvmc.com/dl/linux-rpm"
					}
				]
	);
</script>

<div class="downloadCard">
	{#if platformName == 'Windows'}
		<Icon path={platformSvg} size="115" vb="0 0 5000 5000" />
	{:else}
		<Icon path={platformSvg} size="115" vb="0 0 24 24" />
	{/if}
	<h2>{platformName}</h2>
	<DownloadButton {downloadLinks}>Téléchargement</DownloadButton>
</div>

<style>
	.downloadCard {
		height: 350px;
		width: 350px;
		border: 1px dashed var(--border);
		border-radius: 20px;
		padding: 40px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;
	}

	h2 {
		color: var(--foreground);
		font-size: 1.75rem;
		font-weight: 500;
	}
</style>
