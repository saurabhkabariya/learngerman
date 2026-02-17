import Link from 'next/link';
import { useEffect, useState } from 'react';
import { storage } from '../lib/storage';
import { SECTIONS } from '../lib/sections';

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [scores, setScores] = useState({ current: 0, total: 0 });
  const [vocabCount, setVocabCount] = useState(0);
  const [sectionStats, setSectionStats] = useState({});

  useEffect(() => {
    setIsAdmin(storage.isAdmin());
    setScores(storage.getScores());
    setVocabCount(storage.getVocabs().length);
    setSectionStats(storage.getSectionStats());
  }, []);

  const handleLogout = () => {
    storage.logout();
    setIsAdmin(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-title">🇩🇪 Learn German</div>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/quiz">Quiz</Link>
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
        <div className="home-container">
          <h1 className="home-title">Learn German Vocabulary</h1>
          <p className="home-subtitle">
            Master German words through interactive quizzes
          </p>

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

          <div className="card">
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>
              📚 Vocabulary Bank
            </h2>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              {vocabCount} words available
            </p>

            {Object.keys(sectionStats).length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>
                  By Section:
                </h3>
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  {Object.keys(sectionStats).map(sectionKey => {
                    const stats = sectionStats[sectionKey];
                    const section = SECTIONS[sectionKey] || { name: sectionKey, icon: '📚' };
                    
                    return (
                      <div
                        key={sectionKey}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '0.8rem',
                          background: '#f8f9fa',
                          borderRadius: '8px',
                          borderLeft: '4px solid #667eea'
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>
                            {section.icon}
                          </span>
                          <span style={{ fontWeight: '600' }}>
                            {section.name}
                          </span>
                        </div>
                        <span style={{ 
                          fontSize: '1.2rem', 
                          fontWeight: 'bold', 
                          color: '#667eea' 
                        }}>
                          {stats.total}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="button-group">
            <Link href="/quiz" className="btn btn-primary">
              Start Quiz 🎯
            </Link>
            {isAdmin && (
              <Link href="/admin" className="btn btn-secondary">
                Manage Vocabulary ⚙️
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
