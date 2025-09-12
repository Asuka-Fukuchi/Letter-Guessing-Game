import Question from "./components/question"
import Score from "./components/score"

function App() {
  return (
    <>
      <div className="title">
        <h1>Letter Guessing Game</h1>
        <h2>With which letter does it start</h2>
        <p>Question number: </p>
      </div>
      <Question />
      <Score />
    </>
  )
}

export default App
