<script>
	import { goto } from '$app/navigation';
	import { pathDb } from '$lib/icons/pathdb';
	import Button from './baseComponent/Button.svelte';
	import ClickableText from './baseComponent/ClickableText.svelte';
	import Hamburger from './baseComponent/Hamburger.svelte';
	import Icon from './baseComponent/Icon.svelte';
	import Logo from './Logo.svelte';
	import NavBarButton from './NavBarButton.svelte';
	import RoundedButton from './RoundedButton.svelte';

	let hamburgerRef = $state();
	const toggleHamburger = () => {
		hamburgerRef?.toggle();
	};
	const closeHamburger = () => {
		hamburgerRef?.close();
	};
</script>

<div class="component">
	<div class="left">
		<Logo full/>
		<div class="buttons">
			<NavBarButton onclick={() => goto('/')}>Présentation</NavBarButton>
			<NavBarButton>Documentation</NavBarButton>
			<NavBarButton>Support</NavBarButton>
		</div>
	</div>
	<div class="right">
		<div class="downloadButton">
			<RoundedButton onclick={() => goto('/downloads')}>Téléchargement</RoundedButton>
		</div>
	</div>
	<button class="hamburgerTrigger" onclick={toggleHamburger}>
		<Icon path={pathDb.threeBars} />
	</button>
</div>

<Hamburger bind:this={hamburgerRef} maxScreenWidth="750px">
	<ClickableText href="/" onclick={closeHamburger}>Présentation</ClickableText>
	<ClickableText href="/downloads" onclick={closeHamburger}>Téléchargements</ClickableText>
	<ClickableText href="/" onclick={closeHamburger}>Documentation</ClickableText>
	<ClickableText href="/" onclick={closeHamburger}>Support</ClickableText>
</Hamburger>

<style>
	.component {
		height: 75px;
		width: 100%;
		background-color: var(--background-light);
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		padding: 0 clamp(16px, 10vw, 250px);

		box-sizing: border-box;
	}

	span {
		color: #ddd;
	}

	.left,
	.right {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.left {
		gap: 100px;
	}

	img{
		height: 40px;
	}

	.buttons {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.hamburgerTrigger {
		display: flex;
		height: fit-content;
		width: fit-content;
		align-items: center;
		justify-content: center;
		padding: 5px;
		border-radius: 10px;
		transition: all 0.2s ease;
	}

	.hamburgerTrigger:hover,
	.hamburgerTrigger:active {
		background-color: #eeeeee19;
		cursor: pointer;
	}

	.hamburgerTrigger:active {
		transform: scale(0.9);
	}

	@media (min-width: 750px) {
		.hamburgerTrigger {
			display: none !important;
		}
	}

	@media (max-width: 750px) {
		.buttons {
			display: none !important;
		}

		.right {
			display: none !important;
		}
	}
</style>
