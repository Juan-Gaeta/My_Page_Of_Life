import gamesLogo from '../../assets/logo_juegos.svg'
import bloodborneImage from '../../assets/FC-Bloodborne.svg'
import minecraftImage from '../../assets/FC-Minecraft.svg'
import highOnLifeimage from '../../assets/FC-HighOnLife.svg'
import gtaVIImage from '../../assets/FC-GTAVI.webp'
import hkImage from '../../assets/FC-HK.webp'
import zmmImage from '../../assets/FC-ZMM.webp'

export const games = [
  {
    slug: 'hk',
    title: 'Hollow Knight',
    detail: 'Exploracion y misterio',
    accent: 'lilac',
    image: hkImage,
    imageAlt: 'Ilustracion de Hollow Knight',
  },
  {
    slug: 'zmm',
    title: 'Zelda: Majora\'s Mask',
    detail: 'Aventuras que inspiran',
    accent: 'mint',
    image: zmmImage,
    imageAlt: 'Ilustracion de Zelda: Majora\'s Mask',
  },
  {
    slug: 'minecraft',
    title: 'Minecraft',
    detail: 'Crear sin limites',
    accent: 'peach',
    image: gamesLogo,
    imageAlt: 'Ilustracion de Minecraft',
  },
  {
    slug: 'gta-vi',
    title: 'Grand Theft Auto VI',
    detail: 'The game of the century',
    accent: 'peach',
    image: gtaVIImage,
    imageAlt: 'General illustration of Grand Theft Auto VI',
  },
]

export const highOnLifeCard = {
  slug: 'high-on-life',
  image: highOnLifeimage,
  imageAlt: 'Ilustracion de High On Life',
  title: 'High on Life',
  description: 'Buen juego bien fumao pero ta chido.',
}

export const bloodborneFeatured = {
  slug: 'bloodborne',
  image: bloodborneImage,
  imageAlt: 'Ilustracion destacada de Bloodborne',
  title: 'Bloodborne',
  description: 'La variante destacada puede explicar con mas espacio por que este juego es especial para ti.',
  genre: 'Accion / RPG',
}

export const minecraftFeatured = {
  slug: 'minecraft',
  image: minecraftImage,
  imageAlt: 'Ilustracion de obra magna en Minecraft',
  title: 'Minecraft',
  description: 'Uno de mis juegos favoritos y de la infancia tantos buenos momentos en un solo juego...',
  genre: 'Sandbox / Aventura',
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