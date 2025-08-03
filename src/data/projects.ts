export interface Project {
  id: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    id: 'ai-analytics',
    title: 'AI Analytics Dashboard',
    description: 'Real-time business intelligence with predictive analytics',
    content: 'Built with React and TensorFlow.js...',
    tags: ['react', 'ai'],
    image: '/projects/ai-dashboard.jpg',
    githubUrl: 'https://github.com/yonatan1611/ai-analytics',
    technologies: ['React', 'TypeScript', 'TensorFlow.js', 'Node.js']
  },
  {
    id: 'nft-market',
    title: 'NFT Marketplace',
    description: 'Decentralized platform for digital art',
    content: 'Ethereum smart contracts with React frontend...',
    tags: ['blockchain', 'react'],
    image: '/projects/nft-market.jpg',
    liveUrl: 'https://nft.yonatan.dev',
    technologies: ['Solidity', 'React', 'Web3.js']
  }
];