ServerEvents.recipes(event => {
    // Assuming KubeJS GameStages is installed, you can stage an existing recipe ID
    event.forEachRecipe({ id: 'zrident:light_block' }, recipe => {
        recipe.stage('light_block_unlocked')
    })
})
