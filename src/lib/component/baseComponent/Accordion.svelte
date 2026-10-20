<script>
	import { Accordion } from 'bits-ui';
	import Icon from './Icon.svelte';
	import { pathDb } from '$lib/icons/pathdb';

	const { items } = $props();

	// Items is of the following format : [{value<unique identifier>, title<str>, content<str>}]
</script>

<Accordion.Root class="w-full sm:max-w-[70%]" type="multiple">
	{#each items as item (item.value)}
		<Accordion.Item
			value={item.value}
			class="group border-b px-1.5"
			style="border-color: var(--border-alt)"
		>
			<Accordion.Header>
				<Accordion.Trigger
					class="flex w-full flex-1 items-center justify-between py-5 text-[15px] font-medium transition-all select-none [&[data-state=open]>span>svg]:rotate-180"
				>
					<span class="w-full text-left" style="color: var(--foreground)">
						{item.title}
					</span>
					<span
						class="inline-flex size-8 items-center justify-center rounded-[7px] bg-transparent hover:bg-white/10"
					>
						<Icon path={pathDb.caretDown} size="18" style="transition: all 0.2s ease;" />
					</span>
				</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Content
				class="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm tracking-[-0.01em]"
			>
				<div class="pb-[25px]" style="color: var(--foreground-alt)">
					{item.content}
				</div>
			</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
