import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { MESSAGES } from '../utils/constants';

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="intro-container">
      <div className="intro-background">
        <div className="grid-overlay"></div>
      </div>

      <div className="intro-content">
        <div className="logo-section">
          <h1 className="game-logo">
            <span className="logo-line">GREEN HERO</span>
            <span className="logo-line">CHALLENGE</span>
          </h1>
          <div className="logo-subtitle">VIBRANCE × UTSAV</div>
        </div>

        <div className="intro-info">
          <div className="info-card">
            <div className="info-icon">⚡</div>
            <div className="info-text">
              <h3>3 Levels</h3>
              <p>Think fast, act faster</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">⏱️</div>
            <div className="info-text">
              <h3>Limited Time</h3>
              <p>Every second counts</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">🏆</div>
            <div className="info-text">
              <h3>Win Rewards</h3>
              <p>Utsav sale awaits</p>
            </div>
          </div>
        </div>

        <div className="intro-warning">
          <p className="warning-text">{MESSAGES.intro.subtitle}</p>
        </div>

        <Button onClick={() => navigate('/level1')} variant="primary">
          START CHALLENGE
        </Button>

        <div className="sustainability-info">
          <p className="sustainability-text">
            🌱 Test your sustainability knowledge & win exclusive student deals
          </p>
        </div>
      </div>
    </div>
  );
}