<script>
	import { goto } from '$app/navigation';
	import Button from './baseComponent/Button.svelte';
	import NavBarButton from './NavBarButton.svelte';
	import RoundedButton from './RoundedButton.svelte';
</script>

<div class="component">
	<div class="left">
		<span>LOGO</span>
		<div class="buttons">
            <NavBarButton onclick={() => goto("/")}>Présentation</NavBarButton>
            <NavBarButton>Documentation</NavBarButton>
            <NavBarButton>Support</NavBarButton>
		</div>
	</div>
	<div class="right">
		<RoundedButton onclick={() => goto("/downloads")}>Téléchargement</RoundedButton>
	</div>
</div>

<style>
	.component {
		height: 75px;
		width: 100%;
		background-color: var(--background-light);
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		padding: 0 250px;
		box-sizing: border-box;
	}

	span {
		color: #ddd;
	}

    .left,
    .right{
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
    }

    .left{
        gap: 100px;
    }

    .buttons {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
    }
</style>
