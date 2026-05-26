class MathQuiz {
  constructor(difficulty = 1) {
    this.difficulty = difficulty;
    this.score = 0;
    this.total = 0;
    this.streak = 0;
    this.history = [];
  }

  generate() {
    const ops = ["+", "-", "*"];
    const op = ops[Math.floor(Math.random() * Math.min(ops.length, this.difficulty + 1))];
    const max = 10 * this.difficulty;
    let a = Math.floor(Math.random() * max) + 1;
    let b = Math.floor(Math.random() * max) + 1;
    if (op === "-" && a < b) [a, b] = [b, a];
    const answer = eval(a + op + b);
    return { question: a + " " + op + " " + b + " = ?", answer, a, b, op };
  }

  check(userAnswer, correctAnswer) {
    this.total++;
    const correct = Number(userAnswer) === correctAnswer;
    if (correct) {
      this.score++;
      this.streak++;
      if (this.streak % 5 === 0) this.levelUp();
    } else {
      this.streak = 0;
    }
    this.history.push({ correct, answer: correctAnswer, given: userAnswer });
    return correct;
  }

  levelUp() {
    if (this.difficulty < 5) this.difficulty++;
  }

  stats() {
    return {
      score: this.score,
      total: this.total,
      accuracy: this.total ? Math.round(this.score / this.total * 100) : 0,
      streak: this.streak,
      difficulty: this.difficulty,
    };
  }

  reset() {
    this.score = 0; this.total = 0; this.streak = 0; this.history = [];
  }
}

module.exports = { MathQuiz };
