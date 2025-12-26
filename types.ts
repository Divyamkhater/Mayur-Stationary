
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}
