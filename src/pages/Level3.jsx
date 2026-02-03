import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'
import Button from '../components/Button'
import { level3Objects } from '../utils/questions'
import { GAME_CONFIG, MESSAGES } from '../utils/constants'

export default function Level3() {
  const navigate = useNavigate()
  const [gameStarted, setGameStarted] = useState(false)
  const [foundObjects, setFoundObjects] = useState([])
  const [penaltyCount, setPenaltyCount] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const sustainableObjects = level3Objects.filter(obj => obj.sustainable)
  const allFound = foundObjects.length === sustainableObjects.length

  useEffect(() => {
    if (allFound && !gameOver && gameStarted) {
      setGameOver(true)
      setTimeout(() => {
        navigate('/transition')
      }, 2000)
    }
  }, [allFound, gameOver, gameStarted, navigate])

  const handleStart = () => {
    setGameStarted(true)
  }

  const handleObjectClick = (object) => {
    if (gameOver || foundObjects.includes(object.id)) return

    if (object.sustainable) {
      setFoundObjects(prev => [...prev, object.id])
    } else {
      setPenaltyCount(prev => prev + 1)
    }
  }

  const handleTimeout = () => {
    if (!gameOver) {
      setGameOver(true)
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  }

  if (!gameStarted) {
    return (
      <div className="level-container level3-intro">
        <div className="intro-content">
          <div className="glitch-text" data-text="FINAL BOSS">FINAL BOSS</div>
          <h1 className="level-title">{MESSAGES.level3.title}</h1>
          <p className="level-subtitle">Tap ONLY sustainable items.</p>
          <p className="level-warning">⚠️ Wrong tap = -1 second</p>
          <div className="boss-stats">
            <div className="stat">
              <span className="stat-label">TIME:</span>
              <span className="stat-value">10s</span>
            </div>
            <div className="stat">
              <span className="stat-label">FIND:</span>
              <span className="stat-value">{sustainableObjects.length} items</span>
            </div>
          </div>
          <Button onClick={handleStart} variant="primary">
            FIGHT THE BOSS
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="level-container level3">
      <ProgressBar current={3} total={3} />

      <div className="level3-header">
        <Timer
          duration={GAME_CONFIG.LEVEL3_TIME}
          onComplete={handleTimeout}
          penalty={penaltyCount * GAME_CONFIG.LEVEL3_PENALTY}
          key={penaltyCount}
        />

        <div className="level3-progress">
          <span className="progress-text">
            Found: {foundObjects.length}/{sustainableObjects.length}
          </span>
          {penaltyCount > 0 && (
            <span className="penalty-text">Penalties: -{penaltyCount}s</span>
          )}
        </div>
      </div>

      <div className="game-field">
        {level3Objects.map(object => {
          const isFound = foundObjects.includes(object.id)
          const isSustainable = object.sustainable

          return (
            <button
              key={object.id}
              className={`game-object ${isFound ? 'found' : ''} ${!isSustainable ? 'trap' : ''}`}
              style={{
                left: `${object.x}%`,
                top: `${object.y}%`,
              }}
              onClick={() => handleObjectClick(object)}
              disabled={gameOver || isFound}
            >
              <div className="object-emoji">{object.emoji}</div>
              <div className="object-name">{object.name}</div>
              {isFound && <div className="found-checkmark">✓</div>}
            </button>
          )
        })}
      </div>

      {gameOver && !allFound && (
        <div className="game-over-overlay">
          <div className="game-over-content">
            <h2 className="game-over-title">TIME'S UP</h2>
            <p className="game-over-text">
              You found {foundObjects.length}/{sustainableObjects.length}
            </p>
            <p className="game-over-subtitle">Not bad, but not good enough.</p>
          </div>
        </div>
      )}

      {allFound && (
        <div className="victory-overlay">
          <div className="victory-content">
            <div className="victory-icon">🏆</div>
            <h2 className="victory-title">BOSS DEFEATED!</h2>
            <p className="victory-text">Green Hero Status: ACHIEVED</p>
          </div>
        </div>
      )}
    </div>
  )
}
