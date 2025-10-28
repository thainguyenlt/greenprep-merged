window.quizData =  {
  Reading: Array.from({ length: 20 }, (_, i) => ({
    q: `Reading Question ${i + 1}: What is the correct answer?`,
    options: ["Option A", "Option B", "Option C"],
    correct: "Option A",
  })),
  Listening: Array.from({ length: 10 }, (_, i) => ({
    q: `Listening Question ${i + 1}: Choose the correct answer.`,
    options: ["Option 1", "Option 2", "Option 3"],
    correct: "Option 1",
  })),
};
