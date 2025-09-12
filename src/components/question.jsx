import { useState } from 'react';
import { TextField, Button } from '@mui/material'

function Question({ animal, onAnswer, gameOver }) {
  const [input, setInput] = useState('');

  const submit = () => {
    if (gameOver) return; 
    onAnswer(input);
    setInput('');
  };

  if (!animal) return null;

  return (
    <div>
      <img src={animal.img} alt="animal" width={300} />
      <div>
        <TextField
          value={input}
          onChange={(e) => setInput(e.target.value)}
          variant="outlined"
        />
        <Button onClick={submit} variant="contained" disabled={gameOver}>Play</Button>
      </div>
    </div>
  );
}

export default Question;