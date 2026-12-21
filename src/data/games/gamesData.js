import gamesLogo from '../../assets/logo_games.webp'
import bloodborneImage from '../../assets/FC-Bloodborne.webp'
import minecraftImage from '../../assets/FC-Minecraft.webp'
import highOnLifeimage from '../../assets/FC-HighOnLife.webp'
import gtaVIImage from '../../assets/FC-GTAVI.webp'
import hkImage from '../../assets/FC-HK.webp'
import zmmImage from '../../assets/FC-ZMM.webp'
import haloOneImage from '../../assets/FC - halo 1.webp'
import haloInfiniteImage from '../../assets/FC- Halo infinite.webp'
import needForSpeedPaybackImage from '../../assets/FC- need for speed payback.webp'
import poppyPlaytimeImage from '../../assets/FC- Poppy playtime.webp'
import subnauticaImage from '../../assets/FC- Subnautica.webp'
import blasphemousImage from '../../assets/FC-Blasphemous.webp'
import castleCrashersImage from '../../assets/FC-Castle crashers.webp'
import brawlhallaImage from '../../assets/FC-Brawlhalla.webp'
import amongUsImage from '../../assets/FC-Among us.webp'
import simsImage from '../../assets/FC- sims.webp'
import rvThereYetImage from '../../assets/FC- Rv there yet.webp'
import peakImage from '../../assets/FC- Peak.webp'
import monsterHunterWorldImage from '../../assets/FC- monster hunter world.webp'
import mecchaChameleonImage from '../../assets/FC- Meccha chameleon.webp'
import marvelRivalsImage from '../../assets/FC- Marvel rivals.webp'
import mageArenaImage from '../../assets/FC- Mage arena.webp'
import left4Dead2Image from '../../assets/FC- left4dead2.webp'
import geometryDashImage from '../../assets/FC- Geometry dash.webp'
import gangBeastsImage from '../../assets/FC- Gang beasts.webp'
import fallGuysImage from '../../assets/FC- Fall guys.webp'
import destinyImage from '../../assets/FC- destiny.webp'
import deadIslandImage from '../../assets/FC- Dead island.webp'
import dyingLightImage from '../../assets/FC- Cying light.webp'
import bloonsTD6Image from '../../assets/FC- Bloons td 6.webp'
import jumpKingImage from '../../assets/FC - Jump King.webp'

const haloCombatEvolvedGame = {
  slug: 'halo-combat-evolved',
  title: 'Halo: Combat Evolved',
  detail: 'A sci-fi adventure on a mysterious ring world',
  description: 'Explore a mysterious ring world in this classic sci-fi shooter.',
  accent: 'cyan',
  image: haloOneImage,
  imageAlt: 'Halo: Combat Evolved artwork',
}

const haloInfiniteGame = {
  slug: 'halo-infinite',
  title: 'Halo Infinite',
  detail: 'A new journey across a vast ring world',
  description: 'Continue Master Chief’s story on the ring world of Zeta Halo.',
  accent: 'cyan',
  image: haloInfiniteImage,
  imageAlt: 'Halo Infinite artwork',
}

const needForSpeedPaybackGame = {
  slug: 'need-for-speed-payback',
  title: 'Need for Speed Payback',
  detail: 'Street racing, custom cars, and action',
  description: 'Race through Fortune Valley and build a car for every event.',
  accent: 'peach',
  image: needForSpeedPaybackImage,
  imageAlt: 'Need for Speed Payback artwork',
}

const poppyPlaytimeGame = {
  slug: 'poppy-playtime',
  title: 'Poppy Playtime',
  detail: 'Explore an abandoned toy factory',
  description: 'Solve puzzles and uncover the story of Playtime Co.',
  accent: 'lilac',
  image: poppyPlaytimeImage,
  imageAlt: 'Poppy Playtime artwork',
}

const subnauticaGame = {
  slug: 'subnautica',
  title: 'Subnautica',
  detail: 'Explore and survive on an ocean planet',
  description: 'Explore an alien ocean and craft the tools you need to survive.',
  accent: 'cyan',
  image: subnauticaImage,
  imageAlt: 'Subnautica artwork',
}

const blasphemousGame = {
  slug: 'blasphemous',
  title: 'Blasphemous',
  detail: 'A dark journey through Cvstodia',
  description: 'Explore Cvstodia and fight through a cursed, non-linear world.',
  accent: 'lilac',
  image: blasphemousImage,
  imageAlt: 'Blasphemous artwork',
}

const additionalGames = [
  {
    slug: 'castle-crashers',
    title: 'Castle Crashers',
    detail: 'A colorful co-op adventure with knights and silly battles',
    description: 'Team up, fight quirky enemies, and rescue the princesses.',
    genre: 'Action / Beat ’em up',
    accent: 'peach',
    image: castleCrashersImage,
    imageAlt: 'Castle Crashers artwork',
  },
  {
    slug: 'brawlhalla',
    title: 'Brawlhalla',
    detail: 'Fast platform battles with a roster of fighters',
    description: 'Choose a legend and battle in a colorful platform fighter.',
    genre: 'Platform fighter',
    accent: 'cyan',
    image: brawlhallaImage,
    imageAlt: 'Brawlhalla artwork',
  },
  {
    slug: 'among-us',
    title: 'Among Us',
    detail: 'Teamwork, tasks, and finding the impostor',
    description: 'Work together on tasks and try to spot the impostor.',
    genre: 'Social deduction',
    accent: 'lilac',
    image: amongUsImage,
    imageAlt: 'Among Us artwork',
  },
  {
    slug: 'the-sims',
    title: 'The Sims',
    detail: 'Create characters, homes, and everyday stories',
    description: 'Build homes, create stories, and guide everyday lives.',
    genre: 'Life simulation',
    accent: 'mint',
    image: simsImage,
    imageAlt: 'The Sims artwork',
  },
  {
    slug: 'rv-there-yet',
    title: 'RV There Yet?',
    detail: 'A chaotic road trip with friends',
    description: 'Work together to make it home through a tricky road trip.',
    genre: 'Co-op / Adventure',
    accent: 'peach',
    image: rvThereYetImage,
    imageAlt: 'RV There Yet? artwork',
  },
  {
    slug: 'peak',
    title: 'PEAK',
    detail: 'Climb a dangerous mountain with your friends',
    description: 'Team up, climb, and help each other reach the summit.',
    genre: 'Co-op / Climbing',
    accent: 'cyan',
    image: peakImage,
    imageAlt: 'PEAK artwork',
  },
  {
    slug: 'monster-hunter-world',
    title: 'Monster Hunter: World',
    detail: 'Track monsters and prepare for each hunt',
    description: 'Hunt giant monsters and use your rewards to craft better gear.',
    genre: 'Action / RPG',
    accent: 'peach',
    image: monsterHunterWorldImage,
    imageAlt: 'Monster Hunter: World artwork',
  },
  {
    slug: 'meccha-chameleon',
    title: 'Meccha Chameleon',
    detail: 'A playful game of hide-and-seek',
    description: 'Blend into the stage by matching its colors and patterns.',
    genre: 'Party / Hide-and-seek',
    accent: 'mint',
    image: mecchaChameleonImage,
    imageAlt: 'Meccha Chameleon artwork',
  },
  {
    slug: 'marvel-rivals',
    title: 'Marvel Rivals',
    detail: 'Team battles with Marvel heroes and villains',
    description: 'Build a team and battle in a changing superhero world.',
    genre: 'Team shooter',
    accent: 'lilac',
    image: marvelRivalsImage,
    imageAlt: 'Marvel Rivals artwork',
  },
  {
    slug: 'mage-arena',
    title: 'Mage Arena',
    detail: 'Magic and team battles in an arena',
    description: 'Use spells and teamwork to take on rival players.',
    genre: 'Action / Multiplayer',
    accent: 'cyan',
    image: mageArenaImage,
    imageAlt: 'Mage Arena artwork',
  },
  {
    slug: 'left-4-dead-2',
    title: 'Left 4 Dead 2',
    detail: 'Co-op survival against infected hordes',
    description: 'Team up with survivors and fight through zombie-filled campaigns.',
    genre: 'Co-op / Shooter',
    accent: 'peach',
    image: left4Dead2Image,
    imageAlt: 'Left 4 Dead 2 artwork',
  },
  {
    slug: 'geometry-dash',
    title: 'Geometry Dash',
    detail: 'Rhythm and precise jumps',
    description: 'Jump and time every move to the rhythm.',
    genre: 'Rhythm / Platformer',
    accent: 'lilac',
    image: geometryDashImage,
    imageAlt: 'Geometry Dash artwork',
  },
  {
    slug: 'gang-beasts',
    title: 'Gang Beasts',
    detail: 'Wobbly characters and chaotic brawls',
    description: 'Brawl with friends using wobbly characters and physics-based controls.',
    genre: 'Party / Brawler',
    accent: 'mint',
    image: gangBeastsImage,
    imageAlt: 'Gang Beasts artwork',
  },
  {
    slug: 'fall-guys',
    title: 'Fall Guys',
    detail: 'Colorful obstacle courses and party rounds',
    description: 'Race through silly rounds and try to reach the crown.',
    genre: 'Party / Platformer',
    accent: 'peach',
    image: fallGuysImage,
    imageAlt: 'Fall Guys artwork',
  },
  {
    slug: 'destiny',
    title: 'Destiny',
    detail: 'Explore the stars and take on missions',
    description: 'Travel between worlds and face enemies across the solar system.',
    genre: 'Sci-fi / Shooter',
    accent: 'cyan',
    image: destinyImage,
    imageAlt: 'Destiny artwork',
  },
  {
    slug: 'dead-island',
    title: 'Dead Island',
    detail: 'Survive a zombie outbreak on an island',
    description: 'Search for a way through a tropical island overrun by zombies.',
    genre: 'Action / Survival',
    accent: 'lilac',
    image: deadIslandImage,
    imageAlt: 'Dead Island artwork',
  },
  {
    slug: 'dying-light',
    title: 'Dying Light',
    detail: 'Parkour and survival in an infected city',
    description: 'Move across a dangerous city and try to survive its infected.',
    genre: 'Action / Survival horror',
    accent: 'peach',
    image: dyingLightImage,
    imageAlt: 'Dying Light artwork',
  },
  {
    slug: 'bloons-td-6',
    title: 'Bloons TD 6',
    detail: 'Build a defense against waves of bloons',
    description: 'Choose monkeys and upgrades to defend the path from bloons.',
    genre: 'Tower defense',
    accent: 'mint',
    image: bloonsTD6Image,
    imageAlt: 'Bloons TD 6 artwork',
  },
  {
    slug: 'jump-king',
    title: 'Jump King',
    detail: 'A punishing climb made of careful jumps',
    description: 'Make precise jumps on a challenging climb toward the top.',
    genre: 'Platformer',
    accent: 'cyan',
    image: jumpKingImage,
    imageAlt: 'Jump King artwork',
  },
]

export const games = [
  {
    slug: 'hk',
    title: 'Hollow Knight',
    detail: 'Exploration and mystery',
    accent: 'lilac',
    image: hkImage,
    imageAlt: 'Hollow Knight artwork',
  },
  {
    slug: 'zmm',
    title: 'Zelda: Majora\'s Mask',
    detail: 'Adventures that inspire',
    accent: 'mint',
    image: zmmImage,
    imageAlt: 'Zelda: Majora\'s Mask artwork',
  },
  {
    slug: 'minecraft',
    title: 'Minecraft',
    detail: 'Create without limits',
    accent: 'peach',
    image: minecraftImage,
    imageAlt: 'Minecraft artwork',
  },
  {
    slug: 'gta-vi',
    title: 'Grand Theft Auto VI',
    detail: 'The game of the century',
    accent: 'peach',
    image: gtaVIImage,
    imageAlt: 'General illustration of Grand Theft Auto VI',
  },
    {
    slug: 'high-on-life',
    title: 'High on Life',
    detail: 'A wild adventure full of humor',
    accent: 'mint',
    image: highOnLifeimage,
    imageAlt: 'High on Life artwork',
  },
  {
    slug: 'bloodborne',
    title: 'Bloodborne',
    detail: 'A hunt through the streets of Yharnam',
    accent: 'lilac',
    image: bloodborneImage,
    imageAlt: 'Bloodborne artwork',
  },
  haloCombatEvolvedGame,
  haloInfiniteGame,
  needForSpeedPaybackGame,
  poppyPlaytimeGame,
  subnauticaGame,
  blasphemousGame,
  ...additionalGames,
]

export const highOnLifeCard = {
  slug: 'high-on-life',
  image: highOnLifeimage,
  imageAlt: 'High On Life artwork',
  title: 'High on Life',
  description: 'A great game—completely wild, but a lot of fun.',
}

export const bloodborneFeatured = {
  slug: 'bloodborne',
  image: bloodborneImage,
  imageAlt: 'Featured Bloodborne artwork',
  title: 'Bloodborne',
  description: 'The featured card gives you more room to explain why this game is special to you.',
  genre: 'Action / RPG',
}

export const minecraftFeatured = {
  slug: 'minecraft',
  image: minecraftImage,
  imageAlt: 'Minecraft artwork',
  title: 'Minecraft',
  description: 'One of my favorite childhood games, filled with so many great memories...',
  genre: 'Sandbox / Adventure',
}

export const gtaViCardFeatured = {
  slug: 'gta-vi',
  image: gtaVIImage,
  imageAlt: 'Grand Theft Auto VI artwork',
  title: 'Grand Theft Auto VI',
  description: 'The game of the century',
  genre: 'Action / Adventure',
}

export const hkCardFeatured = {
  slug: 'hk',
  image: hkImage,
  imageAlt: 'Hollow Knight artwork',
  title: 'Hollow Knight',
  description: 'A mysterious and atmospheric exploration game',
  genre: 'Action / Exploration',
}

export const zmmCardFeatured = {
  slug: 'zmm',
  image: zmmImage,
  imageAlt: 'Zelda: Majora\'s Mask artwork',
  title: 'Zelda: Majora\'s Mask',
  description: 'A unique and immersive adventure in the Zelda series',
  genre: 'Action / Exploration',
}

export const recommendedGames = [
  bloodborneFeatured,
  minecraftFeatured,
  gtaViCardFeatured,
  hkCardFeatured,
  zmmCardFeatured,
]

export const playedGames = [
  highOnLifeCard,
  haloCombatEvolvedGame,
  haloInfiniteGame,
  needForSpeedPaybackGame,
  poppyPlaytimeGame,
  subnauticaGame,
  blasphemousGame,
  ...additionalGames,
]
