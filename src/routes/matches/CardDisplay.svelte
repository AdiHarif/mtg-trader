
<script>
    let {match} = $props();
</script>



<div class="card max-w-xs p-4 preset-filled-surface-500">
    <img src="https://api.scryfall.com/cards/named?exact={match.name}&format=image" alt="{match.name}" class="bg-transparent"/>
</div>
