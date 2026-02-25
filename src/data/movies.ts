import type { Movie, ContentRow, FAQItem, UserProfile } from '@/types';

export const heroMovie: Movie = {
  id: 1,
  title: "Neon Shadows",
  description: "In a dystopian future where memories can be bought and sold, a rogue data thief discovers a conspiracy that threatens to erase humanity's collective past. Now she must navigate the dangerous underworld of the digital elite to save what's left of the truth.",
  image: "/images/hero-movie.jpg",
  heroImage: "/images/hero-movie.jpg",
  rating: "TV-MA",
  duration: "2h 15m",
  year: 2024,
  genres: ["Sci-Fi", "Thriller", "Action"],
  match: 98
};

export const movies: Movie[] = [
  {
    id: 2,
    title: "Code Name: Vengeance",
    description: "An elite operative returns from retirement when her former mentor is kidnapped by a shadowy organization.",
    image: "/images/poster-1.jpg",
    rating: "TV-MA",
    duration: "1h 58m",
    year: 2024,
    genres: ["Action", "Thriller"],
    match: 95
  },
  {
    id: 3,
    title: "Parisian Bliss",
    description: "Two strangers find love in the most unexpected places across the romantic streets of Paris.",
    image: "/images/poster-2.jpg",
    rating: "TV-14",
    duration: "1h 45m",
    year: 2024,
    genres: ["Romance", "Comedy"],
    match: 88
  },
  {
    id: 4,
    title: "Cosmic Odyssey",
    description: "A stranded astronaut must journey across the galaxy to find her way home before time runs out.",
    image: "/images/poster-3.jpg",
    rating: "TV-14",
    duration: "2h 30m",
    year: 2024,
    genres: ["Sci-Fi", "Adventure"],
    match: 92
  },
  {
    id: 5,
    title: "The Silent Dwelling",
    description: "A family moves into a historic mansion, only to discover they're not the only occupants.",
    image: "/images/poster-4.jpg",
    rating: "TV-MA",
    duration: "1h 52m",
    year: 2024,
    genres: ["Horror", "Thriller"],
    match: 85
  },
  {
    id: 6,
    title: "Starfire Ascension",
    description: "A young wizard discovers an ancient power that could save or destroy the magical realm.",
    image: "/images/poster-5.jpg",
    rating: "TV-PG",
    duration: "2h 10m",
    year: 2024,
    genres: ["Fantasy", "Adventure"],
    match: 90
  },
  {
    id: 7,
    title: "City of Echoes",
    description: "A detective uncovers a web of corruption that leads to the city's most powerful figures.",
    image: "/images/poster-6.jpg",
    rating: "TV-MA",
    duration: "2h 5m",
    year: 2024,
    genres: ["Crime", "Drama", "Noir"],
    match: 87
  },
  {
    id: 8,
    title: "Robo-Buddy Adventures",
    description: "A friendly robot and his human friends embark on exciting adventures in a colorful world.",
    image: "/images/poster-7.jpg",
    rating: "TV-Y7",
    duration: "1h 30m",
    year: 2024,
    genres: ["Animation", "Family", "Comedy"],
    match: 94
  },
  {
    id: 9,
    title: "The Golden Age",
    description: "In the roaring twenties, a young woman dreams of becoming a star in the glamorous world of jazz.",
    image: "/images/poster-8.jpg",
    rating: "TV-14",
    duration: "2h 20m",
    year: 2024,
    genres: ["Drama", "Historical", "Music"],
    match: 89
  },
  {
    id: 10,
    title: "Guardian Prime",
    description: "When a cosmic threat emerges, Earth's mightiest hero must assemble a team to save the planet.",
    image: "/images/poster-9.jpg",
    rating: "TV-14",
    duration: "2h 25m",
    year: 2024,
    genres: ["Action", "Superhero", "Adventure"],
    match: 96
  },
  {
    id: 11,
    title: "Kingdom of Gold",
    description: "Journey through the African savanna and witness the majestic beauty of nature's most magnificent creatures.",
    image: "/images/poster-10.jpg",
    rating: "TV-G",
    duration: "1h 40m",
    year: 2024,
    genres: ["Documentary", "Nature"],
    match: 91
  }
];

export const contentRows: ContentRow[] = [
  {
    id: "trending",
    title: "Trending Now",
    movies: [movies[0], movies[4], movies[2], movies[6], movies[8], movies[1]]
  },
  {
    id: "new-releases",
    title: "New Releases",
    movies: [movies[3], movies[5], movies[7], movies[9], movies[0], movies[2]]
  },
  {
    id: "action",
    title: "Action & Adventure",
    movies: [movies[1], movies[6], movies[9], movies[0], movies[3], movies[5]]
  },
  {
    id: "sci-fi",
    title: "Sci-Fi & Fantasy",
    movies: [movies[3], movies[5], movies[0], movies[9], movies[2], movies[7]]
  },
  {
    id: "dramas",
    title: "Critically Acclaimed Dramas",
    movies: [movies[6], movies[8], movies[1], movies[4], movies[2], movies[5]]
  },
  {
    id: "family",
    title: "Family Friendly",
    movies: [movies[7], movies[9], movies[5], movies[2], movies[3], movies[0]]
  }
];

export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "What is Netflix?",
    answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price."
  },
  {
    id: "2",
    question: "How much does Netflix cost?",
    answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $6.99 to $22.99 a month. No extra costs, no contracts."
  },
  {
    id: "3",
    question: "Where can I watch?",
    answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
  },
  {
    id: "4",
    question: "How do I cancel?",
    answer: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
  },
  {
    id: "5",
    question: "What can I watch on Netflix?",
    answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
  },
  {
    id: "6",
    question: "Is Netflix good for kids?",
    answer: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see."
  }
];

export const userProfiles: UserProfile[] = [
  {
    id: "1",
    name: "Profile 1",
    avatar: "https://occ-0-395-64.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABY20DrC9-11ewwAs6nfEgb1vrORxRPP9IGmlW1WtKuaLIz8VxCx5NryzDK3xezN2AO1fOj8K.png?r=fcc"
  },
  {
    id: "2",
    name: "Profile 2",
    avatar: "https://occ-0-395-64.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABY20DrC9-11ewwAs6nfEgb1vrORxRPP9IGmlW1WtKuaLIz8VxCx5NryzDK3xezN2AO1fOj8K.png?r=fcc"
  },
  {
    id: "3",
    name: "Kids",
    avatar: "https://occ-0-395-64.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABY20DrC9-11ewwAs6nfEgb1vrORxRPP9IGmlW1WtKuaLIz8VxCx5NryzDK3xezN2AO1fOj8K.png?r=fcc",
    isKids: true
  }
];
