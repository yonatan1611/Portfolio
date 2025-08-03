import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import ContactForm from '../components/sections/ContactForm';

const Home = () => {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <ContactForm />
    </main>
  );
};

export default Home;