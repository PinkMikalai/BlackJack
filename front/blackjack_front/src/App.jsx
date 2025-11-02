import { useState } from 'react'
import './App.css'

function App() {
  const [p1Score, SetP1Score] = useState(0);
  const [deskScore, SetDeskScore] = useState(0);
  const [message, SetMessage] = useState('');

  const handleSubmit = async (e) => {
    
    const data = {
      p1Score,
      deskScore
    }

    try {
      const response = await fetch('http://localhost:3000/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();
      
      SetP1Score(responseData.p1Score);
      SetDeskScore(responseData.deskScore);
      SetMessage(responseData.message);

    } catch(error) {
      console.error('Error:', error);
      throw error;
    }
  }

  const handleRejouer = () => {
    SetP1Score(0);
    SetDeskScore(0);
    SetMessage('');
  }

  return (
    <div className="app-container">
      <div className="game-header">
        <h1 className="title">♠️ BLACKJACK ♥️</h1>
      </div>

      <div className="game-board">
        <div className="player-section">
          <div className="player-card dealer-card">
            <h2 className="player-name">Dealer</h2>
            <div className="score-display">
              <span className="score-label">Score:</span>
              <span className="score-value">{deskScore}</span>
            </div>
          </div>

          <div className="player-card player-card-main">
            <h2 className="player-name">Player 1</h2>
            <div className="score-display">
              <span className="score-label">Score:</span>
              <span className="score-value">{p1Score}</span>
            </div>
          </div>
        </div>

        <div className="game-controls">
          <div className="buttons-container">
            <button className="game-button start-button" onClick={handleSubmit}>
              START GAME
            </button>

            <button className="game-button replay-button" onClick={handleRejouer}>
              REJOUER
            </button>
          </div>

          {message && (
            <div className="message-box">
              <p className="message-text">{message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
