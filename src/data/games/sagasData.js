import sagaImage from '../../assets/FC-HK-HKS.webp'
import haloSagaImage from '../../assets/FC- Halo infinite.webp'
import needForSpeedSagaImage from '../../assets/FC- need for speed payback.webp'
import poppyPlaytimeSagaImage from '../../assets/FC- Poppy playtime.webp'
import subnauticaSagaImage from '../../assets/FC- Subnautica.webp'
import blasphemousSagaImage from '../../assets/FC-Blasphemous.webp'

export const sagas = [
    {
        slug: 'hollow-knight',
        title: 'Hollow Knight Saga',
        intro: 'An unforgettable adventure filled with gods and the Void. As you dig deeper into the story, you uncover the secrets of two kingdoms, each full of small details and rich history.',
        image: sagaImage,
        imageAlt: 'Hollow Knight and Hollow Knight: Silksong artwork',
        games: [
            {title: 'Hollow Knight', slug: 'hk'},
            {title: 'Hollow Knight: Silksong', slug: 'hks'},
        ],
    },
    {
        slug: 'halo',
        title: 'Halo Saga',
        intro: 'Follow Master Chief through a science-fiction story of exploration, danger, and humanity’s fight for survival.',
        image: haloSagaImage,
        imageAlt: 'Halo Infinite artwork',
        games: [
            {title: 'Halo: Combat Evolved', slug: 'halo-combat-evolved'},
            {title: 'Halo Infinite', slug: 'halo-infinite'},
        ],
    },
    {
        slug: 'need-for-speed',
        title: 'Need for Speed Saga',
        intro: 'Fast races, custom cars, and high-stakes driving adventures define this series.',
        image: needForSpeedSagaImage,
        imageAlt: 'Need for Speed Payback artwork',
        games: [
            {title: 'Need for Speed Payback', slug: 'need-for-speed-payback'},
        ],
    },
    {
        slug: 'poppy-playtime',
        title: 'Poppy Playtime',
        intro: 'Return to an abandoned toy factory, solve puzzles, and uncover the story hidden inside.',
        image: poppyPlaytimeSagaImage,
        imageAlt: 'Poppy Playtime artwork',
        games: [
            {title: 'Poppy Playtime', slug: 'poppy-playtime'},
        ],
    },
    {
        slug: 'subnautica',
        title: 'Subnautica',
        intro: 'Explore an alien ocean, search its depths, and find a way to survive.',
        image: subnauticaSagaImage,
        imageAlt: 'Subnautica artwork',
        games: [
            {title: 'Subnautica', slug: 'subnautica'},
        ],
    },
    {
        slug: 'blasphemous',
        title: 'Blasphemous',
        intro: 'Travel through the dark world of Cvstodia and face its mysteries and challenging fights.',
        image: blasphemousSagaImage,
        imageAlt: 'Blasphemous artwork',
        games: [
            {title: 'Blasphemous', slug: 'blasphemous'},
        ],
    },
]
