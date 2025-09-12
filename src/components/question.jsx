import { TextField, Button } from '@mui/material'

function Question() {

    return (
        <>
            <div className="title">
                <h1>Letter Guessing Game</h1>
                <h2>With which letter does it start</h2>
            </div>
            <div>
                <p>Question number: </p>
                <img />
                <div>
                    <TextField id="outlined-basic" variant="outlined" />
                    <Button variant="contained">Play</Button>
                </div>
            </div>
        </>
    )
}

export default Question;