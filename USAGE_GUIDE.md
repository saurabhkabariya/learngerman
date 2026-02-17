# Quick Start Guide - Learn German App

## 🚀 Getting Started (3 Steps)

### Step 1: Install Dependencies
Open terminal in the project folder and run:
```bash
npm install
```

### Step 2: Start the Application
```bash
npm run dev
```

### Step 3: Open Your Browser
Go to: http://localhost:3000

---

## 🔑 First Time Setup

### 1. Login as Admin
- Click "Admin Login" in the navigation
- Enter admin code: `admin123`
- Click "Login"

### 2. Add Vocabulary (Choose One Method)

#### Method A: Quick Import (Recommended)
1. Go to Admin Panel
2. Click "Import JSON" tab
3. Copy the contents from `sample-vocab.json` file
4. Paste into the text area
5. Click "Import Vocabulary"
6. ✅ 24 words added instantly!

#### Method B: Add Individual Words
1. Stay in "Add Single Word" tab
2. Select a category (e.g., "verbs")
3. Enter German word (e.g., "laufen")
4. Enter English meaning (e.g., "run")
5. Click "Add Vocabulary"
6. Repeat for more words

### 3. Start Learning
1. Go back to "Home" page
2. Click "Start Quiz"
3. Begin answering questions!

---

## 🎮 How to Play the Quiz

1. **Read the German word** displayed on screen
2. **Type the English meaning** in the input box
3. **Click "Submit Answer"**
4. **See your result**:
   - ✅ Correct = +10 points
   - ❌ Wrong = See correct answer, no points
5. **Click "Next Question"** to continue
6. **Track your scores** at the top of the page

---

## 📊 Understanding Scores

### Current Score
- Points earned in your current learning session
- Resets when you click "Reset Current Score"
- Good for tracking today's progress

### Total Score
- All-time cumulative points
- Tracks your overall progress
- Resets only when you click "Reset Total Score"

### Reset Options
Click "Reset Scores" button to see options:
- **Reset Current Score**: Start fresh session, keep total
- **Reset Total Score**: Clear all-time score, keep current
- **Reset Both Scores**: Clear everything

---

## 👨‍💼 Admin Features

### View All Vocabulary
- Click "View All" tab in Admin Panel
- See all words with their categories
- Delete any word by clicking "Delete" button

### Categories Available
- **verbs**: Action words (essen, trinken, laufen)
- **nouns**: Things (Haus, Auto, Hund)
- **adjectives**: Describing words (groß, schön, gut)
- **phrases**: Common expressions (Guten Morgen, Danke)
- **food**: Food items (Apfel, Brot, Wasser)
- **animals**: Animals (Hund, Katze)
- **colors**: Colors (rot, blau, grün)
- **numbers**: Numbers
- **other**: Miscellaneous words

### JSON Import Tips
- Use the sample-vocab.json as a template
- Each word needs: `german`, `meaning`, and `category`
- You can import 1 word or 1000 words at once
- Make sure JSON is valid (use a JSON validator if needed)

---

## 🔧 Troubleshooting

### Problem: Can't see my vocabulary in quiz
**Solution**: Make sure you've added vocabulary through Admin Panel first

### Problem: Forgot admin code
**Solution**: Default code is `admin123`. Check `lib/storage.js` to see current code

### Problem: Lost all my data
**Solution**: Data is stored in browser localStorage. Clearing browser data will reset the app

### Problem: Quiz not loading
**Solution**: Refresh the page. Make sure you have at least one vocabulary word added

### Problem: Scores not updating
**Solution**: This might be a browser issue. Try refreshing the page

---

## 💡 Pro Tips

1. **Import Sample Data First**: Use the sample-vocab.json to get started quickly
2. **Learn by Category**: Add words from one category at a time
3. **Track Daily Progress**: Use Current Score to measure daily learning
4. **Challenge Yourself**: Reset Current Score daily for fresh challenges
5. **Build Your Database**: Regularly add new words as you learn
6. **Mobile Friendly**: Works great on phones and tablets too!

---

## 🎯 Learning Strategy

### Beginner Path
1. Import sample vocabulary (24 words)
2. Take quiz 5 times to familiarize
3. Add 5-10 new words daily
4. Review with quiz sessions

### Advanced Path
1. Add 50+ words from your German course
2. Focus on one category per week
3. Track weekly total scores
4. Challenge: Get 100+ current score daily

---

## 📱 Keyboard Shortcuts

- **Enter**: Submit answer when typing
- **Tab**: Navigate between form fields
- **Escape**: Close modals (future feature)

---

## ⚠️ Important Notes

- **Data Storage**: All data is stored locally in your browser
- **Privacy**: No data is sent to any server
- **Backup**: Export your vocabulary JSON periodically
- **Admin Code**: Change it in production for security

---

## 🆘 Need Help?

1. Check this guide first
2. Read the main README.md file
3. Review sample-vocab.json for format examples
4. Check browser console for any errors (F12)

---

**Ready to learn? Let's go! 🚀**

Viel Erfolg beim Deutschlernen! (Good luck learning German!)
