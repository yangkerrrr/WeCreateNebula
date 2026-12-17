ServerEvents.recipes(event => {
    // 3x3 Crafting Table Recipe
    event.shaped(
        Item.of('minecraft:coal_block', 1), // Result
        [
            'CCC',
            'CCC',
            'CCC'
        ],
        {
            C: 'minecraft:charcoal' // The ingredient
        }
    )

    // Optional: Add a shapeless version if you prefer (9 charcoal anywhere)
    // event.shapeless('minecraft:coal_block', ['9x minecraft:charcoal'])
})
