import sagaImage from '../../assets/FC-HK-HKS.webp'
import haloSagaImage from '../../assets/FC- Halo infinite.webp'
import needForSpeedSagaImage from '../../assets/FC- need for speed payback.webp'
import poppyPlaytimeSagaImage from '../../assets/FC- Poppy playtime.webp'
import subnauticaSagaImage from '../../assets/FC- Subnautica.webp'
import blasphemousSagaImage from '../../assets/FC-Blasphemous.webp'
import callOfDutySagaImage from '../../assets/FC- call of duty black ops 2.webp'
import darkSoulsSagaImage from '../../assets/FC- dark souls 3.webp'
import gtaSagaImage from '../../assets/FC- gta v.webp'
import metroSagaImage from '../../assets/FC- metro last light.webp'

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
            {title: 'Halo 2', slug: 'halo-2'},
            {title: 'Halo 3', slug: 'halo-3'},
            {title: 'Halo Infinite', slug: 'halo-infinite'},
        ],
    },
    {
        slug: 'call-of-duty',
        title: 'Call of Duty Saga',
        intro: 'Follow the Black Ops story through tense missions, shifting alliances, and conflicts across different time periods.',
        image: callOfDutySagaImage,
        imageAlt: 'Call of Duty: Black Ops II artwork',
        games: [
            {title: 'Call of Duty: Black Ops II', slug: 'call-of-duty-black-ops-2'},
        ],
    },
    {
        slug: 'dark-souls',
        title: 'Dark Souls Saga',
        intro: 'Explore challenging worlds, uncover their histories, and face difficult enemies across Dark Souls and Elden Ring.',
        image: darkSoulsSagaImage,
        imageAlt: 'Dark Souls III artwork',
        games: [
            {title: 'Dark Souls', slug: 'dark-souls'},
            {title: 'Dark Souls II', slug: 'dark-souls-2'},
            {title: 'Dark Souls III', slug: 'dark-souls-3'},
            {title: 'Elden Ring', slug: 'elden-ring'},
        ],
    },
    {
        slug: 'gta',
        title: 'Grand Theft Auto Saga',
        intro: 'Explore open-world crime stories, memorable characters, and cities full of opportunities and trouble.',
        image: gtaSagaImage,
        imageAlt: 'Grand Theft Auto V artwork',
        games: [
            {title: 'Grand Theft Auto V', slug: 'gta-v'},
            {title: 'Grand Theft Auto VI', slug: 'gta-vi'},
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
    {
        slug: 'metro',
        title: 'Metro Saga',
        intro: 'Survive the dangers of a post-apocalyptic Moscow, from the tunnels beneath the city to the world above.',
        image: metroSagaImage,
        imageAlt: 'Metro: Last Light artwork',
        games: [
            {title: 'Metro 2033', slug: 'metro-2033'},
            {title: 'Metro: Last Light', slug: 'metro-last-light'},
        ],
    },
]
