<script>
	import { goto } from '$app/navigation';
	import Badge from '$lib/component/baseComponent/Badge.svelte';
	import Button from '$lib/component/baseComponent/Button.svelte';
	import FaqAccordion from '$lib/component/FaqAccordion.svelte';
	import FeatureItem from '$lib/component/FeatureItem.svelte';
	import RoundedButton from '$lib/component/RoundedButton.svelte';
	import SolutionsComparativeTable from '$lib/component/SolutionsComparativeTable.svelte';
	import { pathDb } from '$lib/icons/pathdb';
</script>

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
			NOM DU LOGICIEL vous permet de créer des serveurs minecraft hébergés sur votre propre pc
			gratuitement, sans publicités, sans abonnement et sans file d'attente.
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
		<h2 class="featureTitle">Choisir NOM LOGICIEL</h2>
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
					description="NOM DU LOGICIEL rend la création et la gestion de vos serveurs simple. Modifiez les paramètres de votre serveur en un clic et ne vous souciez plus des problèmes de compatiblité."
				/>
			</div>
			<div class="item3">
				<FeatureItem
					title="Accès distant"
					icon={pathDb.network}
					description="NOM DU LOGICIEL vous propose de rendre vos serveurs accessibles aisément et gratuitement via une URL personnalisée  (monserver.selv.gg). Partagez vos serveurs avec vos amis en 1 clic!"
				/>
			</div>
			<div class="item4">
				<FeatureItem
					title="Sécurité"
					icon={pathDb.shield}
					description="NOM DU LOGICIEL n'ouvre aucun port sur votre réseau internet. Les données de vos serveurs sont transmises de manière sécurisée par nos serveurs et votre adresse IP n'est jamais visible par vos joueurs."
				/>
			</div>
			<div class="item5">
				<FeatureItem
					title="Open-source"
					icon={pathDb.openLock}
					description="Le code de NOM DU LOGICIEL est accesible à tous pour garantir sa sécurité et sa gratuité. Le logiciel est par ailleurs disponible sur Windows et Linux. "
				/>
			</div>
			<div class="item5">
				<FeatureItem
					title="Légèreté"
					icon={pathDb.wind}
					description="NOM DU LOGICIEL est construit sur des technologies légères qui consomment peu de la puissance de votre machine pour dédier un maximum de ses capacité à vos serveurs."
				/>
			</div>
		</div>
		<div class="h-50"></div>
	</section>
	<section class="comparaisonSection">
		<h2>Pourquoi Selv?</h2>
		<SolutionsComparativeTable />
	</section>
	<section class="faqSection">
		<h2>FAQ</h2>
		<p>
			Les réponses aux questions que vous pourriez avoir sur le service. Si vous avez une interrogation dont la réponse n'est pas présente ici, n'hésitez pas à la poser sur le discord!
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
	}

	.hero {
		font-size: 4.5rem;
		font-weight: 600;
		max-width: 95%;
		text-align: center;
	}

	.hero-subtitle {
		font-size: 1.4rem;
		font-weight: 500;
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
	}

	.featuresContainer {
		height: 500px;
		width: 100%;
		box-sizing: border-box;
		gap: 100px;
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: 1fr 1fr;
	}

	.videoOverviewSection {
		display: flex;
		flex-direction: row;
		justify-content: center;
	}

	.softwareVideoOverview {
		width: 80%;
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

	.faqSection{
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
