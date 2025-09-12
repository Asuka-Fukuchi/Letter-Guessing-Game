import { TextField, Button } from '@mui/material'
import animals from './animals';

function Question() {
    const randomIndex = Math.floor(Math.random() * animals.length);
    const animal = animals[randomIndex];

    return (
        <>
            <div>
                <img src={animal.img} alt='animal image' width={300}/>
                <div>
                    <TextField id="outlined-basic" variant="outlined" />
                    <Button variant="contained">Play</Button>
                </div>
            </div>
        </>
    )
}

export default Question;