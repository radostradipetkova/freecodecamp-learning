const questions = [
  {
    category: "Science",
    question: "What is the chemical symbol for gold?",
    choices: ["Ag", "Au", "Fe"],
    answer: "Au"
  },
  {
    category: "Geography",
    question: "What is the capital of Bulgaria?",
    choices: ["Varna", "Sofia", "Plovdiv"],
    answer: "Sofia"
  },
  {
    category: "Technology",
    question: "Which language is used to style web pages?",
    choices: ["HTML", "CSS", "Python"],
    answer: "CSS"
  },
  {
    category: "Biology",
    question: "Which organelle produces most cellular ATP?",
    choices: ["Nucleus", "Ribosome", "Mitochondrion"],
    answer: "Mitochondrion"
  },
  {
    category: "Astronomy",
    question: "Which planet is closest to the Sun?",
    choices: ["Venus", "Mars", "Mercury"],
    answer: "Mercury"
  }
];

function getRandomQuestion(questions) {
  return questions[Math.floor(Math.random() * questions.length)];
}

function getRandomComputerChoice(choices) {
  return choices[Math.floor(Math.random() * choices.length)];
}

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  }

  return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}
