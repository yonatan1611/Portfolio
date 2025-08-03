import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-900 text-white py-12 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-primary to-purple-500">
              Yonatan Girmachew
            </h3>
            <p className="mt-2 text-gray-400">Full Stack Developer & AI Enthusiast</p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://github.com/yonatan1611" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-primary transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/yonatan-girmachew-b693b3291" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-primary transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-primary transition-colors"
              aria-label="Twitter"
            >
              <FaTwitter size={24} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Yonatan Girmachew. All rights reserved.</p>
        </div>
        
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-neon-primary text-gray-900 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Back to top"
        >
          <FaArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;