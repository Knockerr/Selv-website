<script>
	import { onMount } from 'svelte';
	import Icon from '../baseComponent/Icon.svelte';
	import DownloadButton from './DownloadButton.svelte';
	import { latestTemp } from '$lib/assets/latest';

	const { platformSvg, platformName, downloadVersion } = $props();

	const getUrl = (urlEnd, platform = '') => {
		const firstSeparator = platform && ['rpm'].includes(platform) ? '-' : '_';
		return `https://github.com/Knockerr/mcPanelComplete/releases/latest/download/mcpaneltauriappsv${firstSeparator}${downloadVersion}${urlEnd}`;
	};

	// TODO : Make a better download system, this one is kinda hardcoded
	const downloadLinks = $derived(
		platformName === 'Windows'
			? [
					{
						version: null,
						url: getUrl('_x64-setup.exe', 'exe')
					},
					{
						version: '.exe',
						url: getUrl('_x64-setup.exe', 'exe')
					},
					{
						version: '.msi',
						url: getUrl('_x64_en-US.msi', 'msi')
					}
				]
			: [
					{
						version: null,
						url: getUrl('_amd64.AppImage', 'AppImage')
					},
					{
						version: 'AppImage',
						url: getUrl('_amd64.AppImage', 'AppImage')
					},
					{
						version: '.deb',
						url: getUrl('_amd64.deb', 'deb')
					},
					{
						version: '.rpm',
						url: getUrl('-1.x86_64.rpm', 'rpm')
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

	@media screen and (max-width: 950px) {
		.downloadCard {
			width: 80vw;
		}
	}

	h2 {
		color: var(--foreground);
		font-size: 1.75rem;
		font-weight: 500;
	}
</style>
