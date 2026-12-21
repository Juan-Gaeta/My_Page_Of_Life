import highOnLifeImage from '../../assets/FC-HighOnLife.webp'
import bloodborneImage from '../../assets/FC-Bloodborne.webp'
import minecraftImage from '../../assets/FC-Minecraft.webp'
import gtaVIImage from '../../assets/FC-GTAVI.webp'
import hkImage from '../../assets/FC-HK.webp'
import zmmImage from '../../assets/FC-ZMM.webp'
import haloOneImage from '../../assets/FC - halo 1.webp'
import haloInfiniteImage from '../../assets/FC- Halo infinite.webp'
import needForSpeedPaybackImage from '../../assets/FC- need for speed payback.webp'
import poppyPlaytimeImage from '../../assets/FC- Poppy playtime.webp'
import subnauticaImage from '../../assets/FC- Subnautica.webp'
import blasphemousImage from '../../assets/FC-Blasphemous.webp'
import { games } from './gamesData'

// These sample reviews preview the layout; replace them with your own stories.
export const gameDetails = [
  {
    slug: 'high-on-life',
    title: 'High on Life',
    image: highOnLifeImage,
    imageAlt: 'High on Life artwork from my collection',
    genre: 'Action / Adventure',
    accent: 'cyan',
    tags: ['Absurd humor', 'Strange worlds', 'Action'],
    lead: 'Some games pull you in with action and keep you playing because you never know what kind of madness is coming next. This is where I would keep a little journal of that journey.',
    quote: 'Sometimes the best plan is to go along with the absurdity.',
    imagePosition: 'center 1%',
    sections: [
      {
        title: 'First impressions',
        text: 'From the way the characters talk to the strange places you visit, everything invites you to relax and embrace the chaos. Here I would write about what first made me laugh and how those opening hours felt.',
      },
      {
        title: 'What I will remember from the journey',
        text: 'More than just making progress, I want to remember the small details: an unexpected conversation, a strange corner, or a situation that got completely out of control. Those details would be the heart of my review.',
      },
      {
        title: 'Would I play it again?',
        text: 'This is where I would share my conclusion: what I enjoyed most and what did not quite work for me. There is no universal answer here, just how this game felt to me.',
      },
    ],
  },
  {
    slug: 'bloodborne',
    title: 'Bloodborne',
    image: bloodborneImage,
    imageAlt: 'Bloodborne artwork from my collection',
    genre: 'Action / RPG',
    accent: 'lilac',
    tags: ['Atmosphere', 'Exploration', 'Challenge'],
    favoriteNote: 'Use this space to explain why Bloodborne has a special place in your collection: a fight, its atmosphere, or a memory that still stays with you.',
    lead: 'A city that unsettles you before you take your first step. This sample review leaves room to describe how fear slowly turns into curiosity and the desire to keep going.',
    quote: 'That moment when you stop running and decide to try one more time.',
    imagePosition: 'center 5%',
    sections: [
      {
        title: 'A city that stays with you',
        text: 'The architecture, the sounds, and the things you can barely make out can tell a story just as well as a conversation. Here I would describe my first impression of Yharnam and the details that made me stop and look.',
      },
      {
        title: 'Learning to keep trying',
        text: 'This section is for a story of my own: the encounter that became difficult, what I learned with each attempt, and how it felt to finally win. A personal experience says much more than a list of features.',
      },
      {
        title: 'What stays with you afterward',
        text: 'Was it the mystery, a place, or the satisfaction of pushing forward? I would close my review with what I remember most and why I would recommend this experience.',
      },
    ],
  },
  {
    slug: 'minecraft',
    title: 'Minecraft',
    image: minecraftImage,
    imageAlt: 'Minecraft build from my collection',
    genre: 'Sandbox / Adventure',
    accent: 'mint',
    tags: ['Creativity', 'Exploration', 'At your own pace'],
    favoriteNote: 'This space can hold your first world, a build with friends, or the story of why you keep coming back. Screenshots and memories belong here too.',
    lead: 'An empty world is never truly empty: it can be the start of a home, an adventure, or a story with friends. This is where I would begin telling my Minecraft story.',
    quote: 'Sometimes a simple little house ends up holding so many memories.',
    sections: [
      {
        title: 'The beginning of a world',
        text: 'Here I would tell how a special game began: where I built my first shelter, what I wanted to create, and how that small plan became something much bigger.',
      },
      {
        title: 'Creating is part of playing',
        text: 'The goal does not always have to be reaching the finish line. This is where I would share a build, explain where the idea came from, and remember the changes it went through before it looked the way I imagined.',
      },
      {
        title: 'Why I keep coming back',
        text: 'Maybe it is an unfinished world, a new idea, or time spent with someone. Here I would share my personal conclusion and the memories that give this game its own place in my collection.',
      },
    ],
  },
  {
    slug: 'hk',
    title: 'Hollow Knight',
    image: hkImage,
    imageAlt: 'Hollow Knight artwork',
    genre: 'Action / Exploration',
    accent: 'lilac',
    tags: ['Discovery', 'Mystery', 'Atmosphere'],
    lead: 'An unknown path, a distant sound, and the curiosity to find out what is waiting on the other side. This review is about getting lost and enjoying the discoveries along the way.',
    quote: 'Losing your way can also help you find something special.',
    imagePosition: 'center 30%',
    sections: [
      {
        title: 'Following your curiosity',
        text: 'Here I would share what caught my attention in Hallownest and what it felt like to find its first secrets. Rather than explain every route, I would try to capture the feeling of wanting to explore a little more.',
      },
      {
        title: 'Small victories',
        text: 'This space can hold a difficult encounter, a favorite area, or the moment when everything started to feel more natural. A specific story would help make this review my own.',
      },
      {
        title: 'What I want to remember',
        text: 'I would close with the music, the art, or the discovery that stayed with me most, along with a personal recommendation for anyone who enjoys exploring at their own pace.',
      },
    ],
  },
  {
    slug: 'zmm',
    title: 'Zelda: Majora\'s Mask',
    image: zmmImage,
    imageAlt: 'Zelda: Majora\'s Mask artwork',
    genre: 'Action / Adventure',
    accent: 'mint',
    tags: ['Adventure', 'Discovery', 'Ingenuity'],
    lead: 'Every adventure begins with a question: what is waiting beyond the horizon? This space is for choosing one game in the series and telling the story of how I found it.',
    quote: 'The adventures I remember are the ones that make me want to look a little farther.',
    sections: [
      {
        title: 'My first step into the adventure',
        text: 'Here I would choose the specific game I want to talk about and explain how it came into my life. That gives the review a personal starting point and makes clear which adventure I am remembering.',
      },
      {
        title: 'That moment of discovery',
        text: 'A puzzle that finally makes sense, a landscape, or a character could become the heart of this story. This is where I would describe that moment without spoiling it for someone who has not played yet.',
      },
      {
        title: 'What makes the journey special',
        text: 'To close, I would share what this game left me with and what kind of player might enjoy it. This is a place for what worked and what I would have changed.',
      },
    ],
  },
  {
    slug: 'gta-vi',
    title: 'Grand Theft Auto VI',
    image: gtaVIImage,
    imageAlt: 'Grand Theft Auto VI artwork',
    genre: 'Action / Adventure',
    accent: 'peach',
    tags: ['Open world', 'Adventure'],
    lead: 'I want to discover the story without rushing to finish the game. I will focus on side quests and exploring.',
    quote: 'The biggest open world',
    imagePosition: 'center 5%',
    sections: [
      {
        title: 'Seeing what Rockstar Games creates',
        text: 'I will keep learning more about the game.',
      },
    ],
  },
  {
    slug: 'halo-combat-evolved',
    title: 'Halo: Combat Evolved',
    image: haloOneImage,
    imageAlt: 'Halo: Combat Evolved artwork',
    genre: 'Sci-fi shooter',
    accent: 'cyan',
    tags: ['Master Chief', 'Ring world', 'Campaign'],
    lead: 'A mission on a mysterious ring world becomes a fight for survival. This page can hold the moments that made the journey memorable.',
    quote: 'A strange new world can turn a mission into an adventure.',
    sections: [
      {
        title: 'First look at the ring',
        text: 'Write about arriving on the ring and which places or discoveries caught your attention first.',
      },
      {
        title: 'The journey with Master Chief',
        text: 'Add a favorite mission, encounter, or moment from the campaign here.',
      },
    ],
  },
  {
    slug: 'halo-infinite',
    title: 'Halo Infinite',
    image: haloInfiniteImage,
    imageAlt: 'Halo Infinite artwork',
    genre: 'Sci-fi shooter',
    accent: 'cyan',
    tags: ['Master Chief', 'Zeta Halo', 'Campaign'],
    lead: 'Master Chief returns to a vast ring world. Use this page to remember the places you explored and the parts of the story that stood out.',
    quote: 'There is always another part of the ring to explore.',
    sections: [
      {
        title: 'Exploring Zeta Halo',
        text: 'Describe the places, missions, or small discoveries you enjoyed most on the ring.',
      },
      {
        title: 'A new chapter',
        text: 'Share what you thought of this chapter in Master Chief’s story and what you want to remember.',
      },
    ],
  },
  {
    slug: 'need-for-speed-payback',
    title: 'Need for Speed Payback',
    image: needForSpeedPaybackImage,
    imageAlt: 'Need for Speed Payback artwork',
    genre: 'Action / Racing',
    accent: 'peach',
    tags: ['Street racing', 'Car customization', 'Fortune Valley'],
    lead: 'Race through Fortune Valley, customize your cars, and take on high-stakes driving missions.',
    quote: 'Every road can become part of the next race.',
    sections: [
      {
        title: 'Building the right ride',
        text: 'Write about a car you customized and what made it your favorite for a race or mission.',
      },
      {
        title: 'Races and chases',
        text: 'Save a memorable race, chase, or story moment from your time in Fortune Valley.',
      },
    ],
  },
  {
    slug: 'poppy-playtime',
    title: 'Poppy Playtime',
    image: poppyPlaytimeImage,
    imageAlt: 'Poppy Playtime artwork',
    genre: 'Survival horror / Puzzle',
    accent: 'lilac',
    tags: ['Toy factory', 'Puzzles', 'Horror'],
    lead: 'Explore the abandoned Playtime Co. factory, solve puzzles, and uncover what happened there.',
    quote: 'The toys make this factory feel anything but empty.',
    sections: [
      {
        title: 'Inside the factory',
        text: 'Describe the rooms, toys, or clues that made the factory memorable for you.',
      },
      {
        title: 'Puzzles and surprises',
        text: 'Write about a puzzle or moment that surprised you during your visit.',
      },
    ],
  },
  {
    slug: 'subnautica',
    title: 'Subnautica',
    image: subnauticaImage,
    imageAlt: 'Subnautica artwork',
    genre: 'Survival / Exploration',
    accent: 'cyan',
    tags: ['Ocean', 'Exploration', 'Survival'],
    lead: 'Explore an alien ocean, gather resources, and build the tools you need to survive.',
    quote: 'Every dive can reveal something new below the surface.',
    sections: [
      {
        title: 'The first dive',
        text: 'Remember the first place you explored underwater and what you found there.',
      },
      {
        title: 'Making a home in the ocean',
        text: 'Write about a useful tool, vehicle, or base that helped you explore farther.',
      },
    ],
  },
  {
    slug: 'blasphemous',
    title: 'Blasphemous',
    image: blasphemousImage,
    imageAlt: 'Blasphemous artwork',
    genre: 'Action / Platformer',
    accent: 'lilac',
    tags: ['Cvstodia', 'Exploration', 'Combat'],
    lead: 'Travel through Cvstodia, explore its connected regions, and face the challenges hidden in its dark world.',
    quote: 'A difficult path can still be worth exploring.',
    sections: [
      {
        title: 'A world with a story',
        text: 'Write about a place, character, or detail that made Cvstodia feel memorable.',
      },
      {
        title: 'Learning each fight',
        text: 'Remember a challenging encounter and what helped you get through it.',
      },
    ],
  },
]

export function getGameDetail(slug) {
  const savedDetail = gameDetails.find((game) => game.slug === slug)
  if (savedDetail) return savedDetail

  const listedGame = games.find((game) => game.slug === slug)
  if (!listedGame) return undefined

  const description = listedGame.description || listedGame.detail

  return {
    ...listedGame,
    genre: listedGame.genre || 'Game in my collection',
    accent: listedGame.accent || 'cyan',
    tags: ['My collection', 'Game memories'],
    lead: description,
    quote: 'Every game has a story worth remembering.',
    sections: [
      {
        title: 'What I enjoy about it',
        text: description,
      },
      {
        title: 'A moment to remember',
        text: `This is a place to add a favorite moment from ${listedGame.title}.`,
      },
    ],
  }
}
