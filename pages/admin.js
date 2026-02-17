import { useState, useEffect } from 'react';
import Link from 'next/link';
import { storage, ADMIN_CODE } from '../lib/storage';
import { SECTIONS } from '../lib/sections';

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [activeTab, setActiveTab] = useState('add');
  const [vocabs, setVocabs] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Single vocab form
  const [singleVocab, setSingleVocab] = useState({
    german: '',
    meaning: '',
    section: '',
    category: ''
  });

  // JSON import
  const [jsonInput, setJsonInput] = useState('');

  useEffect(() => {
    const adminStatus = storage.isAdmin();
    setIsAdmin(adminStatus);
    if (adminStatus) {
      loadVocabs();
    }
  }, []);

  const loadVocabs = () => {
    setVocabs(storage.getVocabs());
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminCode === ADMIN_CODE) {
      storage.setAdmin(true);
      setIsAdmin(true);
      loadVocabs();
      showMessage('Login successful!', 'success');
      setAdminCode('');
    } else {
      showMessage('Invalid admin code!', 'error');
    }
  };

  const handleLogout = () => {
    storage.logout();
    setIsAdmin(false);
    setVocabs([]);
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleAddSingle = (e) => {
    e.preventDefault();
    if (!singleVocab.german || !singleVocab.meaning || !singleVocab.section || !singleVocab.category) {
      showMessage('Please fill all fields', 'error');
      return;
    }

    storage.addVocab(singleVocab);
    setSingleVocab({ 
      german: '', 
      meaning: '', 
      section: '', 
      category: '' 
    });
    loadVocabs();
    showMessage('Vocabulary added successfully!', 'success');
  };

  const handleAddJSON = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonInput);
      const vocabArray = Array.isArray(parsed) ? parsed : [parsed];
      
      // Validate structure
      const isValid = vocabArray.every(
        v => v.german && v.meaning && v.section && v.category
      );

      if (!isValid) {
        showMessage('Invalid JSON structure. Each item must have german, meaning, section, and category', 'error');
        return;
      }

      storage.addMultipleVocabs(vocabArray);
      setJsonInput('');
      loadVocabs();
      showMessage(`${vocabArray.length} vocabulary items added!`, 'success');
    } catch (error) {
      showMessage('Invalid JSON format!', 'error');
    }
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this vocabulary?')) {
      storage.deleteVocab(id);
      loadVocabs();
      showMessage('Vocabulary deleted!', 'success');
    }
  };

  if (!isAdmin) {
    return (
      <div>
        <nav className="navbar">
          <div className="nav-content">
            <div className="nav-title">🇩🇪 Learn German</div>
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/quiz">Quiz</Link>
            </div>
          </div>
        </nav>

        <div className="container">
          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div className="card">
              <h1 style={{ marginBottom: '2rem', color: '#667eea', textAlign: 'center' }}>
                Admin Login
              </h1>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Admin Code</label>
                  <input
                    type="password"
                    value={adminCode}
                    onChange={(e) => setAdminCode(e.target.value)}
                    placeholder="Enter admin code"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Login
                </button>
              </form>
              {message.text && (
                <div className={`alert alert-${message.type}`} style={{ marginTop: '1rem' }}>
                  {message.text}
                </div>
              )}
              <div className="alert alert-info" style={{ marginTop: '1rem' }}>
                <strong>Hint:</strong> Default admin code is <code>admin123</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-title">🇩🇪 Learn German - Admin Panel</div>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/quiz">Quiz</Link>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="container">
        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="card">
          <h1 style={{ marginBottom: '1rem', color: '#667eea' }}>
            Vocabulary Management
          </h1>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            Manage your German vocabulary database with custom sections
          </p>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'add' ? 'active' : ''}`}
              onClick={() => setActiveTab('add')}
            >
              Add Single Word
            </button>
            <button
              className={`tab ${activeTab === 'json' ? 'active' : ''}`}
              onClick={() => setActiveTab('json')}
            >
              Import JSON
            </button>
            <button
              className={`tab ${activeTab === 'list' ? 'active' : ''}`}
              onClick={() => setActiveTab('list')}
            >
              View All ({vocabs.length})
            </button>
          </div>

          {activeTab === 'add' && (
            <form onSubmit={handleAddSingle}>
              <div className="form-group">
                <label>Section</label>
                <input
                  type="text"
                  value={singleVocab.section}
                  onChange={(e) => setSingleVocab({ ...singleVocab, section: e.target.value })}
                  placeholder="e.g., objects, actions, descriptions"
                  required
                />
                <small style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.3rem', display: 'block' }}>
                  Common sections: objects, actions, descriptions, communication, time_numbers
                </small>
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  value={singleVocab.category}
                  onChange={(e) => setSingleVocab({ ...singleVocab, category: e.target.value })}
                  placeholder="e.g., animals, verbs, colors"
                  required
                />
                <small style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.3rem', display: 'block' }}>
                  Examples: animals, nature, basic_verbs, adjectives, greetings, numbers
                </small>
              </div>

              <div className="form-group">
                <label>German Word</label>
                <input
                  type="text"
                  value={singleVocab.german}
                  onChange={(e) => setSingleVocab({ ...singleVocab, german: e.target.value })}
                  placeholder="e.g., Haus"
                  required
                />
              </div>

              <div className="form-group">
                <label>English Meaning</label>
                <input
                  type="text"
                  value={singleVocab.meaning}
                  onChange={(e) => setSingleVocab({ ...singleVocab, meaning: e.target.value })}
                  placeholder="e.g., house"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Add Vocabulary
              </button>
            </form>
          )}

          {activeTab === 'json' && (
            <form onSubmit={handleAddJSON}>
              <div className="form-group">
                <label>JSON Input</label>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder={`Example:\n[\n  {\n    "german": "Hund",\n    "meaning": "dog",\n    "section": "objects",\n    "category": "animals"\n  },\n  {\n    "german": "laufen",\n    "meaning": "run",\n    "section": "actions",\n    "category": "movements"\n  }\n]`}
                  rows={15}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Import Vocabulary
              </button>

              <div className="alert alert-info" style={{ marginTop: '1rem' }}>
                <strong>Format:</strong> Provide a JSON array of objects. Each object must have:
                <code> german</code>, <code>meaning</code>, <code>section</code>, and <code>category</code> fields.
                <br/><br/>
                You can use any custom section and category names you want. They will be created automatically.
              </div>
            </form>
          )}

          {activeTab === 'list' && (
            <>
              {vocabs.length === 0 ? (
                <div className="empty-state">
                  <h3>No vocabulary yet</h3>
                  <p>Start adding words to build your vocabulary database</p>
                </div>
              ) : (
                <div className="vocab-list">
                  {vocabs.map((vocab) => (
                    <div key={vocab.id} className="vocab-item">
                      <div className="category">
                        {SECTIONS[vocab.section]?.icon || '📚'} {vocab.section} → {vocab.category}
                      </div>
                      <div className="german">{vocab.german}</div>
                      <div className="meaning">{vocab.meaning}</div>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(vocab.id)}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
