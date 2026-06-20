import { useState, useEffect } from 'react';

const useTypewriter = (phrase, speed = 280, delay = 600) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let charIndex = 0;
    let timeoutId;

    const type = () => {
      if (charIndex < phrase.length) {
        setDisplayText(phrase.slice(0, charIndex + 1));
        charIndex++;
        timeoutId = setTimeout(type, speed);
      }
    };

    const startId = setTimeout(type, delay);

    return () => {
      clearTimeout(startId);
      clearTimeout(timeoutId);
    };
  }, [phrase, speed, delay]);

  return displayText;
};

export default useTypewriter;
