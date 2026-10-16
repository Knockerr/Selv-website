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
		<span> Open source </span>
	</div>
</div>

<style>
	.footer {
		width: 100%;
		margin-top: 50px;
		padding: 20px 0;
		background-color: var(--background-light);
		display: flex;
		flex-direction: column;
	}

	.footerNav {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-evenly;
		box-sizing: border-box;
	}

	.footerEnd {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding: 10px 20px;
	}

	span {
		color: #ddd;
	}
</style>
