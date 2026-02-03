import { useState, useEffect } from 'react';

export default function Timer({ duration, onComplete, isPaused = false, penalty = 0 }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const percentage = (timeLeft / duration) * 100;

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (penalty > 0) {
      setTimeLeft(prev => Math.max(0, prev - penalty));
    }
  }, [penalty]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) {
      if (timeLeft <= 0 && onComplete) {
        onComplete();
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0.1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [timeLeft, isPaused, onComplete]);

  const getColorClass = () => {
    if (percentage > 50) return 'timer-safe';
    if (percentage > 20) return 'timer-warning';
    return 'timer-danger';
  };

  return (
    <div className="timer-container">
      <div className="timer-circle">
        <svg viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - percentage / 100)}`}
            transform="rotate(-90 50 50)"
            className={getColorClass()}
          />
        </svg>
        <div className="timer-text">
          {timeLeft.toFixed(1)}s
        </div>
      </div>
    </div>
  );
}