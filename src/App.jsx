import { useState, useEffect } from "react"
import { Container, Typography, Box, Button, CssBaseline } from "@mui/material";
import animals from "./components/animals"
import Question from "./components/question"
import Score from "./components/score"

function App() {
  const totalQuestions = 3;

  //About Question
  const [shuffledAnimals, setShuffledAnimals] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  //About Score
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  //Initialize high score & questions
  useEffect(() => {
    const storedHighScore = localStorage.getItem("highScore");
    if (storedHighScore) setHighScore(Number(storedHighScore));

    const shuffled = [...animals]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalQuestions);
    setShuffledAnimals(shuffled);
  }, []);

  const isGameOver = currentIndex >= totalQuestions;

  //Handle user answer
  const handleAnswer = (letter) => {
    if (isGameOver) return;

    const currentAnimal = shuffledAnimals[currentIndex];

    if (letter.toLowerCase()[0] === currentAnimal.name[0]) {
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

  return (
    <>
      <CssBaseline />
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          textAlign: "center",
          backgroundColor: "#f0f0f0",
          borderRadius: 3,
          boxShadow: 3
        }}>
        <Typography variant="h3" gutterBottom>
          Letter Guessing Game
        </Typography>

        {!isGameOver ? (
          <>
            <Typography variant="h5" gutterBottom>
              With which letter does it start?
            </Typography>
            <Typography variant="subtitle1" gutterBottom>
              Question {currentIndex + 1} of {totalQuestions}
            </Typography>
            <Question
              animal={shuffledAnimals[currentIndex]}
              onAnswer={handleAnswer}
            />
          </>
        ) : (
          <>
            <Typography
              variant="h4"
              color="error"
              gutterBottom
              sx={{ fontWeight: 'bold' }}
            >
              Game Over!
            </Typography>
          </>
        )}

        <Box mt={3}>
          <Score score={score} highScore={highScore} />
        </Box>

        {isGameOver && (
          <Box mt={3}>
            <Button variant="contained" onClick={restartGame}>
              Play Again
            </Button>
          </Box>
        )}
      </Container>
    </>
  );
}

export default App
