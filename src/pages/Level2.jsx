import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { level2Images, getSustainableCount } from '../utils/questions';
import { MESSAGES } from '../utils/constants';

export default function Level2() {
  const navigate = useNavigate();
  const [gameStarted, setGameStarted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showImages, setShowImages] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const correctAnswer = getSustainableCount(level2Images);

  useEffect(() => {
    if (showImages && currentImageIndex < level2Images.length) {
      const timer = setTimeout(() => {
        setCurrentImageIndex(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    } else if (showImages && currentImageIndex === level2Images.length) {
      setTimeout(() => {
        setShowImages(false);
        setShowAnswer(true);
      }, 500);
    }
  }, [showImages, currentImageIndex]);

  const handleStart = () => {
    setGameStarted(true);
    setTimeout(() => {
      setShowImages(true);
    }, 1000);
  };

  const handleAnswerSelect = (number) => {
    setSelectedAnswer(number);
    const correct = number === correctAnswer;
    setIsCorrect(correct);

    setTimeout(() => {
      if (correct) {
        navigate('/level3');
      } else {
        // Retry
        setGameStarted(false);
        setCurrentImageIndex(0);
        setShowImages(false);
        setShowAnswer(false);
        setSelectedAnswer(null);
      }
    }, 2000);
  };

  if (!gameStarted) {
    return (
      <div className="level-container level2-intro">
        <div className="intro-content">
          <div className="glitch-text" data-text="LEVEL 2">LEVEL 2</div>
          <h1 className="level-title">{MESSAGES.level2.title}</h1>
          <p className="level-subtitle">5 images will flash. Count the sustainable ones.</p>
          <p className="level-warning">⚡ Focus. They're FAST.</p>
          <Button onClick={handleStart} variant="primary">
            I'M READY
          </Button>
        </div>
      </div>
    );
  }

  if (showImages) {
    return (
      <div className="level-container level2-flash">
        <ProgressBar current={2} total={3} />
        
        <div className="flash-container">
          {currentImageIndex < level2Images.length ? (
            <div className="flash-image" key={currentImageIndex}>
              <div className="image-emoji">{level2Images[currentImageIndex].emoji}</div>
              <div className="image-name">{level2Images[currentImageIndex].name}</div>
            </div>
          ) : (
            <div className="flash-complete">
              <div className="pulse-circle"></div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (showAnswer) {
    return (
      <div className="level-container level2-answer">
        <ProgressBar current={2} total={3} />
        
        <div className="answer-content">
          <h2 className="answer-question">How many were sustainable?</h2>
          
          <div className="number-grid">
            {[0, 1, 2, 3, 4, 5].map(num => (
              <button
                key={num}
                className={`number-button ${
                  selectedAnswer === num
                    ? isCorrect
                      ? 'correct'
                      : 'incorrect'
                    : ''
                }`}
                onClick={() => handleAnswerSelect(num)}
                disabled={selectedAnswer !== null}
              >
                {num}
              </button>
            ))}
          </div>

          {selectedAnswer !== null && (
            <div className={`feedback-container ${isCorrect ? 'success' : 'fail'}`}>
              <p className="feedback-text">
                {isCorrect ? MESSAGES.level2.pass : 'Wrong count. Focus harder. Retry.'}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="level-container level2-prep">
      <div className="prep-content">
        <div className="countdown-circle">
          <div className="countdown-text">GET READY</div>
        </div>
      </div>
    </div>
  );
}