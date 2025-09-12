import { useState, useEffect } from "react"
import animals from "./components/animals"
import Question from "./components/question"
import Score from "./components/score"

function App() {
  const totalQuestions = 3;

  const [shuffledAnimals, setShuffledAnimals] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const storedHighScore = localStorage.getItem("highScore");
    if (storedHighScore) setHighScore(Number(storedHighScore));

    const shuffled = [...animals]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalQuestions);
    setShuffledAnimals(shuffled);
  }, []);

  const isGameOver = currentIndex >= totalQuestions;

  const handleAnswer = (letter) => {
    if (isGameOver) return;

    const currentAnimal = shuffledAnimals[currentIndex];

    if (letter.toLowerCase() === currentAnimal.name[0]) {
      setScore((s) => s + 10);
    } else {
      setScore((s) => s - 15);
    }

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((i) => i + 1);
    } else {
      setCurrentIndex(currentIndex + 1);

      const finalScore =
        score + (letter.toLowerCase() === currentAnimal.name[0] ? 10 : -15);
      
        if (finalScore > highScore) {
        setHighScore(finalScore);
        localStorage.setItem("highScore", finalScore);
      }
    }
  };

  const restartGame = () => {
    const shuffled = [...animals].sort(() => Math.random() - 0.5).slice(0, totalQuestions);
    setShuffledAnimals(shuffled);
    setCurrentIndex(0);
    setScore(0);
  };

  if (isGameOver) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Game Over!</h1>
        <p>Your score: {score}</p>
        <p>High score: {highScore}</p>
        <button onClick={restartGame}>Play Again</button>
      </div>
    );
  }

  return (
    <>
      <div className="title">
        <h1>Letter Guessing Game</h1>
        <h2>With which letter does it start?</h2>
      </div>
      {!isGameOver ? (
        <>
          <p>
            Question {currentIndex + 1} of {totalQuestions}
          </p>
          <Question
            animal={shuffledAnimals[currentIndex]}
            onAnswer={handleAnswer}
          />
        </>
      ) : (
        <>
          <h2>Game Over!</h2>
        </>
      )}
      <Score score={score} highScore={highScore} />

      {isGameOver && (
        <div>
          <button onClick={restartGame}>Play Again</button>
        </div>
      )}
    </>
  );
}

export default App
