export interface Item {
  name: string;
  description: string;
  tag: string;
  link?: string;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
  color: string;
  items: Item[];
}

export const categories: Category[] = [
  {
    id: 'tech',
    label: 'Tech',
    emoji: '⚡',
    color: '#4f8ef7',
    items: [
      {
        name: 'Apple Vision Pro',
        description: 'Spatial computing done right. The future strapped to your face.',
        tag: 'Hardware',
      },
      {
        name: 'Raycast',
        description: 'The productivity launcher that replaced Spotlight forever.',
        tag: 'Productivity',
        link: 'https://raycast.com',
      },
      {
        name: 'Arc Browser',
        description: 'Rethinks what a browser should be. Finally.',
        tag: 'Browser',
        link: 'https://arc.net',
      },
      {
        name: 'Figma',
        description: 'Design is code now. Figma makes that real.',
        tag: 'Design',
        link: 'https://figma.com',
      },
      {
        name: 'Notion',
        description: 'The second brain. Everything lives here.',
        tag: 'Productivity',
        link: 'https://notion.so',
      },
      {
        name: 'Mechanical Keyboards',
        description: 'Custom 65% builds with tactile switches. The feel matters.',
        tag: 'Hardware',
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'ANC headphones that actually block out the world.',
        tag: 'Audio',
      },
      {
        name: 'ChatGPT / Claude',
        description: 'AI copilots running in the background at all times.',
        tag: 'AI',
      },
      {
        name: 'Vercel',
        description: 'Deploy everything. Instant. No DevOps headaches.',
        tag: 'Dev Tools',
        link: 'https://vercel.com',
      },
      {
        name: 'VS Code + GitHub Copilot',
        description: 'The setup. Dark theme, Fira Code, AI inline.',
        tag: 'Dev Tools',
      },
    ],
  },
  {
    id: 'fashion',
    label: 'Fashion',
    emoji: '🖤',
    color: '#c8a96e',
    items: [
      {
        name: 'Rick Owens',
        description: 'Brutalism in cloth form. The godfather of dark fashion.',
        tag: 'Designer',
        link: 'https://rickowens.eu',
      },
      {
        name: 'Fear of God Essentials',
        description: 'The elevated basics. Every wardrobe needs a foundation.',
        tag: 'Brand',
      },
      {
        name: 'New Balance 990v5',
        description: 'Made in USA. The dad shoe that won.',
        tag: 'Footwear',
      },
      {
        name: 'Carhartt WIP',
        description: 'Workwear that became streetwear without trying.',
        tag: 'Brand',
        link: 'https://carhartt-wip.com',
      },
      {
        name: 'Lemaire',
        description: 'Quiet luxury with texture. Parisian and understated.',
        tag: 'Designer',
      },
      {
        name: 'Asics Gel-Kayano 14',
        description: 'The retro runner taking over every fit.',
        tag: 'Footwear',
      },
      {
        name: 'Uniqlo U Collection',
        description: 'Lemaire collab basics at accessible prices.',
        tag: 'Brand',
        link: 'https://uniqlo.com',
      },
      {
        name: "Vintage Levi's 501",
        description: "Nothing beats a worn-in pair. Thrift, don't buy new.",
        tag: 'Denim',
      },
      {
        name: 'Maison Margiela Tabis',
        description: 'Split-toe silhouette. Statement without trying.',
        tag: 'Footwear',
      },
      {
        name: 'Chrome Hearts',
        description: 'Silver jewelry that makes an outfit loud by default.',
        tag: 'Jewelry',
      },
    ],
  },
  {
    id: 'art',
    label: 'Art',
    emoji: '🎨',
    color: '#e05252',
    items: [
      {
        name: 'Jean-Michel Basquiat',
        description: 'Raw energy, crown iconography, words as weapons.',
        tag: 'Painting',
      },
      {
        name: 'Kaws',
        description: 'Where street art met collectibles and never looked back.',
        tag: 'Sculpture / Street',
      },
      {
        name: 'Virgil Abloh Archive',
        description: 'Fashion as art. Everything he touched was a concept.',
        tag: 'Design / Fashion',
      },
      {
        name: 'Hiroshi Sugimoto',
        description: 'Long-exposure photography that makes time visible.',
        tag: 'Photography',
      },
      {
        name: 'Refik Anadol',
        description: 'AI-driven data sculptures. The future of public art.',
        tag: 'Digital Art',
      },
      {
        name: 'Daniel Arsham',
        description: 'Fictional archaeology and eroded futures.',
        tag: 'Sculpture',
      },
      {
        name: 'MoMA — New York',
        description: 'Non-negotiable. Go at least twice a year.',
        tag: 'Museum',
      },
      {
        name: 'Takashi Murakami',
        description: 'Superflat theory in practice. High meets low perfectly.',
        tag: 'Painting / Sculpture',
      },
      {
        name: 'Brutalist Architecture',
        description: 'Raw concrete. Honest buildings. Seek them out.',
        tag: 'Architecture',
      },
      {
        name: 'Tyler Mitchell Photography',
        description: 'Softness and Blackness reimagined through a lens.',
        tag: 'Photography',
      },
    ],
  },
  {
    id: 'places',
    label: 'Places',
    emoji: '📍',
    color: '#5ecfa8',
    items: [
      {
        name: 'Tokyo, Japan',
        description: 'Harajuku, Daikanyama, hidden ramen spots. No city hits harder.',
        tag: 'City',
      },
      {
        name: 'Marrakech, Morocco',
        description: "Medina chaos, rooftop riads, and colors that don't exist elsewhere.",
        tag: 'City',
      },
      {
        name: 'Brooklyn, New York',
        description: 'DUMBO to Bushwick. The creative energy is unmatched.',
        tag: 'Neighborhood',
      },
      {
        name: 'Berlin, Germany',
        description: 'Techno, brutalist architecture, and underground everything.',
        tag: 'City',
      },
      {
        name: 'Tulum, Mexico',
        description: 'Jungle meets ocean. Cenotes and cenotes and more cenotes.',
        tag: 'Nature',
      },
      {
        name: 'Lisbon, Portugal',
        description: 'Affordable, beautiful, tiles everywhere. Fado at midnight.',
        tag: 'City',
      },
      {
        name: 'The High Line — NYC',
        description: 'Urban park on an old rail line. Architecture and greenery.',
        tag: 'Landmark',
      },
      {
        name: 'Kyoto, Japan',
        description: 'Fushimi Inari at 5am before the crowds. Life-changing.',
        tag: 'City',
      },
      {
        name: 'Accra, Ghana',
        description: "Art scene, food, and energy that you can't find anywhere else.",
        tag: 'City',
      },
      {
        name: 'Joshua Tree, California',
        description: 'Desert silence, boulders, and skies full of stars.',
        tag: 'Nature',
      },
    ],
  },
];
