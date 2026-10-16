<script>
	const { title, children } = $props();
</script>

<div class="footerSection">
    <span class="title">
        {title}
    </span>
    <div class="footerSectionContent">
        {@render children?.()}
    </div>
</div>

<style>
    .footerSection {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .title{
        color: var(--foreground);
        font-size: 1.1rem;
    }

    .footerSectionContent{
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    </style>