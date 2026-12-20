<script>
	import { goto } from '$app/navigation';
	import Badge from '$lib/component/baseComponent/Badge.svelte';
	import Button from '$lib/component/baseComponent/Button.svelte';
	import FaqAccordion from '$lib/component/FaqAccordion.svelte';
	import FeatureItem from '$lib/component/FeatureItem.svelte';
	import RoundedButton from '$lib/component/RoundedButton.svelte';
	import Seo from '$lib/component/Seo.svelte';
	import SolutionsComparativeTable from '$lib/component/SolutionsComparativeTable.svelte';
	import { pathDb } from '$lib/icons/pathdb';
</script>

<Seo
	title="Selv | Créer un serveur Minecraft gratuit sur son PC"
	description="Selv vous permet de créer et gèrer vos serveurs Minecraft sur votre propre PC : gratuit, sans pub, sans file d'attente, sans ouvrir de ports. Windows & Linux."
/>

<div class="page">
	<section class="presentationSec">
		<div class="pres">
			<span class="hero"> Les serveurs minecraft rendus simple. </span>
			<span class="hero-subtitle">
				Logiciel de gestion de serveurs auto-hébergés destiné aux débutants.
			</span>
			<div class="badges">
				<Badge color="#1e3c73">Windows & Linux</Badge>
				<Badge color="#343e59">Gratuit</Badge>
				<Badge color="#a15f2d">Bêta publique</Badge>
			</div>
			<RoundedButton
				onclick={() => {
					goto('/downloads');
				}}
				style="margin: 40px 0;">Téléchargement</RoundedButton
			>
		</div>
		<span>
			Selv vous permet de créer des serveurs minecraft hébergés sur votre propre pc gratuitement,
			sans publicité, sans abonnement et sans file d'attente.
		</span>
	</section>
	<section class="videoOverviewSection">
		<video controls width="100%" class="softwareVideoOverview">
			<source
				src="https://vpopvofmzzygdjkuqsvc.supabase.co/storage/v1/object/public/Bucket/export-1792186810821.mp4"
				type="video/mp4"
			/>
		</video>
	</section>
	<section>
		<h2 class="featureTitle">Choisir Selv</h2>
		<div class="featuresContainer">
			<div class="item1">
				<FeatureItem
					title="Performance"
					icon={pathDb.console}
					description="Vos serveurs tournent directement sur votre PC personnel. La puissance de vos réseaux ne dépend donc que de la puissance de votre pc (la RAM est la facteur déterminant)."
				/>
			</div>
			<div class="item2">
				<FeatureItem
					title="Simplicité"
					icon={pathDb.user}
					description="Selv rend la création et la gestion de vos serveurs simple. Modifiez les paramètres de votre serveur en un clic et ne vous souciez plus des problèmes de compatiblité."
				/>
			</div>
			<div class="item3">
				<FeatureItem
					title="Accès distant"
					icon={pathDb.network}
					description="Selv vous propose de rendre vos serveurs accessibles aisément et gratuitement via une URL personnalisée (monserveur.selvmc.com). Partagez vos serveurs avec vos amis en 1 clic!"
				/>
			</div>
			<div class="item4">
				<FeatureItem
					title="Sécurité"
					icon={pathDb.shield}
					description="Selv n'ouvre aucun port sur votre réseau internet. Les données de vos serveurs sont transmises de manière sécurisée par notre infrastructure et votre adresse IP n'est jamais visible par vos joueurs."
				/>
			</div>
			<div class="item5">
				<FeatureItem
					title="Open-source"
					icon={pathDb.openLock}
					description="Le code de Selv est accessible à tous pour garantir sa sécurité et sa gratuité. Le logiciel est par ailleurs disponible sur Windows et Linux. "
				/>
			</div>
			<div class="item5">
				<FeatureItem
					title="Compatibilité Minecraft"
					icon={pathDb.treeStructure}
					description="Selv vous permet de créer des serveurs dans toutes les versions de Minecraft et sur 4 moteurs de serveurs différents (Vanilla, Forge, Spigot, Paper). Bénéficiez d'une vaste gamme d'extensions pour votre serveur avec des mods et des plugins!"
				/>
			</div>
		</div>
	</section>
	<section class="comparaisonSection">
		<h2>Pourquoi Selv?</h2>
		<SolutionsComparativeTable />
	</section>
	<section class="faqSection">
		<h2>FAQ</h2>
		<p>
			Les réponses aux questions que vous pourriez avoir sur le service. Si vous avez une
			interrogation dont la réponse n'est pas présente ici, n'hésitez pas à la poser sur le discord!
		</p>
		<FaqAccordion />
	</section>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		width: 100%;
		gap: 150px;
		padding-bottom: 50px;
	}

	@media (max-width: 750px) {
		.page {
			gap: 100px;
		}
	}

	section {
		display: flex;
		flex-direction: column;
	}

	.presentationSec {
		width: 100%;
		position: relative;
		height: fit-content;
		display: flex;
		flex-direction: column;
		align-items: center;
		z-index: 999;
	}

	.presentationSec::before {
		content: '';
		height: 100%;
		width: 300vw;
		z-index: -1;
		position: absolute;
		background: linear-gradient(rgba(67, 92, 173, 0.25), var(--background));
	}

	.pres {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 80px 0;
		gap: 40px;
	}

	span {
		color: var(--foreground);
		max-width: 90dvw;
	}

	.hero {
		font-size: 4.5rem;
		font-weight: 600;
		max-width: 95dvw;
		text-align: center;
	}

	@media (max-width: 550px) {
		.hero {
			font-size: 2.5rem;
		}

		h2 {
			font-size: 2rem !important;
		}
	}

	.hero-subtitle {
		font-size: 1.4rem;
		font-weight: 500;
		max-width: 90dvw;
		text-align: center;
	}

	@media (max-width: 550px) {
		.hero-subtitle {
			font-weight: 400;
			font-size: 1.2rem;
		}
	}

	.badges {
		display: flex;
		flex-direction: row;
		gap: 20px;
	}

	h2 {
		color: var(--foreground);
		font-size: 3rem;
		font-weight: 600;
		margin-bottom: 30px;
		max-width: 100%;
	}

	.featuresContainer {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 60px;
		width: 100%;
		margin-inline: auto;
		box-sizing: border-box;
		padding-inline: 24px;
	}

	.featuresContainer > * {
		min-width: 0;
	}

	@media (max-width: 1400px) {
		.featuresContainer {
			grid-template-columns: minmax(0, 1fr);
			gap: 40px;
			justify-items: center;

			padding-inline: 20px;
		}

		.featuresContainer > div {
			max-width: 95%;
		}
	}

	.videoOverviewSection {
		display: flex;
		flex-direction: row;
		justify-content: center;
	}

	.softwareVideoOverview {
		width: 80dvw;
		border-radius: 30px;
	}

	.softwareVideoOverview:fullscreen {
		border-radius: 0;
	}

	.comparaisonSection {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.comparaisonSection h2 {
		align-items: flex-start;
	}

	.faqSection {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.faqSection p {
		color: var(--foreground-alt);
		max-width: 550px;
		align-self: center;
		text-align: center;
		margin-bottom: 20px;
	}
</style>
