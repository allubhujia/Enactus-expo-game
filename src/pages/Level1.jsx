import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Timer from '../components/Timer';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { level1Questions } from '../utils/questions';
import { GAME_CONFIG, MESSAGES } from '../utils/constants';

export default function Level1() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const question = level1Questions[currentQuestion];

  const handleStart = () => {
    setGameStarted(true);
  };

  const handleOptionSelect = (option, index) => {
    if (showFeedback) return;
    
    setSelectedOption(index);
    setIsCorrect(option.correct);
    setShowFeedback(true);

    if (option.correct) {
      setTimeout(() => {
        if (currentQuestion < level1Questions.length - 1) {
          setCurrentQuestion(prev => prev + 1);
          setSelectedOption(null);
          setShowFeedback(false);
        } else {
          navigate('/level2');
        }
      }, 1500);
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setShowFeedback(false);
  };

  const handleTimeout = () => {
    navigate('/');
  };

  if (!gameStarted) {
    return (
      <div className="level-container level1-intro">
        <div className="intro-content">
          <div className="glitch-text" data-text="LEVEL 1">LEVEL 1</div>
          <h1 className="level-title">{MESSAGES.level1.title}</h1>
          <p className="level-subtitle">10 seconds per question. Choose wisely.</p>
          <Button onClick={handleStart} variant="primary">
            START LEVEL 1
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="level-container level1">
      <ProgressBar current={1} total={3} />
      
      <div className="level-content">
        <Timer 
          duration={GAME_CONFIG.LEVEL1_TIME} 
          onComplete={handleTimeout}
          isPaused={showFeedback}
        />

        <div className="question-card">
          <div className="scenario-text">{question.scenario}</div>
          <h2 className="question-text">{question.question}</h2>

          <div className="options-grid">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`option-button ${
                  selectedOption === index
                    ? isCorrect
                      ? 'correct'
                      : 'incorrect'
                    : ''
                }`}
                onClick={() => handleOptionSelect(option, index)}
                disabled={showFeedback}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>

          {showFeedback && !isCorrect && (
            <div className="feedback-container fail">
              <p className="feedback-text">{MESSAGES.level1.fail}</p>
              <Button onClick={handleRetry} variant="secondary">
                TRY AGAIN
              </Button>
            </div>
          )}

          {showFeedback && isCorrect && (
            <div className="feedback-container success">
              <p className="feedback-text">✓ Correct! Moving on...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}