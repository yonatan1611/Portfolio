export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image?: string;
  tags: string[];
}

export const posts: BlogPost[] = [
  {
    id: 'react-performance',
    title: 'Optimizing React Performance in 2025',
    excerpt: 'Learn the latest techniques to optimize your React applications',
    content: `In today's fast-paced web environment, performance optimization is crucial...`,
    date: 'March 15, 2025',
    tags: ['react', 'performance', 'web'],
    image: '/blog/react-performance.jpg'
  },
  {
    id: 'ai-trends',
    title: 'AI Development Trends for 2025',
    excerpt: 'Exploring the cutting-edge advancements in AI technology',
    content: `Artificial Intelligence continues to evolve at a rapid pace...`,
    date: 'April 2, 2025',
    tags: ['ai', 'machine-learning', 'trends']
  }
];