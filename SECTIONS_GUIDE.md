# Section-Based Vocabulary System

## What's New?

The vocabulary system has been upgraded with a **hierarchical section-based structure**. Instead of just categories, vocabulary is now organized into sections, each containing multiple related categories.

## Structure

### Sections
Sections are the top-level grouping of vocabulary:

1. **Objects & Things** 🏠
   - Animals
   - Nature
   - Transport
   - Household Items
   - Food & Drinks
   - Clothing

2. **Actions & Movements** 🏃
   - Basic Verbs
   - Daily Actions
   - Movements
   - Communication

3. **Descriptions & Qualities** ✨
   - Adjectives
   - Colors  
   - Sizes & Quantities
   - Emotions & Feelings

4. **Communication & Phrases** 💬
   - Greetings
   - Common Phrases
   - Questions
   - Expressions

5. **Numbers & Time** 🔢
   - Numbers
   - Time
   - Dates & Seasons
   - Frequency

### Data Model

Each vocabulary item now has **two levels of organization**:

```json
{
  "german": "Hund",
  "meaning": "dog",
  "section": "objects",
  "category": "animals"
}
```

- **section**: The broad category (e.g., "objects", "actions")
- **category**: The specific sub-category within that section (e.g., "animals", "movements")

## For Admins

### Adding Individual Words

1. **Select a Section** - Choose the main section from the dropdown
2. **Select a Category** - Categories automatically update based on your section choice
3. **Enter Word** - Add the German word and its English meaning
4. **Submit** - The word is saved with both section and category

### Importing JSON

The JSON format now requires both `section` and `category`:

```json
[
  {
    "german": "Hund",
    "meaning": "dog",
    "section": "objects",
    "category": "animals"
  },
  {
    "german": "laufen",
    "meaning": "run",
    "section": "actions",
    "category": "movements"
  }
]
```

**Important**: All four fields (`german`, `meaning`, `section`, `category`) are required.

### Viewing Vocabulary

In the "View All" tab, vocabulary items now display their full path:
- Format: `[Section Icon] section → category`
- Example: `🏠 objects → animals`

## For Learners

### Quiz Section Selection

Before starting a quiz, you can now:

1. **Choose Specific Sections** - Select one or more sections to quiz on
2. **Select All** - Quiz on all available sections at once
3. **Change Anytime** - Switch sections during your quiz session

### How to Use

1. **Go to Quiz Page** - You'll see the section selection screen
2. **Select Sections** - Click on one or more sections (they'll highlight when selected)
3. **Start Quiz** - Click the "Start Quiz" button
4. **During Quiz** - You can click "Change Sections" to pick different sections
5. **Question Display** - Each question shows its section and category

### Quiz Statistics

- See how many words are available in total
- View which sections you're currently quizzing on
- Track available words per section on the home page

## Home Page Updates

The home page now shows:
- **Total vocabulary count**
- **Section breakdown** - How many words in each section
- **Visual section list** - With icons and counts

## Benefits

### Enhanced Organization
- Easier to add related vocabulary in batches
- Better categorization for specific learning goals
- Logical grouping that matches language learning patterns

### Targeted Learning
- Focus on specific topics (e.g., only practice "Objects & Things")
- Combine related sections (e.g., "Actions" + "Descriptions")
- Progress section by section at your own pace

### Scalability
- Easy to add new categories within existing sections
- Can expand sections as vocabulary grows
- Maintains organization even with hundreds of words

## Migration from Old System

If you have existing vocabulary without section fields:
- The system automatically assigns default section ("objects")
- Default category ("animals") is also assigned
- You can manually edit and re-import with proper sections

## Customization

### Adding New Categories

To add categories to a section, edit `lib/sections.js`:

```javascript
objects: {
  name: "Objects & Things",
  icon: "🏠",
  categories: [
    { value: "animals", label: "Animals" },
    // Add your new category here:
    { value: "your_category", label: "Your Category" }
  ]
}
```

### Adding New Sections

To add entire new sections, edit `lib/sections.js`:

```javascript
export const SECTIONS = {
  // ... existing sections ...
  your_section: {
    name: "Your Section Name",
    icon: "🎨", // Choose an emoji icon
    categories: [
      { value: "category1", label: "Category 1" },
      { value: "category2", label: "Category 2" }
    ]
  }
};
```

## Sample Vocabulary

The included `sample-vocab.json` now has 35 words across all 5 sections:
- **Objects & Things**: 12 words (animals, nature, transport, household, food)
- **Actions & Movements**: 6 words (basic verbs, daily actions, movements)
- **Descriptions & Qualities**: 6 words (adjectives, colors)
- **Communication & Phrases**: 7 words (greetings, common phrases)
- **Numbers & Time**: 4 words (numbers, time)

Import this file to get started with a diverse vocabulary set!

## Technical Details

### New Storage Functions

The storage system now includes:
- `getVocabsBySection(section)` - Get all words in a section
- `getVocabsBySectionAndCategory(section, category)` - Get specific subset
- `getVocabsBySections(sections[])` - Get words from multiple sections
- `getSectionStats()` - Get word counts per section

### Section Configuration

All section and category configurations are centralized in `lib/sections.js`:
- Easy to modify categories
- Consistent across the entire app
- Type-safe structure

## Tips for Learning

### Beginner Strategy
1. Start with "Communication & Phrases" section
2. Learn greetings and common phrases first
3. Move to "Objects & Things" for everyday vocabulary
4. Practice "Actions & Movements" for verbs
5. Add "Descriptions & Qualities" for more expressive language

### Intermediate Strategy
1. Quiz on multiple related sections together
2. Combine "Objects" + "Descriptions" to build descriptive sentences
3. Mix "Actions" + "Objects" to create simple sentences
4. Focus on one section per day

### Advanced Strategy
1. Quiz on all sections for comprehensive review
2. Create custom vocabulary grouped by real-life scenarios
3. Use section organization to identify weak areas
4. Regular quizzes on difficult sections

## FAQ

**Q: Can I still add words without sections?**
A: The system requires sections and categories for new words. Old words without sections are automatically assigned defaults.

**Q: Can I quiz on a single category?**
A: Currently, quizzes work at the section level. You can select one or more sections, and all categories within those sections will be included.

**Q: How do I change a word's section?**
A: Delete the word and re-add it with the correct section, or edit the browser's localStorage directly.

**Q: Can I create my own sections?**
A: Yes! Edit `lib/sections.js` to add new sections and categories.

**Q: Does this change how scoring works?**
A: No, scoring remains the same (+10 points per correct answer), regardless of section or category.

---

**Happy Learning! Organize, quiz, and master German vocabulary your way! 🚀**
