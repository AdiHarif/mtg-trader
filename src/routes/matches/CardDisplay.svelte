
<script>
    let {match} = $props();
</script>



<div class="flex space-x-8 card p-4 bg-surface-500 {match.kind === 'exact' ? 'preset-outlined-success-500' : 'preset-outlined-warning-500'}">
    <img src="https://api.scryfall.com/cards/named?exact={match.name}&set={match.wishlistVersion.edition}&format=image" alt="{match.name}" class="bg-transparent max-w-xs"/>
    <img src="https://api.scryfall.com/cards/named?exact={match.name}&set={match.stockVersion.edition}&format=image" alt="{match.name}" class="bg-transparent max-w-xs"/>
</div>
