// Section and category configuration

export const SECTIONS = {
  objects: {
    name: "Objects & Things",
    icon: "🏠",
    categories: [
      { value: "animals", label: "Animals" },
      { value: "nature", label: "Nature" },
      { value: "transport", label: "Transport" },
      { value: "household", label: "Household Items" },
      { value: "food", label: "Food & Drinks" },
      { value: "clothing", label: "Clothing" }
    ]
  },
  actions: {
    name: "Actions & Movements",
    icon: "🏃",
    categories: [
      { value: "basic_verbs", label: "Basic Verbs" },
      { value: "daily_actions", label: "Daily Actions" },
      { value: "movements", label: "Movements" },
      { value: "communication_verbs", label: "Communication" }
    ]
  },
  descriptions: {
    name: "Descriptions & Qualities",
    icon: "✨",
    categories: [
      { value: "adjectives", label: "Adjectives" },
      { value: "colors", label: "Colors" },
      { value: "sizes", label: "Sizes & Quantities" },
      { value: "emotions", label: "Emotions & Feelings" }
    ]
  },
  communication: {
    name: "Communication & Phrases",
    icon: "💬",
    categories: [
      { value: "greetings", label: "Greetings" },
      { value: "common_phrases", label: "Common Phrases" },
      { value: "questions", label: "Questions" },
      { value: "expressions", label: "Expressions" }
    ]
  },
  time_numbers: {
    name: "Numbers & Time",
    icon: "🔢",
    categories: [
      { value: "numbers", label: "Numbers" },
      { value: "time", label: "Time" },
      { value: "dates", label: "Dates & Seasons" },
      { value: "frequency", label: "Frequency" }
    ]
  }
};

// Get all categories across all sections
export const getAllCategories = () => {
  const categories = [];
  Object.entries(SECTIONS).forEach(([sectionKey, section]) => {
    section.categories.forEach(cat => {
      categories.push({
        ...cat,
        section: sectionKey,
        sectionName: section.name
      });
    });
  });
  return categories;
};

// Get categories for a specific section
export const getCategoriesBySection = (sectionKey) => {
  return SECTIONS[sectionKey]?.categories || [];
};

// Get section info
export const getSectionInfo = (sectionKey) => {
  return SECTIONS[sectionKey];
};

// Get all section keys
export const getAllSectionKeys = () => {
  return Object.keys(SECTIONS);
};
