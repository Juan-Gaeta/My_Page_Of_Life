import gamesLogo from '../../assets/logo_games.webp'
import bloodborneImage from '../../assets/FC-Bloodborne.webp'
import minecraftImage from '../../assets/FC-Minecraft.webp'
import highOnLifeimage from '../../assets/FC-HighOnLife.webp'
import gtaVIImage from '../../assets/FC-GTAVI.webp'
import hkImage from '../../assets/FC-HK.webp'
import zmmImage from '../../assets/FC-ZMM.webp'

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
  minecraftFeatured,
  gtaViCardFeatured,
  hkCardFeatured,
  zmmCardFeatured,
]
