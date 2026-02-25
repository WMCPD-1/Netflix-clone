export interface Movie {
  id: number;
  title: string;
  description: string;
  image: string;
  heroImage?: string;
  rating: string;
  duration: string;
  year: number;
  genres: string[];
  match?: number;
}

export interface ContentRow {
  id: string;
  title: string;
  movies: Movie[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  isKids?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
