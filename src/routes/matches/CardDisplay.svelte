
<script>
    let {match} = $props();
</script>



<div class="flex space-x-8 card p-4 bg-surface-500 {match.kind === 'exact' ? 'preset-outlined-success-500' : 'preset-outlined-warning-500'}">
        <!-- <img src="https://api.scryfall.com/cards/named?exact={match.name}&set={match.wishlistVersion.edition}&format=image" alt="{match.name}" class="bg-transparent max-w-xs"/> -->
    <div class="relative max-w-xs">
        <img src="https://api.scryfall.com/cards/named?exact={match.name}&set={match.wishlistVersion.edition}&format=image" alt="{match.name}" class="bg-transparent rounded-2xl"/>
        {#if match.wishlistVersion.foil}
            <div class="absolute inset-0 w-full h-full bg-linear-to-br/decreasing from-indigo-500 to-teal-400 opacity-20 rounded-2xl"></div>
        {/if}
    </div>
    <div class="relative max-w-xs">
        <img src="https://api.scryfall.com/cards/named?exact={match.name}&set={match.stockVersion.edition}&format=image" alt="{match.name}" class="bg-transparent rounded-2xl"/>
        {#if match.stockVersion.foil}
            <div class="absolute inset-0 w-full h-full bg-linear-to-br/decreasing from-indigo-500 to-teal-400 opacity-20 rounded-2xl"></div>
        {/if}
    </div>
</div>
