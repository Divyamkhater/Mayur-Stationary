
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classmate Notebooks (Pack of 6)',
    price: 240,
    category: 'School',
    image: 'https://images.unsplash.com/photo-1531346878377-a51e19593e86?auto=format&fit=crop&w=500&q=60',
    description: 'High quality notebooks for school and college.'
  },
  {
    id: '2',
    name: 'Parker Vector Standard Pen',
    price: 350,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=500&q=60',
    description: 'Refillable rollerball pen with stainless steel nib.'
  },
  {
    id: '3',
    name: 'Camel Acrylic Color Set',
    price: 550,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=60',
    description: 'Vibrant acrylic colors for artists.'
  },
  {
    id: '4',
    name: 'JK Copier A4 Paper (500 Sheets)',
    price: 320,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=500&q=60',
    description: 'Premium quality multipurpose paper.'
  },
  {
    id: '5',
    name: 'Post-it Sticky Notes (Neon)',
    price: 85,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1586165274431-7290f6c2688b?auto=format&fit=crop&w=500&q=60',
    description: 'Bright sticky notes for reminders.'
  },
  {
    id: '6',
    name: 'Kangaro Stapler No. 10',
    price: 120,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1626266061368-46a8383a54b9?auto=format&fit=crop&w=500&q=60',
    description: 'Durable metal stapler.'
  },
  {
    id: '7',
    name: 'Camlin Whiteboard Markers',
    price: 180,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=500&q=60',
    description: 'Refillable markers in 4 colors.'
  },
  {
    id: '8',
    name: 'Casio Scientific Calculator',
    price: 950,
    category: 'Student',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=500&q=60',
    description: 'Advanced scientific calculator.'
  },
  {
    id: '9',
    name: 'Cobra File Folder',
    price: 150,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=500&q=60',
    description: 'Spring file folders for document storage.'
  },
  {
    id: '10',
    name: 'Camlin Exam Geometry Box',
    price: 110,
    category: 'School',
    image: 'https://images.unsplash.com/photo-1598634123518-842245fb0a9c?auto=format&fit=crop&w=500&q=60',
    description: 'Complete geometry set for students.'
  },
  {
    id: '11',
    name: 'Scotch Scissors',
    price: 199,
    category: 'Craft',
    image: 'https://images.unsplash.com/photo-1598634123518-842245fb0a9c?auto=format&fit=crop&w=500&q=60',
    description: 'Sharp and durable stainless steel scissors.'
  },
  {
    id: '12',
    name: 'Fevistik Glue Stick',
    price: 45,
    category: 'Craft',
    image: 'https://images.unsplash.com/photo-1626266061368-46a8383a54b9?auto=format&fit=crop&w=500&q=60',
    description: 'Non-messy adhesive glue stick.'
  },
  {
    id: '13',
    name: 'Faber-Castell Highlighters',
    price: 175,
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=500&q=60',
    description: 'Super fluorescent highlighters.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Geetanjali Kapoor (Local Guide)',
    text: 'So many options! I ended up buying so many things although all I went to buy were some boring files. Came back with a ton of fancy stuff like Sanrio sharpners, cute scented cookie shaped sticky notes, acrylic markers etc. Such a fun store with very friendly staff',
    rating: 5
  },
  {
    id: 'r2',
    author: 'Tanya Sood (Local Guide)',
    text: 'Has all required day to day stationery items. One can get a bunch of art supplies as well',
    rating: 5
  },
  {
    id: 'r3',
    author: 'Tuhin Sarkar (Local Guide)',
    text: 'Big stationary shop with wide variety of materials',
    rating: 4
  }
];
