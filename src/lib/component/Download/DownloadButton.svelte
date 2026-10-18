<script>
	import { pathDb } from '$lib/icons/pathdb';
	import { onMount } from 'svelte';
	import Icon from '../baseComponent/Icon.svelte';
	import Dropdown from '../baseComponent/Dropdown.svelte';

	const { downloadLinks, children } = $props();
	// DownloadLinks follow the format : [{version, link}, ...] where format is like nsis, rpm, etc...

	let dropdownOpen = $state(false);

	const defaultDownloadLink = $derived(downloadLinks?.find((item) => item.version === null)?.url);
	const downloadLinksDropdown = $derived.by(() => {
		let res = [];
		downloadLinks?.forEach((v) => {
			if (!v.version) return;
			res.push({
				label: v.version,
				type: 'item',
				onclick: () => {
					window.open(v.url, '_blank', 'noopener,noreferrer');
				}
			});
		});
		return res;
	});
</script>

<div class="downloadButton">
	<a
		class="defaultDownloadButton"
		href={defaultDownloadLink}
		target="_blank"
		rel="noopener noreferrer">{@render children?.()}</a
	>
	<Dropdown items={downloadLinksDropdown} bind:open={dropdownOpen} preventDefaultTriggerRender>
		{#snippet triggerSnippet({ props })}
			<button {...props} class="moreOptionsButton">
				<Icon
					path={pathDb.caretDown}
					color="black"
					class={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
					size="20"
				/>
			</button>
		{/snippet}
	</Dropdown>
</div>

<style>
	.downloadButton {
		display: flex;
		flex-direction: row;
		align-items: start;
	}

	.defaultDownloadButton,
	.moreOptionsButton {
		background-color: #eeef;
		height: 45px;
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 10px;
		font-weight: 600;
		box-sizing: border-box;
		border: 1px solid #ddd;
	}

	.defaultDownloadButton {
		border-top-left-radius: 10px;
		border-bottom-left-radius: 10px;
	}

	.moreOptionsButton {
		width: 50px;
		border-top-right-radius: 10px;
		border-bottom-right-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.defaultDownloadButton:hover,
	.moreOptionsButton:hover {
		background-color: #eeed;
	}
</style>
