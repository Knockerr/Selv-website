<script>
	import Accordion from '$lib/component/baseComponent/Accordion.svelte';
	import ClickableText from '$lib/component/baseComponent/ClickableText.svelte';
	import Table from '$lib/component/baseComponent/Table.svelte';
	import DownloadCard from '$lib/component/Download/DownloadCard.svelte';
	import IllustratedFeature from '$lib/component/IllustratedFeature.svelte';
	import Seo from '$lib/component/Seo.svelte';
	import { linuxSvg, winSvg } from '$lib/icons/heavyPaths.js';
	import { onMount } from 'svelte';

	let { data } = $props();
</script>

<Seo
	title="Selv | Télécharger, Windows & Linux"
	description="Téléchargez Selv, le logiciel gratuit pour créer et gérer vos serveurs Minecraft sur votre PC."
/>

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
		<div class="moreOptionsLinks">
			<a
				style="font-size: 1.1rem"
				target="_blank"
				href="https://github.com/Knockerr/mcPanelComplete/releases">Plus de versions</a
			>
			<a
				style="font-size: 1.1rem"
				target="_blank"
				href="https://github.com/Knockerr/mcPanelComplete">Code source</a
			>
		</div>
	</section>
	<section class="howToUse">
		<h2>Comment utiliser Selv?</h2>
		<IllustratedFeature title="Guide de capacités">
			{#snippet illustrationSnippet()}
				<Table>
					<thead>
						<tr>
							<td>Quantité de RAM</td>
							<td>RAM attribuable au serveur</td>
							<td>Capacité du serveur</td>
							<td>Nb de joueurs max.</td>
						</tr>
					</thead>

					<tbody>
						<tr>
							<td>8Go</td>
							<td>2-4Go</td>
							<td>Serveur vanilla</td>
							<td>~1-10 joueurs</td>
						</tr>
						<tr>
							<td>16Go</td>
							<td>8-10Go</td>
							<td>Plusieurs plugins ou mods</td>
							<td>5-20 joueurs</td>
						</tr>
						<tr>
							<td>32Gp</td>
							<td>20-25Go</td>
							<td>Gros modpacks ou plugins lourds</td>
							<td>40-100+ joueurs</td>
						</tr>
					</tbody>
				</Table>
			{/snippet}
			<p>
				Découvrez les capacités de vos serveurs en fonction de la quantité totale de RAM de votre
				pc.
			</p>
			<p>
				Note: Ces valeurs sont indicatives, d'autres facteurs comme l'utilisation de la mémoire par
				d'autres applications, la charge CPU, les plugins choisis, l'optimisation, etc... <br />
				Les estimations de nombres de joueurs maximums sont basées sur les conditions évoquées dans la
				'capacité du serveur'.
			</p>
		</IllustratedFeature>
		<IllustratedFeature title="Limites d'utilisation">
			<p>
				Selv n'impose aucune limite sur la création de serveurs et l'attribution d'IP de connexion
				personnalisée. Seule l'absence d'utilisation du serveur dans les 7 joueurs suivant
				l'attribution de l'IP ou une inactivité de 60 jours ensuite mèneront à la résiliation de
				l'IP. Vous pourrez cependant en choisir une nouvelle (ou l'ancienne, si elle n'a pas été
				réclamée entre temps) quand vous le souhaiterez.
			</p>
			<p>
				Vous pouvez avoir jusqu'à 5 serveurs accessibles par une adresse IP personnalisée
				simultanément, ce qui est très suffisant pour un usage domestique.
			</p>
		</IllustratedFeature>
	</section>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
	}

	@media (max-width: 750px) {
		.page {
			gap: 70px;
		}
	}

	.downloadSection {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-height: 80vh;
	}

	.downloadCards {
		display: flex;
		width: 100%;
		flex-direction: row;
		justify-content: space-evenly;
		padding: 50px 0;
		flex-wrap: wrap;
	}

	@media (max-width: 950px) {
		.downloadCards {
			flex-direction: column;
			align-items: center;
			gap: 20px;
			padding: 0;
		}
	}

	.moreOptionsLinks {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 5px;
		margin-top: 15px;
	}

	.moreOptionsLinks > a {
		text-underline-offset: 2px;
	}

	@media (max-width: 550px) {
		h2 {
			font-size: 2.5rem !important;
		}
	}

	h1 {
		color: var(--foreground);
		padding-top: 30px;
		font-size: 4rem;
		font-weight: 600;
	}

	h2 {
		color: var(--foreground);
		padding-top: 30px;
		font-size: 3rem;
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

		padding: 20px 0;
	}

	@media (max-width: 550px) {
		h1 {
			font-size: 2.5rem;
		}

		.subtitle {
			font-size: 1rem;
			max-width: 80%;
		}
	}

	p {
		color: var(--foreground-alt);
		font-size: 1.2srem;
	}

	.howToUse {
		display: flex;
		flex-direction: column;
		gap: 100px;
	}

	.howToUse h2 {
		margin-bottom: -20px;
	}

	@media (max-width: 550px) {
		.howToUse {
			gap: 40px;
		}
	}
</style>
