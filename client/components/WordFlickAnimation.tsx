import { useState, useEffect } from 'react';

interface WordFlickAnimationProps {
  words: string[];
  speed?: number;
  skipDelay?: number;
  className?: string;
  textColor?: string;
}

export default function WordFlickAnimation({
  words,
  speed = 70,
  skipDelay = 15,
  className = '',
  textColor = 'text-white'
}: WordFlickAnimationProps) {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [forwards, setForwards] = useState(true);
  const [skipCount, setSkipCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSkipCount((prevSkipCount) => {
        let newSkipCount = prevSkipCount;
        let newForwards = forwards;
        let newOffset = offset;
        let newWordIndex = wordIndex;

        if (forwards) {
          if (offset >= words[wordIndex].length) {
            newSkipCount++;
            if (newSkipCount === skipDelay) {
              newForwards = false;
              newSkipCount = 0;
            }
          }
        } else {
          if (offset === 0) {
            newForwards = true;
            newWordIndex++;
            newOffset = 0;
            if (newWordIndex >= words.length) {
              newWordIndex = 0;
            }
          }
        }

        // Update part
        if (newSkipCount === 0) {
          if (newForwards) {
            newOffset++;
          } else {
            newOffset--;
          }
        }

        // Update state
        setForwards(newForwards);
        setOffset(newOffset);
        setWordIndex(newWordIndex);
        setDisplayText(words[newWordIndex].substr(0, newOffset));

        return newSkipCount;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [words, speed, skipDelay, forwards, offset, wordIndex]);

  // Determine actual color value
  const getColorValue = () => {
    if (textColor === 'text-white') return 'white';
    if (textColor === 'text-black') return 'black';
    return 'white'; // default to white
  };

  return (
    <div
      className={`font-bold ${textColor} ${className}`}
      style={{
        minHeight: '1.2em',
        fontFamily: 'Tahoma, sans-serif',
        color: getColorValue()
      }}
    >
      {displayText}
    </div>
  );
}
