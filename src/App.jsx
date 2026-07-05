import { useState } from 'react';

function App() {
  const [minVal, setMinVal] = useState(1);
  const [maxVal, setMaxVal] = useState(100);
  const [randomNumber, setRandomNumber] = useState(null);
  const [history, setHistory] = useState([]);
  const [isRolling, setIsRolling] = useState(false);
  const [error, setError] = useState('');

  // Function to check if a number is prime
  const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const handleGenerate = () => {
    setError('');
    
    // Parse values to ensure they are integers
    const min = parseInt(minVal);
    const max = parseInt(maxVal);

    if (isNaN(min) || isNaN(max)) {
      setError('Please enter valid integers for min and max bounds.');
      return;
    }

    if (min >= max) {
      setError('Minimum value must be less than maximum value.');
      return;
    }

    if (max - min > 10000000) {
      setError('Range too large! Keep the range within 10,000,000.');
      return;
    }

    setIsRolling(true);

    // Simulate slot-machine rolling effect
    let count = 0;
    const interval = setInterval(() => {
      const tempNum = Math.floor(Math.random() * (max - min + 1)) + min;
      setRandomNumber(tempNum);
      count++;

      if (count >= 10) {
        clearInterval(interval);
        const finalNum = Math.floor(Math.random() * (max - min + 1)) + min;
        setRandomNumber(finalNum);
        setHistory((prev) => [finalNum, ...prev].slice(0, 20)); // Keep latest 20 items
        setIsRolling(false);
      }
    }, 60);
  };

  const handleReset = () => {
    setRandomNumber(null);
    setError('');
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="glass-container">
      <h1>Randomizer</h1>
      <p className="subtitle">Random Number Generator</p>

      <div className="range-settings">
        <div className="input-group">
          <label className="input-label" htmlFor="min-input">Min Val</label>
          <input
            id="min-input"
            type="number"
            className="input-field"
            value={minVal}
            onChange={(e) => setMinVal(e.target.value)}
            disabled={isRolling}
          />
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="max-input">Max Val</label>
          <input
            id="max-input"
            type="number"
            className="input-field"
            value={maxVal}
            onChange={(e) => setMaxVal(e.target.value)}
            disabled={isRolling}
          />
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className={`display-box ${randomNumber !== null ? 'has-number' : ''}`}>
        {randomNumber === null ? (
          <p className="number-placeholder">No number generated yet. Set your range and click Generate.</p>
        ) : (
          <>
            <div className={`number-display ${isRolling ? 'rolling' : ''}`}>
              {randomNumber}
            </div>
            {!isRolling && (
              <div className="number-meta">
                <span className={`badge ${randomNumber % 2 === 0 ? 'even' : 'odd'}`}>
                  {randomNumber % 2 === 0 ? 'Even' : 'Odd'}
                </span>
                {isPrime(randomNumber) && (
                  <span className="badge prime">Prime</span>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="button-group">
        <button
          className="primary-btn"
          onClick={handleGenerate}
          disabled={isRolling}
        >
          {isRolling ? 'Rolling...' : 'Generate Number'}
        </button>
        <button
          className="secondary-btn"
          onClick={handleReset}
          disabled={isRolling || randomNumber === null}
        >
          Reset
        </button>
      </div>

      {history.length > 0 && (
        <div className="history-section">
          <div className="history-header">
            <span className="history-title">History</span>
            <button className="clear-history-btn" onClick={clearHistory}>
              Clear
            </button>
          </div>
          <div className="history-list">
            {history.map((num, idx) => (
              <div key={idx} className="history-item">
                {num}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
