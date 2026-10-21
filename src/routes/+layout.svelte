<script>
	import './layout.css';
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import NavBar from '$lib/component/navBar.svelte';
	import Footer from '$lib/Footer/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="page">
	<NavBar />
	<div class="contentContainer">
		{@render children()}
	</div>
	<Footer />
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: var(--background);
		min-height: 100vh;
		width: 100dvw;
		overflow-x: hidden;
	}

	.contentContainer {
		width: 70dvw;
		height: 100%;
	}

	@media (max-width: 650px) {
		.contentContainer {
			width: 90dvw;
		}
	}
</style>
