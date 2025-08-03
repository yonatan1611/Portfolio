import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import AnimatedCard from '../components/ui/AnimatedCard';

const Blog = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-12 text-center">My Blog</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <AnimatedCard key={post.id} delay={index * 0.1}>
            <Link to={`/blog/${post.id}`}>
              <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="h-48 bg-gradient-to-r from-neon-primary to-purple-500 flex items-center justify-center">
                  {post.image ? (
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-xl">Blog Image</span>
                  )}
                </div>
                <div className="p-6 flex-grow">
                  <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                  <div className="text-sm text-gray-500 mt-auto">{post.date}</div>
                </div>
              </div>
            </Link>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );
};

export default Blog;