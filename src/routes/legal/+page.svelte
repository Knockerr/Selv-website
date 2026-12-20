<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<h1>Mentions légales</h1>

	<section>
		<h2>Éditeur du site</h2>
		<p>
			Ce site est édité à titre non professionnel dans le cadre du projet Selv.
			<br />
			L'éditeur a communiqué ses informations d'identification à son hébergeur conformément aux dispositions
			applicables. <br />
			Pour toute demande concernant le site ou le projet, vous pouvez contacter :
			<br />
			<strong>E-mail :</strong> knocker.pro@proton.me
		</p>
	</section>

	<section>
		<h2>Hébergement</h2>

		<p>
			Le site est hébergé sur un serveur privé virtuel (VPS) fourni par : <br />

			<strong> OVH SAS (OVHcloud) </strong> <br />
			2 rue Kellermann 59100 Roubaix, France Site web : https://www.ovhcloud.com/ <br />
		</p>
	</section>
	<section>
		<h2>Propriété intellectuelle</h2>

		<p>
			Les conditions d'utilisation et de redistribution du logiciel présenté sur ce site sont
			définies par sa licence respective.
		</p>
	</section>
</div>

<style>
	h1,
	h2,
	p,
	strong {
		color: var(--foreground);
	}

	.page {
		display: flex;
		flex-direction: column;
		flex-wrap: wrap;
		gap: 25px;
		min-height: 100dvh;
		padding: 20px 0;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	h1 {
		font-size: 3rem;
		font-weight: 600;
	}

	h2 {
		font-size: 2rem;
		font-weight: 500;
	}
</style>
