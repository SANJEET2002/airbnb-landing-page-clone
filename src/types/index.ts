export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  type: string;
  isGuestFavorite?: boolean;
  isNew?: boolean;
}

export interface Category {
  id: string;
  title: string;
  location: string;
  image: string;
}

export interface NavigationItem {
  id: string;
  title: string;
  icon: string;
  isNew?: boolean;
}

export interface FooterSection {
  title: string;
  links: string[];
} 