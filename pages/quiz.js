import { useState, useEffect } from 'react';
import Link from 'next/link';
import { storage } from '../lib/storage';
import { SECTIONS } from '../lib/sections';

export default function Quiz() {
  const [vocabs, setVocabs] = useState([]);
  const [allVocabs, setAllVocabs] = useState([]);
  const [availableSections, setAvailableSections] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [scores, setScores] = useState({ current: 0, total: 0 });
  const [isAdmin, setIsAdmin] = useState(false);
  const [showResetMenu, setShowResetMenu] = useState(false);
  const [showSectionPicker, setShowSectionPicker] = useState(true);
  const [selectedSections, setSelectedSections] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    setIsAdmin(storage.isAdmin());
    const allVocabsData = storage.getVocabs();
    setAllVocabs(allVocabsData);
    
    // Get unique sections from vocabulary
    const uniqueSections = [...new Set(allVocabsData.map(v => v.section))].filter(Boolean);
    setAvailableSections(uniqueSections);
    
    loadScores();
  }, []);

  const loadVocabs = () => {
    const allVocabsData = storage.getVocabs();
    setAllVocabs(allVocabsData);
  };

  const startQuiz = () => {
    let filteredVocabs;
    if (selectedSections.length === 0) {
      filteredVocabs = allVocabs;
    } else {
      filteredVocabs = storage.getVocabsBySections(selectedSections);
    }
    
    setVocabs(filteredVocabs);
    setQuizStarted(true);
    setShowSectionPicker(false);
    
    if (filteredVocabs.length > 0) {
      pickRandomQuestion(filteredVocabs);
    }
  };

  const changeSections = () => {
    setQuizStarted(false);
    setShowSectionPicker(true);
    setCurrentQuestion(null);
    setFeedback(null);
    setUserAnswer('');
  };

  const toggleSection = (sectionKey) => {
    setSelectedSections(prev => {
      if (prev.includes(sectionKey)) {
        return prev.filter(s => s !== sectionKey);
      } else {
        return [...prev, sectionKey];
      }
    });
  };

  const selectAllSections = () => {
    if (selectedSections.length === availableSections.length) {
      setSelectedSections([]);
    } else {
      setSelectedSections([...availableSections]);
    }
  };

  const loadScores = () => {
    setScores(storage.getScores());
  };

  const pickRandomQuestion = (vocabList) => {
    const list = vocabList || vocabs;
    if (list.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * list.length);
    setCurrentQuestion(list[randomIndex]);
    setUserAnswer('');
    setFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!currentQuestion || !userAnswer.trim()) return;

    const correct = userAnswer.trim().toLowerCase() === currentQuestion.meaning.toLowerCase();

    if (correct) {
      const newScores = storage.updateScores(10);
      setScores(newScores);
      setFeedback({
        correct: true,
        message: '✅ Correct! +10 points'
      });
    } else {
      setFeedback({
        correct: false,
        message: `❌ Wrong! The correct answer is: ${currentQuestion.meaning}`
      });
    }
  };

  const handleNext = () => {
    pickRandomQuestion();
  };

  const handleResetCurrent = () => {
    const newScores = storage.resetCurrentScore();
    setScores(newScores);
    setShowResetMenu(false);
    alert('Current score reset to 0!');
  };

  const handleResetTotal = () => {
    const newScores = storage.resetTotalScore();
    setScores(newScores);
    setShowResetMenu(false);
    alert('Total score reset to 0!');
  };

  const handleResetBoth = () => {
    if (confirm('Are you sure you want to reset both scores?')) {
      const newScores = storage.resetBothScores();
      setScores(newScores);
      setShowResetMenu(false);
      alert('All scores reset to 0!');
    }
  };

  const handleLogout = () => {
    storage.logout();
    setIsAdmin(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-title">🇩🇪 Learn German - Quiz</div>
          <div className="nav-links">
            <Link href="/">Home</Link>
            {isAdmin ? (
              <>
                <Link href="/admin">Admin Panel</Link>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <Link href="/admin">Admin Login</Link>
            )}
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="score-display">
          <div className="score-card">
            <div className="score-label">Current Score</div>
            <div className="score-value">{scores.current}</div>
          </div>
          <div className="score-card">
            <div className="score-label">Total Score</div>
            <div className="score-value">{scores.total}</div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <button
            className="btn btn-secondary"
            onClick={() => setShowResetMenu(!showResetMenu)}
          >
            Reset Scores
          </button>

          {showResetMenu && (
            <div className="card" style={{ maxWidth: '400px', margin: '1rem auto' }}>
              <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Reset Options</h3>
              <div className="button-group" style={{ flexDirection: 'column' }}>
                <button className="btn btn-danger" onClick={handleResetCurrent}>
                  Reset Current Score
                </button>
                <button className="btn btn-danger" onClick={handleResetTotal}>
                  Reset Total Score
                </button>
                <button className="btn btn-danger" onClick={handleResetBoth}>
                  Reset Both Scores
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowResetMenu(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="quiz-container">
          <div className="card">
            {allVocabs.length === 0 ? (
              <div className="empty-state">
                <h3>No vocabulary available</h3>
                <p>Please add some vocabulary to start the quiz</p>
                {isAdmin && (
                  <Link href="/admin" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Go to Admin Panel
                  </Link>
                )}
              </div>
            ) : showSectionPicker ? (
              <>
                <h2 style={{ marginBottom: '1.5rem', color: '#667eea', textAlign: 'center' }}>
                  Choose Quiz Sections
                </h2>
                <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
                  Select one or more sections, or quiz on all sections
                </p>

                <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={selectAllSections}
                    style={{ marginBottom: '1rem' }}
                  >
                    {selectedSections.length === availableSections.length 
                      ? '⬜ Deselect All' 
                      : '✅ Select All Sections'}
                  </button>
                </div>

                <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                  {availableSections.map(sectionKey => {
                    const section = SECTIONS[sectionKey] || { name: sectionKey, icon: '📚' };
                    const sectionVocabs = allVocabs.filter(v => v.section === sectionKey);
                    const isSelected = selectedSections.includes(sectionKey);
                    
                    return (
                      <div
                        key={sectionKey}
                        onClick={() => toggleSection(sectionKey)}
                        style={{
                          padding: '1.5rem',
                          borderRadius: '10px',
                          border: `3px solid ${isSelected ? '#667eea' : '#ddd'}`,
                          background: isSelected ? 'rgba(102, 126, 234, 0.1)' : 'white',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                            {isSelected ? '✅' : '⬜'} {section.icon} {section.name}
                          </div>
                          <div style={{ color: '#666', fontSize: '0.9rem' }}>
                            {sectionVocabs.length} words available
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  className="btn btn-primary"
                  onClick={startQuiz}
                  style={{ width: '100%', fontSize: '1.2rem', padding: '1rem' }}
                >
                  {selectedSections.length === 0 
                    ? 'Start Quiz with All Sections 🚀' 
                    : `Start Quiz (${selectedSections.length} section${selectedSections.length > 1 ? 's' : ''}) 🚀`}
                </button>
              </>
            ) : quizStarted && currentQuestion ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={changeSections}
                    style={{ fontSize: '0.9rem' }}
                  >
                    ← Change Sections
                  </button>
                  <span style={{ color: '#666', fontSize: '0.9rem' }}>
                    {vocabs.length} words in quiz
                  </span>
                </div>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <span
                    style={{
                      background: '#667eea',
                      color: 'white',
                      padding: '0.3rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}
                  >
                    {SECTIONS[currentQuestion.section]?.icon || '📚'} {SECTIONS[currentQuestion.section]?.name || currentQuestion.section} → {currentQuestion.category}
                  </span>
                </div>

                <h2 className="quiz-question">{currentQuestion.german}</h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>What does this mean in English?</label>
                    <input
                      type="text"
                      className="quiz-input"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Type your answer..."
                      disabled={feedback !== null}
                      autoFocus
                    />
                  </div>

                  {feedback === null ? (
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      Submit Answer
                    </button>
                  ) : (
                    <>
                      <div className={`feedback ${feedback.correct ? 'feedback-correct' : 'feedback-wrong'}`}>
                        {feedback.message}
                      </div>
                      <button
                        type="button"
                        className="btn btn-success"
                        onClick={handleNext}
                        style={{ width: '100%', marginTop: '1rem' }}
                      >
                        Next Question →
                      </button>
                    </>
                  )}
                </form>
              </>
            ) : (
              <div className="empty-state">
                <h3>No vocabulary in selected sections</h3>
                <button
                  className="btn btn-primary"
                  onClick={changeSections}
                >
                  Choose Different Sections
                </button>
              </div>
            )}
          </div>

          {quizStarted && (
            <div className="card">
              <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>
                📊 Quiz Statistics
              </h3>
              <p style={{ fontSize: '1.1rem' }}>
                <strong>Available Words:</strong> {vocabs.length}
              </p>
              <p style={{ fontSize: '1.1rem' }}>
                <strong>Active Sections:</strong> {selectedSections.length === 0 ? 'All' : selectedSections.length}
              </p>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                Each correct answer earns you 10 points!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
