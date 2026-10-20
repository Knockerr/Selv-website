<script>
	import ComparativeTable from './baseComponent/ComparativeTable.svelte';

	const characteristics = [
		'Gratuité',
		'Adresse de connexion',
		'Données sur son propre pc',
		'Interface de gestion'
	];

	const tableContent = [
		{
			name: 'Selv',
			items: [1, 1, 1, 1]
		},
		{
			name: 'Hébergement chez soi',
			items: [1, 0, 1, 0]
		},
		{
			name: 'Serveur externe',
			items: [0, 1, 0, 1]
		},
		{
			name: 'Aternos',
			items: [1, 1, 0, 1]
		}
	];
</script>

<ComparativeTable {characteristics} content={tableContent} style="max-width: 70%" />
