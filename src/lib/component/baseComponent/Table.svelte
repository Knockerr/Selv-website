
<script>
	const { width, children, ...other } = $props();
</script>

<div class="tableContainer" {...other}>
	<table>
		{@render children?.()}
	</table>
</div>

<style>
	.tableContainer {
		width: 95%;
		max-width: 95dvw;
		overflow-x: auto;
		border: 1px solid #252b36;
		border-radius: 9px;
		background: #0b0f17;
	}

	@media (max-width: 550px) {
		.tableContainer {
			max-width: 100% !important;
		}
	}

	table {
		width: 100%;
		min-width: max-content;
		border-collapse: separate;
		border-spacing: 0;
		color: var(--foreground);
		font-size: 0.9rem;
	}

	table :global(thead) {
		background: #101621;
	}

	table :global(thead th),
	table :global(thead td) {
		color: #a1aab9;
		font-size: 0.82rem;
		font-weight: 600;
		letter-spacing: 0.015em;
		white-space: nowrap;
		border-bottom: 1px solid #252b36;
	}

	table :global(td),
	table :global(th) {
		padding: 11px 16px;
		text-align: left;
		white-space: nowrap;
	}

	table :global(tbody tr:not(:last-child) td) {
		border-bottom: 1px solid #1e2632;
	}

	table :global(td + td),
	table :global(th + th) {
		border-left: 1px solid #1e2632;
	}

	table :global(tbody tr) {
		background: #0b0f17;
		transition: background-color 120ms ease;
	}

	table :global(tbody tr:hover) {
		background: #141c2a;
	}

	table :global(thead tr:first-child th:first-child),
	table :global(thead tr:first-child td:first-child) {
		border-top-left-radius: 8px;
	}

	table :global(thead tr:first-child th:last-child),
	table :global(thead tr:first-child td:last-child) {
		border-top-right-radius: 8px;
	}
</style>
