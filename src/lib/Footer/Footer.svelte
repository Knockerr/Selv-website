<script>
	import { goto } from '$app/navigation';
	import ClickableText from '$lib/component/baseComponent/ClickableText.svelte';
	import Logo from '$lib/component/Logo.svelte';
	import Button from '../component/baseComponent/Button.svelte';
	import FooterSection from './FooterSection.svelte';
</script>

<div class="footer">
	<div class="footerNav">
		<Logo full />

		<FooterSection title="Projet">
			<a target="_blank" href="/downloads">Téléchargements</a>
			<a target="_blank" href="https://docs.selvmc.com">Documentation</a>
			<a target="_blank" href="https://github.com/Knockerr/selv">Code source</a>
		</FooterSection>

		<FooterSection title="Informations">
			<a target="_blank" href="/legal">Mentions légales</a>
			<a target="_blank" href="https://docs.selvmc.com/informations/terms">Confidentialité</a>
			<a target="_blank" href="https://docs.selvmc.com/informations/cgu">Conditions d'utilisation</a>
			<a target="_blank" href="https://github.com/Knockerr/selv/blob/main/LICENSE.md">Licence</a>
		</FooterSection>
	</div>
	<div class="footerEnd">
		<span> © 2026 Selv </span>
		<span
			>Selv n’est pas affilié à Mojang ni à Microsoft. Minecraft est une marque de Mojang AB.</span
		>
	</div>
</div>

<style>
	.footer {
		width: 100%;
		margin-top: 50px;
		background-color: var(--background-light);
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.footerNav {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-evenly;
		box-sizing: border-box;
		padding-top: 30px;
	}

	.footerEnd {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding: 10px 20px;
		gap: 15px;
	}

	.footerEnd > span {
		color: var(--foreground-alt);
	}

	@media (max-width: 750px) {
		.footerEnd > span {
			font-size: 0.9rem !important;
		}
	}

	span {
		color: #ddd;
	}

	a {
		color: var(--foreground);
		text-decoration: underline;
		display: flex;
		flex-direction: row;
	}

	a:hover {
		cursor: pointer;
	}
</style>
