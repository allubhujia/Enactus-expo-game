import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { MESSAGES } from '../utils/constants';

export default function Final() {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="final-container">
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${(i * 7) % 100}%`,
                animationDelay: `${(i * 0.1) % 3}s`,
                animationDuration: `${2.5 + (i % 3) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="final-content">
        <div className="trophy-icon">🏆</div>
        
        <h1 className="final-title">{MESSAGES.final.title}</h1>
        
        <div className="reward-card">
          <div className="reward-logo">
            <span className="vibrance-text">VIBRANCE</span>
            <span className="utsav-text">× UTSAV</span>
          </div>
          
          <p className="reward-subtitle">{MESSAGES.final.subtitle}</p>
          
          <div className="discount-badge">
            <span className="badge-text">STUDENT DISCOUNT</span>
            <span className="badge-icon">💚</span>
          </div>
        </div>

        <div className="cta-box">
          <p className="cta-text">{MESSAGES.final.cta}</p>
          <div className="qr-placeholder">
            <div className="qr-icon">📱</div>
            <p className="qr-text">Show this screen at stall</p>
          </div>
        </div>

        <div className="final-actions">
          <Button onClick={() => navigate('/')} variant="secondary">
            PLAY AGAIN
          </Button>
        </div>

        <div className="sustainability-badge">
          <span className="badge-title">GREEN HERO CERTIFIED</span>
          <span className="badge-date">{new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}