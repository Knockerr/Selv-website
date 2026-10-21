<script>
	import { goto } from '$app/navigation';
	import ClickableText from '$lib/component/baseComponent/ClickableText.svelte';
	import Button from '../component/baseComponent/Button.svelte';
	import FooterSection from './FooterSection.svelte';
</script>

<div class="footer">
	<div class="footerNav">
		<span>LOGO</span>

		<FooterSection title="Projet">
			<ClickableText noUnderline href="/downloads">Téléchargements</ClickableText>
			<ClickableText noUnderline>Documentation</ClickableText>
			<ClickableText noUnderline>Code source</ClickableText>
		</FooterSection>

		<FooterSection title="Informations">
			<ClickableText noUnderlinehref="/legal">Mentions légales</ClickableText>
			<ClickableText noUnderline>Confidentialité</ClickableText>
			<ClickableText noUnderline>Licence</ClickableText>
		</FooterSection>
	</div>
	<div class="footerEnd">
		<span> © 2026 NOM LOGICIEL </span>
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
</style>
