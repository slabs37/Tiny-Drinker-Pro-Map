import * as rm from "https://deno.land/x/remapper@4.2.3/src/mod.ts"
import * as bundleInfo from '../bundleinfo.json' with { type: 'json' }

const pipeline = await rm.createPipeline({ bundleInfo })

const bundle = rm.loadBundle(bundleInfo)
const materials = bundle.materials
const prefabs = bundle.prefabs

// ----------- { SCRIPT } -----------

async function doMap(file: rm.DIFFICULTY_NAME) {
    const map = await rm.readDifficultyV3(pipeline, file)

    map.difficultyInfo.requirements = [
        'Chroma',
        'Noodle Extensions',
        'Vivify',
    ]
    rm.environmentRemoval(map, ['Environment', 'GameCore'])

    map.difficultyInfo.settingsSetter = {
        graphics: {},
        chroma: {
            disableEnvironmentEnhancements: false,
        },
        playerOptions: {},
        modifiers: {},
        colors: {},
        environments: {},
    }
	
    const Between = prefabs.betweenlevels.instantiate(map, 0)
	const level1 = prefabs.level1.instantiate(map, 0)
	const level2 = prefabs.level2.instantiate(map, 0)
	const clark = prefabs.clark.instantiate(map, 0)

    rm.assignObjectPrefab(map, {
        saber: {
            type: 'Right',
            asset: prefabs.rightcan.path,
            trailAsset: materials['notrail'].path,
        }
    })


}

await Promise.all([
    doMap('ExpertPlusStandard')
])

// ----------- { OUTPUT } -----------

pipeline.export({
    outputDirectory: '../OutputMaps/Tiny Drinker Pro'
})
