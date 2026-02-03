import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MESSAGES } from '../utils/constants';

export default function Transition() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('wait');

  useEffect(() => {
    const phases = [
      { name: 'wait', duration: 2000 },
      { name: 'flash', duration: 2000 },
      { name: 'reveal', duration: 3000 },
    ];

    let currentIndex = 0;

    const advancePhase = () => {
      if (currentIndex < phases.length - 1) {
        currentIndex++;
        setPhase(phases[currentIndex].name);
        setTimeout(advancePhase, phases[currentIndex].duration);
      } else {
        navigate('/final');
      }
    };

    setTimeout(advancePhase, phases[0].duration);
  }, [navigate]);

  return (
    <div className="transition-container">
      {phase === 'wait' && (
        <div className="transition-phase wait">
          <h2 className="transition-text">{MESSAGES.transition.wait}</h2>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}

      {phase === 'flash' && (
        <div className="transition-phase flash">
          <div className="flash-grid">
            <div className="flash-item">⚡</div>
            <div className="flash-item">🌱</div>
            <div className="flash-item">♻️</div>
            <div className="flash-item">💚</div>
            <div className="flash-item">🏆</div>
            <div className="flash-item">✨</div>
          </div>
        </div>
      )}

      {phase === 'reveal' && (
        <div className="transition-phase reveal">
          <div className="reveal-content">
            <h1 className="reveal-title">{MESSAGES.transition.reveal}</h1>
            <div className="reveal-sparkles">
              <span>✨</span>
              <span>✨</span>
              <span>✨</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}