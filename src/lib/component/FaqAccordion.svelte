<script>
	import Accordion from './baseComponent/Accordion.svelte';

	const items = [
		{
			value: '1',
			title: 'Le logiciel est il vraiment gratuit?',
			content:
				"Oui, Selv est complètement gratuit à utiliser et le restera. Il n'existe aucun plan payant ou abonnement premium."
		},
		{
			value: '2',
			title: 'Puis-je créer des serveurs Java/Bedrock?',
			content:
				'Le fonctionnement de la connexion aux serveurs de Minecraft Bedrock est très différente de celle de Minecraft Java et son fonctionnement ne nous permet pas de rendre les serveurs java/bedrocks accessibles par une IP personnalisée. Plusieurs options sont cependant envisagées et une telle fonctionnalité sera probablement mise en place plus tard.'
		},
		{
			value: '3',
			title: 'Mes serveurs peuvent ils accepter les joueurs crackés?',
			content:
				'Absolument! Vous pouvez accepter les joueurs crackés en un clic dans les paramètres de votre serveur.'
		},
		{
			value: '4',
			title: 'Les joueurs doivent-ils installer quelque chose?',
			content:
				"Non, la connexion au serveur fonctionne comme avec n\importe quel autre serveur. Les joueurs n'ont qu'à entrer l'adresse indiquée dans le panel administrateur de l'hébergeur dans Minecraft pour se connecter!"
		},
		{
			value: '5',
			title: 'Mon pc doit il rester allumé?',
			content:
				"Oui, Selv ne gère que la transmission des données des joueurs externes vers votre pc : Le serveur Minecraft en lui même tourne sur votre machine. Si vous l'éteignez, le serveur devient inaccessible."
		},
		{
			value: '6',
			title:
				'Les hébergeurs gratuits ferment souvent peu de temps après leur création, pourquoi Selv ne le ferait il pas?',
			content:
				"La fermeture des hébergeurs gratuits est généralement dûe à un nombre d'utilisateurs trop élevé : La location de serveurs coûte cher et, comme Minecraft consomme beaucoup de RAM, il est difficile de répondre à une demande à grande échelle. Selv suit un principe différent : Les serveurs Minecraft ne tournent pas sur nos serveurs mais sur votre PC. Nos serveurs s'occupent uniquement de la connexion entre les joueurs externes et votre serveur et vous donne une interface de gestion simplifiée. Ce transfert de données est très léger et nous permet de soutenir un grand nombre de joueurs pour une quantité de RAM faible."
		},
		{
			value: '7',
			title: "Je n'ai pas de PC/pas assez de RAM, puis-je jouer avec mes amis?",
			content:
				"Le principe de fonctionnement de Selv nécessite en effet un PC avec suffisament de RAM, mais ce principe fut choisi en partant du principe que, dans un groupe d'amis voulant jouer ensemble, il y a généralement quelqu'un qui a suffisamment de RAM pour héberger le serveur. Si ce n'est pas le cas, nous vous invitons à vous diriger vers des hébergeurs externes."
		}
	];
</script>

<Accordion {items} />
