// Utility functions for localStorage management

export const storage = {
  // Vocabulary storage
  getVocabs: () => {
    if (typeof window !== 'undefined') {
      const vocabs = localStorage.getItem('vocabs');
      return vocabs ? JSON.parse(vocabs) : [];
    }
    return [];
  },

  setVocabs: (vocabs) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('vocabs', JSON.stringify(vocabs));
    }
  },

  addVocab: (vocab) => {
    const vocabs = storage.getVocabs();
    vocab.id = Date.now().toString();
    vocabs.push(vocab);
    storage.setVocabs(vocabs);
    return vocab;
  },

  deleteVocab: (id) => {
    const vocabs = storage.getVocabs();
    const filtered = vocabs.filter(v => v.id !== id);
    storage.setVocabs(filtered);
  },

  addMultipleVocabs: (vocabArray) => {
    const vocabs = storage.getVocabs();
    const newVocabs = vocabArray.map(vocab => ({
      ...vocab,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
    }));
    storage.setVocabs([...vocabs, ...newVocabs]);
    return newVocabs;
  },

  // Get vocabs by section
  getVocabsBySection: (section) => {
    const vocabs = storage.getVocabs();
    return vocabs.filter(v => v.section === section);
  },

  // Get vocabs by section and category
  getVocabsBySectionAndCategory: (section, category) => {
    const vocabs = storage.getVocabs();
    return vocabs.filter(v => v.section === section && v.category === category);
  },

  // Get vocabs by multiple sections (for combined quiz)
  getVocabsBySections: (sections) => {
    const vocabs = storage.getVocabs();
    if (!sections || sections.length === 0) return vocabs;
    return vocabs.filter(v => sections.includes(v.section));
  },

  // Get section statistics
  getSectionStats: () => {
    const vocabs = storage.getVocabs();
    const stats = {};
    vocabs.forEach(vocab => {
      const section = vocab.section || 'other';
      if (!stats[section]) {
        stats[section] = { total: 0, categories: {} };
      }
      stats[section].total++;
      const category = vocab.category || 'other';
      stats[section].categories[category] = (stats[section].categories[category] || 0) + 1;
    });
    return stats;
  },

  // Score storage
  getScores: () => {
    if (typeof window !== 'undefined') {
      const scores = localStorage.getItem('scores');
      return scores ? JSON.parse(scores) : { current: 0, total: 0 };
    }
    return { current: 0, total: 0 };
  },

  updateScores: (points) => {
    const scores = storage.getScores();
    scores.current += points;
    scores.total += points;
    if (typeof window !== 'undefined') {
      localStorage.setItem('scores', JSON.stringify(scores));
    }
    return scores;
  },

  resetCurrentScore: () => {
    const scores = storage.getScores();
    scores.current = 0;
    if (typeof window !== 'undefined') {
      localStorage.setItem('scores', JSON.stringify(scores));
    }
    return scores;
  },

  resetTotalScore: () => {
    const scores = { current: 0, total: 0 };
    if (typeof window !== 'undefined') {
      localStorage.setItem('scores', JSON.stringify(scores));
    }
    return scores;
  },

  resetBothScores: () => {
    const scores = { current: 0, total: 0 };
    if (typeof window !== 'undefined') {
      localStorage.setItem('scores', JSON.stringify(scores));
    }
    return scores;
  },

  // Admin authentication
  isAdmin: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('isAdmin') === 'true';
    }
    return false;
  },

  setAdmin: (value) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('isAdmin', value.toString());
    }
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('isAdmin');
    }
  }
};

// Admin code (in production, this should be server-side)
export const ADMIN_CODE = 'admin123';
