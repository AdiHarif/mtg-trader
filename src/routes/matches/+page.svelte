

<script>
    import { page } from '$app/state';
    import { onMount } from 'svelte';
	import CardDisplay from './CardDisplay.svelte';

    let matchListPromise = new Promise(() => {});
    onMount(() => {
        const wishlistUrl = page.url.searchParams.get('wishlist');
        const stockUrl = page.url.searchParams.get('stock');

        matchListPromise = fetch(`/api/matches?wishlist=${wishlistUrl}&stock=${stockUrl}`)
            .then(response => response.json())
    });
</script>


<h1 class="text-3xl font-bold text-center my-8 text-primary-500">Matches:</h1>

<div class="flex flex-wrap gap-4 justify-center">
{#await matchListPromise then matchList}
    {#each matchList as match}
        <CardDisplay {match} />
    {/each}
{/await}
</div>
