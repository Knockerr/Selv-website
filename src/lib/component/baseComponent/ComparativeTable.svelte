<script>
	import { pathDb } from '$lib/icons/pathdb';
	import Icon from './Icon.svelte';
	import Table from './Table.svelte';

	const { characteristics = [], content = [], ...other} = $props();
	// Characteristic is an array of the different characteristic displayed on the left
	// content is of the following format: [{colName<str>, items<array>}] where items
	//  is an array of 0s and 1s (0=feature not present, 1=present)

	const allNames = $derived(['', ...content.map((item) => item.name)]);
	const range = (array) => [...Array(array.length).keys()];
</script>

<Table {...other}>
	<thead>
		<tr>
			{#each allNames as name}
				<td>{name}</td>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each range(characteristics) as charIndex}
			<tr>
				<td>{characteristics[charIndex]}</td>
				{#each content.map((item) => item.items[charIndex]) as char}
					<td>
						<div class="valueCase">
							{#if char}
								<Icon path={pathDb.check} size="20" />
							{:else}
								<Icon path={pathDb.cross} size="20" />
							{/if}
						</div>
					</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</Table>

<style>
	.valueCase {
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
