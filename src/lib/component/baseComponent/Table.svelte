<script>
	const { width, children, ...other } = $props();
</script>

<div class="tableContainer" {...other}>
	<table>
		{@render children?.()}
	</table>
</div>

<style>
	table {
		width: 100%;
		min-width: fit-content;
		border-collapse: separate;
		border-spacing: 0;
		border: 1px solid var(--border-alt);
		border-radius: 12px;
		overflow: hidden;
		background: #111827;
		color: var(--foreground);
	}

	@media (max-width: 550px) {
		.tableContainer{
			max-width: 100% !important;
		}
	}

	.tableContainer {
		width: 95%;
		max-width: 95dvw;
		overflow-x: auto;
		border-radius: 12px;
	}

	table :global(thead) {
		background: #252e3d;
	}

	table :global(thead td),
	table :global(thead th) {
		color: #cbd5e1;
		font-weight: 600;
		font-size: 0.9rem;
	}

	table :global(td),
	table :global(th) {
		padding: 14px 18px;
		text-align: left;
	}

	table :global(tbody tr:not(:last-child) td) {
		border-bottom: 1px solid #273244;
	}

	table :global(td + td),
	table :global(th + th) {
		border-left: 1px solid #273244;
	}

	table :global(tbody tr) {
		transition: background-color 150ms ease;
	}

	table :global(tbody tr:hover) {
		background: #1c2636;
	}

	table :global(thead tr:first-child td:first-child),
	table :global(thead tr:first-child th:first-child) {
		border-top-left-radius: 11px;
	}

	table :global(thead tr:first-child td:last-child),
	table :global(thead tr:first-child th:last-child) {
		border-top-right-radius: 11px;
	}
</style>
