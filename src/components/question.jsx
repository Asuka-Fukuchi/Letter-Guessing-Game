import { useState } from 'react';
import { TextField, Button, Box } from '@mui/material'

function Question({ animal, onAnswer }) {
  const [input, setInput] = useState('');

  const submit = () => {
    if (!input) return; 
    onAnswer(input);
    setInput('');
  };

  //Easier to play
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submit();
    }
  };

  if (!animal) return null;

  return (
    <Box mt={2}>
      <img src={animal.img} alt="animal" width={300} />
      <Box mt={2}>
        <TextField
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          variant="outlined"
          label="Your answer"
        />
        <Button
          onClick={submit}
          variant="contained"
          sx={{ ml: 2, height: "55px" }}
        >
          Play
        </Button>
      </Box>
    </Box>
  );
}

export default Question;