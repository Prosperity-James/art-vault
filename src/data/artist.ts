export const artist = {
  name: 'Phantom',
  studio: 'Phantom Artz',
  bio: "I'm Phantom — an artist, musician, storyteller and developer exploring the intersection of creativity and technology.",
  /** Taken directly from the bio line above. */
  disciplines: ['Artist', 'Musician', 'Storyteller', 'Developer'],
  portrait: `${import.meta.env.BASE_URL}art/portrait.webp`,
  email: 'phantomartz1ne@gmail.com',
  links: [
    { label: 'Instagram', handle: '@phantom__artz1', href: 'https://instagram.com/phantom__artz1' },
    { label: 'TikTok', handle: '@phan_tomartz', href: 'https://www.tiktok.com/@phan_tomartz' },
  ],
} as const
