import { Button } from '@mui/material'

function Score() {
    return (
        <>
            <div>
                <p>Correct number</p>
                <p>Score: </p>
                <p>High score: </p>
            </div>
            <div>
                <Button variant="contained">Play Again</Button>
            </div>
        </>
    )
}

export default Score;