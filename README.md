# Letter Guessing Game
A simple React game where the user guesses the first letter of the animal shown.

✅ Correct guess: +10 points  
❌ Incorrect guess: -15 points  
🎯 Total: 3 questions per round  
🏆 High score saved in localStorage.

## Features
- Random Questions: Each game randomly picks 3 different animals.  
- Scoring System: +10 for correct, -15 for incorrect.  
- High Score: Persists across sessions using localStorage.  
- Material UI Design: Clean layout using MUI.  

## Project Structure
```bash
letter-guessing-game/ 
│
├─ src/
│  ├─ components/
│  │  ├─ animals.jsx     # List of animal names & image imports
│  │  ├─ question.jsx    # Renders animal image & input field
│  │  └─ score.jsx       # Displays score & high score
│  ├─ assets/            # Animal images (webp)
│  └─ App.jsx            # Main game logic
│
└─ package.json
```

## Tech Stack
- React 18 (bundled with Vite for fast dev build)
- Vite – Development/build tool
- Material UI (MUI) – UI components & styling
- JavaScript (ES6+)

## How to Play
1. Start the app: You’ll see the first animal image.  
2. Type the first letter of the animal’s name and press Enter or click Play.  
3. Score is updated: +10 if correct, -15 if wrong.  
4. After 3 animals, the game ends and shows your final score and high score.  
5. Click Play Again to restart.  

## Installation & Setup
```bash
# 1. Clone this repository
git clone https://github.com/your-username/letter-guessing-game.git
cd letter-guessing-game

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will open at http://localhost:5173/
.

## Key Logic Overview
### Random Questions
```js
const shuffled = [...animals]
  .sort(() => Math.random() - 0.5)
  .slice(0, totalQuestions);


sort(() => Math.random() - 0.5) randomly shuffles the array.

slice(0, totalQuestions) picks 3 random animals.
```
The sort(() => Math.random() - 0.5) randomly shuffles the animals array.
slice(0, totalQuestions) selects the first 3 animals for the current game.
This ensures that each game shows a different set of questions.

### Checking Answer
```js
if (letter.toLowerCase()[0] === currentAnimal.name[0]) {
  setScore(s => s + 10);
} else {
  setScore(s => s - 15);
}
```

The game checks only the first letter of the user input.

Users can type either the single first letter (e.g., "a") or the full word (e.g., "alpaca") and still get it correct, as long as the first letter matches the animal’s name.

toLowerCase() ensures the comparison is case-insensitive, so uppercase or lowercase inputs work the same.

## Future Improvements
Add timer mode ⏱️  
More animals or categories 🐢🦜  
Mobile-responsive styling  

## License
MIT License © 2025 Asuka Fukuchi