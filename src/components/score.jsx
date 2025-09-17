import { Typography } from "@mui/material";

function Score({ score, highScore }) {
  return (
    <>
      <Typography variant="h5">Your score: <strong>{score}</strong></Typography>
      <Typography variant="h5">High score: <strong>{highScore}</strong></Typography>
    </>
  );
}

export default Score;