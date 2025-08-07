const moodSlider = document.getElementById('moodSlider');
const moodEmoji = document.getElementById('moodEmoji');
const quoteText = document.getElementById('quote');

const moods = [
  {
    emoji: '😞',
    quotes: [
      "It's okay to not be okay. Tomorrow is a new day.",
      "Every storm runs out of rain.",
      "Even the darkest night will end and the sun will rise."
    ]
  },
  {
    emoji: '😕',
    quotes: [
      "You are stronger than you think.",
      "Chin up. You've got this!",
      "Every moment is a fresh beginning."
    ]
  },
  {
    emoji: '😐',
    quotes: [
      "Keep going. You’re doing just fine.",
      "Every small step counts.",
      "Stay patient and trust your journey."
    ]
  },
  {
    emoji: '🙂',
    quotes: [
      "Happiness is a choice. You're choosing it well!",
      "Smile. You're doing great.",
      "Let your positive vibes flow."
    ]
  },
  {
    emoji: '😄',
    quotes: [
      "Keep spreading joy!",
      "You're unstoppable!",
      "Today is a great day to be alive."
    ]
  }
];

moodSlider.addEventListener('input', () => {
  const value = parseInt(moodSlider.value);
  moodEmoji.textContent = moods[value].emoji;
  quoteText.textContent = "Click the button for a quote!";
});

function generateQuote() {
  const value = parseInt(moodSlider.value);
  const quotes = moods[value].quotes;
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}
