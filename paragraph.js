const PARAGRAPH_SETS = {
  "1": [
    "Typing every day builds speed and confidence over time. Focus on rhythm first, then push your pace while staying accurate.",
    "A calm mind and steady hands can improve your typing performance. Keep your eyes on the text and avoid looking at the keyboard.",
    "Small daily practice sessions often beat long weekly sessions. Consistency helps your fingers learn movement patterns naturally."
  ],
  "2": [
    "Modern web applications depend on clean code, testing, and strong collaboration. Fast feedback loops help teams deliver better software.",
    "JavaScript powers dynamic interfaces by reacting to user events in real time. Good structure and naming keep projects maintainable.",
    "Developers improve quickly when they break large problems into smaller parts. Clear modules reduce bugs and make features easier to ship."
  ],
  "3": [
    "Progress is rarely instant, but each focused session moves you forward. Trust the process and keep showing up with discipline.",
    "Confidence grows when effort becomes habit. Practice with intention, review your mistakes, and return stronger the next day.",
    "Your future speed comes from today's repetition. Keep your posture correct, breathe steadily, and type one clean word at a time."
  ]
};

function getRandomParagraph(setId) {
  const set = PARAGRAPH_SETS[setId] || [];
  if (set.length === 0) {
    return "";
  }

  const index = Math.floor(Math.random() * set.length);
  return set[index];
}

window.TypingParagraphs = {
  getRandomParagraph
};
