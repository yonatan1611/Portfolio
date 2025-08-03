import { useState, useEffect, useCallback } from 'react';

const Typewriter = ({ phrases, speed = 100, delay = 2000 }: { 
  phrases: string[]; 
  speed?: number; 
  delay?: number 
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const type = useCallback(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const shouldDelete = isDeleting ? 1 : -1;
    
    setDisplayText(currentPhrase.substring(0, displayText.length + shouldDelete));

    if (!isDeleting && displayText === currentPhrase) {
      setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentPhraseIndex((currentPhraseIndex + 1) % phrases.length);
    }
  }, [displayText, currentPhraseIndex, isDeleting, phrases, delay]);

  useEffect(() => {
    const timer = setTimeout(type, speed);
    return () => clearTimeout(timer);
  }, [type, speed]);

  return <span className="inline-block">{displayText}</span>;
};

export default Typewriter;